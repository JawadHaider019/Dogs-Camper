import path from 'path';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import sharp from 'sharp';
import { env } from './env.js';
import { query, withTransaction } from './db.js';
import { runMigrations } from './migrate.js';
import { ensureSeedData } from './seed.js';
import { COOKIE_NAME, login, logout, sessionCookieOptions } from './auth.js';
import { allowServiceRead, attachAdmin, requireAuth } from './middleware/requireAuth.js';

const app = express();
app.set('trust proxy', 1);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin || env.allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Origin nicht erlaubt'));
    },
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(attachAdmin);
app.use(allowServiceRead);

function slugify(input) {
  return (
    String(input || '')
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || `beitrag-${Date.now()}`
  );
}

// Simple in-memory login rate limiter (10 attempts / 15 min per IP)
const loginAttempts = new Map();
function isLoginRateLimited(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.uploadMaxBytes },
});

// ---- Healthcheck (verifies PostgreSQL connectivity) ----
app.get('/api/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(503).json({ ok: false, error: err.message });
  }
});

// ---- Auth ----
app.post('/api/auth/login', async (req, res) => {
  try {
    const ip = req.ip || 'unknown';
    if (isLoginRateLimited(ip)) {
      return res.status(429).json({
        error: 'Zu viele Anmeldeversuche. Bitte in 15 Minuten erneut versuchen.',
      });
    }

    const email = req.body?.email || process.env.DEFAULT_ADMIN_EMAIL || 'admin@dog-camper.de';
    const password = req.body?.password;
    const result = await login({
      email,
      password,
      userAgent: req.get('user-agent'),
      ip,
    });

    if (!result) {
      return res.status(401).json({ error: 'E-Mail oder Passwort ist nicht korrekt.' });
    }

    loginAttempts.delete(ip);
    res.cookie(COOKIE_NAME, result.token, sessionCookieOptions(env.sessionDays * 86400));
    return res.json({ ok: true, user: result.user });
  } catch (err) {
    console.error('[auth/login]', err);
    return res.status(500).json({ error: 'Anmeldung fehlgeschlagen.' });
  }
});

app.delete('/api/auth/login', async (req, res) => {
  const token = req.cookies?.[COOKIE_NAME];
  await logout(token).catch(() => {});
  res.clearCookie(COOKIE_NAME, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/auth/session', (req, res) => {
  res.json({
    authenticated: Boolean(req.admin),
    user: req.admin || null,
  });
});

// ---- CMS Read ----
app.get('/api/cms', async (req, res) => {
  try {
    const canSeeHidden = Boolean(req.admin || req.serviceRead);

    const [textsRes, vehiclesRes, pricingRes, reviewsRes, blogRes] = await Promise.all([
      query('SELECT key, value FROM texts'),
      query(
        canSeeHidden
          ? 'SELECT id, visible, data FROM vehicles ORDER BY position ASC'
          : 'SELECT id, visible, data FROM vehicles WHERE visible = true ORDER BY position ASC',
      ),
      query("SELECT data FROM pricing WHERE key = 'main'"),
      query('SELECT id, quote, author, meta, image FROM reviews ORDER BY position ASC, id ASC'),
      query(
        canSeeHidden
          ? 'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at FROM blog_posts ORDER BY COALESCE(published_at, created_at) DESC'
          : 'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at FROM blog_posts WHERE published = true ORDER BY COALESCE(published_at, created_at) DESC',
      ),
    ]);

    const texts = Object.fromEntries(textsRes.rows.map((r) => [r.key, r.value]));
    const vehicles = vehiclesRes.rows.map((r) => ({ ...r.data, id: r.id, visible: r.visible }));
    const pricing = pricingRes.rows[0]?.data || {};
    const reviews = reviewsRes.rows.map((r) => ({
      id: `review-${r.id}`,
      quote: r.quote,
      author: r.author,
      meta: r.meta,
      image: r.image,
    }));
    const blogPosts = blogRes.rows.map((p) => ({
      id: `post-${p.id}`,
      slug: p.slug,
      title: p.title,
      date: (p.published_at || p.created_at).toISOString().slice(0, 10),
      excerpt: p.excerpt,
      content: p.content,
      coverImage: p.cover_image,
      published: p.published,
    }));

    res.json({ texts, vehicles, pricing, reviews, blogPosts });
  } catch (err) {
    console.error('[cms/get]', err);
    res.status(500).json({ error: 'Daten konnten nicht geladen werden.' });
  }
});

// ---- CMS Write (Admin only, transactional) ----
app.put('/api/cms', requireAuth, async (req, res) => {
  try {
    const { texts, vehicles, pricing, reviews, blogPosts } = req.body || {};

    await withTransaction(async (client) => {
      if (texts && typeof texts === 'object') {
        for (const [k, v] of Object.entries(texts)) {
          await client.query(
            `INSERT INTO texts (key, value, updated_at) VALUES ($1, $2, now())
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
            [k, String(v ?? '')],
          );
        }
      }

      if (Array.isArray(vehicles)) {
        await client.query('DELETE FROM vehicles');
        for (let i = 0; i < vehicles.length; i++) {
          const v = vehicles[i];
          const id = v.id || `fahrzeug-${i + 1}`;
          await client.query(
            'INSERT INTO vehicles (id, position, visible, data, updated_at) VALUES ($1, $2, $3, $4, now())',
            [id, i, v.visible !== false, JSON.stringify({ ...v, id })],
          );
        }
      }

      if (pricing && typeof pricing === 'object') {
        await client.query(
          `INSERT INTO pricing (key, data, updated_at) VALUES ('main', $1, now())
           ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
          [JSON.stringify(pricing)],
        );
      }

      if (Array.isArray(reviews)) {
        await client.query('DELETE FROM reviews');
        for (let i = 0; i < reviews.length; i++) {
          const r = reviews[i];
          await client.query(
            'INSERT INTO reviews (position, quote, author, meta, image) VALUES ($1, $2, $3, $4, $5)',
            [i, r.quote || '', r.author || '', r.meta || '', r.image || ''],
          );
        }
      }

      if (Array.isArray(blogPosts)) {
        await client.query('DELETE FROM blog_posts');
        for (const p of blogPosts) {
          const slug = slugify(p.slug || p.title);
          const pubDate = p.date ? new Date(p.date) : new Date();
          await client.query(
            `INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, published, published_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, now())`,
            [
              slug,
              p.title || 'Ohne Titel',
              p.excerpt || '',
              p.content || '',
              p.coverImage || '',
              Boolean(p.published),
              Boolean(p.published) ? pubDate : null,
            ],
          );
        }
      }
    });

    // Return fresh state
    const [textsRes, vehiclesRes, pricingRes, reviewsRes, blogRes] = await Promise.all([
      query('SELECT key, value FROM texts'),
      query('SELECT id, visible, data FROM vehicles ORDER BY position ASC'),
      query("SELECT data FROM pricing WHERE key = 'main'"),
      query('SELECT id, quote, author, meta, image FROM reviews ORDER BY position ASC, id ASC'),
      query(
        'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at FROM blog_posts ORDER BY COALESCE(published_at, created_at) DESC',
      ),
    ]);

    res.json({
      ok: true,
      data: {
        texts: Object.fromEntries(textsRes.rows.map((r) => [r.key, r.value])),
        vehicles: vehiclesRes.rows.map((r) => ({ ...r.data, id: r.id, visible: r.visible })),
        pricing: pricingRes.rows[0]?.data || {},
        reviews: reviewsRes.rows.map((r) => ({
          id: `review-${r.id}`,
          quote: r.quote,
          author: r.author,
          meta: r.meta,
          image: r.image,
        })),
        blogPosts: blogRes.rows.map((p) => ({
          id: `post-${p.id}`,
          slug: p.slug,
          title: p.title,
          date: (p.published_at || p.created_at).toISOString().slice(0, 10),
          excerpt: p.excerpt,
          content: p.content,
          coverImage: p.cover_image,
          published: p.published,
        })),
      },
    });
  } catch (err) {
    console.error('[cms/put]', err);
    res.status(500).json({ error: 'Daten konnten nicht gespeichert werden.' });
  }
});

// ---- Image Upload (resized + WebP compressed into PostgreSQL uploads table) ----
app.post('/api/upload', requireAuth, upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'Keine Datei gewählt.' });
    }
    if (file.mimetype && !file.mimetype.startsWith('image/')) {
      return res.status(400).json({ error: 'Nur Bilddateien sind erlaubt.' });
    }

    const baseName = slugify(path.basename(file.originalname, path.extname(file.originalname)));
    const filename = `${Date.now()}-${baseName}.webp`;

    const { data, info } = await sharp(file.buffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });

    await query(
      `INSERT INTO uploads (filename, content_type, bytes, byte_size, width, height)
       VALUES ($1, 'image/webp', $2, $3, $4, $5)`,
      [filename, data, data.length, info.width || null, info.height || null],
    );

    res.json({ ok: true, url: `/api/uploads/${filename}` });
  } catch (err) {
    console.error('[upload]', err);
    res.status(500).json({ error: 'Bildverarbeitung fehlgeschlagen.' });
  }
});

app.get('/api/uploads/:filename', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT content_type, bytes FROM uploads WHERE filename = $1',
      [req.params.filename],
    );
    if (!rows[0]) {
      return res.status(404).end();
    }
    res.setHeader('Content-Type', rows[0].content_type);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.send(rows[0].bytes);
  } catch {
    return res.status(500).end();
  }
});

// ---- Boot ----
async function start() {
  await runMigrations();
  await ensureSeedData();
  app.listen(env.port, () => {
    console.log(`[backend] Dog-Camper API läuft auf http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error('[backend] Start fehlgeschlagen:', err);
  process.exit(1);
});
