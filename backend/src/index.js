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
import { sendInquiryEmail } from './email.js';
import {
  COOKIE_NAME,
  ROLES,
  deleteUser,
  listUsers,
  login,
  logout,
  sessionCookieOptions,
  upsertAdmin,
} from './auth.js';
import {
  allowServiceRead,
  attachAdmin,
  requireAuth,
  requireRole,
} from './middleware/requireAuth.js';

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
          ? 'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at, meta FROM blog_posts ORDER BY COALESCE(published_at, created_at) DESC'
          : 'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at, meta FROM blog_posts WHERE published = true ORDER BY COALESCE(published_at, created_at) DESC',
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
      ...(p.meta && typeof p.meta === 'object' ? p.meta : {}),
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

async function readFullCmsSnapshot(runner = query) {
  const fn = typeof runner === 'function' ? runner : (sql, params) => runner.query(sql, params);
  const [textsRes, vehiclesRes, pricingRes, reviewsRes, blogRes] = await Promise.all([
    fn('SELECT key, value FROM texts'),
    fn('SELECT id, visible, data FROM vehicles ORDER BY position ASC'),
    fn("SELECT data FROM pricing WHERE key = 'main'"),
    fn('SELECT id, quote, author, meta, image FROM reviews ORDER BY position ASC, id ASC'),
    fn(
      'SELECT id, slug, title, excerpt, content, cover_image, published, published_at, created_at, meta FROM blog_posts ORDER BY COALESCE(published_at, created_at) DESC',
    ),
  ]);

  return {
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
      ...(p.meta && typeof p.meta === 'object' ? p.meta : {}),
      id: `post-${p.id}`,
      slug: p.slug,
      title: p.title,
      date: (p.published_at || p.created_at).toISOString().slice(0, 10),
      excerpt: p.excerpt,
      content: p.content,
      coverImage: p.cover_image,
      published: p.published,
    })),
  };
}

async function applyCmsSnapshot(client, { texts, vehicles, pricing, reviews, blogPosts }) {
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
    // Slugs are generated from titles, so two posts can easily claim the same
    // one. The column is unique, and a clash used to fail the whole save with
    // nothing to tell the editor which post was at fault — so later duplicates
    // get a counter suffix instead, the way the URL would have to differ anyway.
    const usedSlugs = new Set();
    for (const p of blogPosts) {
      let slug = slugify(p.slug || p.title);
      if (usedSlugs.has(slug)) {
        let n = 2;
        while (usedSlugs.has(`${slug}-${n}`)) n += 1;
        slug = `${slug}-${n}`;
      }
      usedSlugs.add(slug);
      const pubDate = p.date ? new Date(p.date) : new Date();
      const {
        id: _id,
        slug: _slug,
        title: _title,
        date: _date,
        excerpt: _excerpt,
        content: _content,
        coverImage: _coverImage,
        published: _published,
        ...extraMeta
      } = p;
      await client.query(
        `INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, published, published_at, meta, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, now())`,
        [
          slug,
          p.title || 'Ohne Titel',
          p.excerpt || '',
          p.content || '',
          p.coverImage || '',
          Boolean(p.published),
          Boolean(p.published) ? pubDate : null,
          JSON.stringify(extraMeta || {}),
        ],
      );
    }
  }
}

// ---- CMS Write (Admin only, transactional + version snapshot & audit log) ----
/**
 * What a role is allowed to send to PUT /api/cms.
 *
 * The admin screen posts the whole snapshot on every save, so an editor's
 * payload is narrowed here rather than trusted: whatever the browser sends,
 * only the blog survives. Restricting this server-side means a hand-rolled
 * request cannot reach the rest of the CMS either.
 */
const WRITABLE_KEYS = {
  admin: ['texts', 'vehicles', 'pricing', 'reviews', 'blogPosts'],
  editor: ['blogPosts'],
};

function restrictPayload(payload, role) {
  const allowed = WRITABLE_KEYS[role] || [];
  const next = {};
  for (const key of allowed) {
    if (payload[key] !== undefined) next[key] = payload[key];
  }
  const rejected = Object.keys(payload).filter(
    (key) => !allowed.includes(key) && payload[key] !== undefined,
  );
  return { next, rejected };
}

app.put('/api/cms', requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    const { next: payload, rejected } = restrictPayload(body, req.admin.role);

    if (Object.keys(payload).length === 0) {
      return res.status(403).json({
        error:
          req.admin.role === 'editor'
            ? 'Dieser Zugang darf ausschließlich Ratgeber-Beiträge bearbeiten.'
            : 'Keine speicherbaren Daten übermittelt.',
      });
    }

    await withTransaction(async (client) => {
      const previous = await readFullCmsSnapshot(client);
      await client.query(
        'INSERT INTO content_versions (snapshot, created_by) VALUES ($1, $2)',
        [JSON.stringify(previous), req.admin.email],
      );
      await client.query(
        `DELETE FROM content_versions
          WHERE id NOT IN (SELECT id FROM content_versions ORDER BY created_at DESC LIMIT 20)`,
      );

      await applyCmsSnapshot(client, payload);

      await client.query(
        'INSERT INTO audit_log (action, actor, details) VALUES ($1, $2, $3)',
        [
          req.admin.role === 'editor' ? 'RATGEBER_UPDATED' : 'CMS_UPDATED',
          req.admin.email,
          JSON.stringify({
            role: req.admin.role,
            vehicles: Array.isArray(payload.vehicles) ? payload.vehicles.length : undefined,
            blogPosts: Array.isArray(payload.blogPosts) ? payload.blogPosts.length : undefined,
            reviews: Array.isArray(payload.reviews) ? payload.reviews.length : undefined,
            ignoredKeys: rejected.length ? rejected : undefined,
          }),
        ],
      );
    });

    const data = await readFullCmsSnapshot();
    res.json({ ok: true, data });
  } catch (err) {
    console.error('[cms/put]', err);
    res.status(500).json({ error: 'Daten konnten nicht gespeichert werden.' });
  }
});

// ---- Admin Dashboard Stats, Versions, Audit & Password Change ----
app.get('/api/admin/overview', requireAuth, async (_req, res) => {
  try {
    const [vCount, bCount, rCount, uCount, versionsRes, auditRes] = await Promise.all([
      query('SELECT count(*)::int AS total, count(*) FILTER (WHERE visible)::int AS visible FROM vehicles'),
      query('SELECT count(*)::int AS total, count(*) FILTER (WHERE published)::int AS published FROM blog_posts'),
      query('SELECT count(*)::int AS total FROM reviews'),
      query('SELECT count(*)::int AS total, COALESCE(sum(byte_size), 0)::bigint AS bytes FROM uploads'),
      query('SELECT id, created_by, created_at FROM content_versions ORDER BY created_at DESC LIMIT 15'),
      query('SELECT id, action, actor, details, created_at FROM audit_log ORDER BY created_at DESC LIMIT 25'),
    ]);

    const isAdmin = _req.admin.role === 'admin';

    res.json({
      role: _req.admin.role,
      stats: {
        vehiclesTotal: vCount.rows[0].total,
        vehiclesVisible: vCount.rows[0].visible,
        blogTotal: bCount.rows[0].total,
        blogPublished: bCount.rows[0].published,
        reviewsTotal: rCount.rows[0].total,
        uploadsTotal: uCount.rows[0].total,
        uploadsBytes: Number(uCount.rows[0].bytes || 0),
      },
      versions: isAdmin ? versionsRes.rows : [],
      auditLog: auditRes.rows,
    });
  } catch (err) {
    console.error('[admin/overview]', err);
    res.status(500).json({ error: 'Übersicht konnte nicht geladen werden.' });
  }
});

app.post('/api/admin/versions/:id/restore', requireRole('admin'), async (req, res) => {
  try {
    const versionId = Number(req.params.id);
    if (!Number.isInteger(versionId)) {
      return res.status(400).json({ error: 'Ungültige Versions-ID.' });
    }

    const { rows } = await query('SELECT snapshot FROM content_versions WHERE id = $1', [versionId]);
    if (!rows[0]) {
      return res.status(404).json({ error: 'Version nicht gefunden.' });
    }

    await withTransaction(async (client) => {
      await applyCmsSnapshot(client, rows[0].snapshot);
      await client.query(
        'INSERT INTO audit_log (action, actor, details) VALUES ($1, $2, $3)',
        ['VERSION_RESTORED', req.admin.email, JSON.stringify({ versionId })],
      );
    });

    const data = await readFullCmsSnapshot();
    res.json({ ok: true, data });
  } catch (err) {
    console.error('[admin/restore]', err);
    res.status(500).json({ error: 'Version konnte nicht wiederhergestellt werden.' });
  }
});

// ---- Logins (admins only) ----
app.get('/api/admin/users', requireRole('admin'), async (_req, res) => {
  try {
    res.json({ users: await listUsers() });
  } catch (err) {
    console.error('[admin/users:list]', err);
    res.status(500).json({ error: 'Zugänge konnten nicht geladen werden.' });
  }
});

app.post('/api/admin/users', requireRole('admin'), async (req, res) => {
  try {
    const { email, password, role } = req.body || {};
    if (!ROLES.includes(String(role))) {
      return res.status(400).json({ error: `Rolle muss eine von: ${ROLES.join(', ')} sein.` });
    }
    const result = await upsertAdmin(email, String(password ?? ''), role);
    await query('INSERT INTO audit_log (action, actor, details) VALUES ($1, $2, $3)', [
      result.created ? 'USER_CREATED' : 'USER_UPDATED',
      req.admin.email,
      JSON.stringify({ email: result.email, role: result.role }),
    ]);
    res.json({ ok: true, user: result });
  } catch (err) {
    // upsertAdmin throws readable German messages for bad input.
    const isValidation = /E-Mail|Passwort|Rolle/i.test(err.message);
    if (!isValidation) console.error('[admin/users:create]', err);
    res.status(isValidation ? 400 : 500).json({
      error: isValidation ? err.message : 'Zugang konnte nicht gespeichert werden.',
    });
  }
});

app.delete('/api/admin/users/:id', requireRole('admin'), async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Ungültige ID.' });
    if (Number(req.admin.id) === id) {
      return res.status(400).json({ error: 'Der eigene Zugang kann nicht gelöscht werden.' });
    }

    const { rows } = await query('SELECT email, role FROM admin_users WHERE id = $1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Zugang nicht gefunden.' });

    // Never lock the CMS out of its own administration.
    if (rows[0].role === 'admin') {
      const { rows: counts } = await query(
        "SELECT count(*)::int AS n FROM admin_users WHERE role = 'admin'",
      );
      if (counts[0].n <= 1) {
        return res.status(400).json({ error: 'Der letzte Admin-Zugang kann nicht gelöscht werden.' });
      }
    }

    await deleteUser(id);
    await query('INSERT INTO audit_log (action, actor, details) VALUES ($1, $2, $3)', [
      'USER_DELETED',
      req.admin.email,
      JSON.stringify({ email: rows[0].email, role: rows[0].role }),
    ]);
    res.json({ ok: true });
  } catch (err) {
    console.error('[admin/users:delete]', err);
    res.status(500).json({ error: 'Zugang konnte nicht gelöscht werden.' });
  }
});

app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 12) {
      return res.status(400).json({
        error: 'Das neue Passwort muss mindestens 12 Zeichen haben.',
      });
    }

    const verified = await login({
      email: req.admin.email,
      password: currentPassword,
      userAgent: req.get('user-agent'),
      ip: req.ip,
    });
    if (!verified) {
      return res.status(401).json({ error: 'Aktuelles Passwort ist nicht korrekt.' });
    }
    await logout(verified.token).catch(() => {});

    // No role argument: a password change leaves the role untouched.
    await upsertAdmin(req.admin.email, String(newPassword));
    await query('INSERT INTO audit_log (action, actor) VALUES ($1, $2)', [
      'PASSWORD_CHANGED',
      req.admin.email,
    ]);
    res.json({ ok: true });
  } catch (err) {
    console.error('[auth/change-password]', err);
    res.status(500).json({ error: 'Passwort konnte nicht geändert werden.' });
  }
});

app.get('/api/uploads', requireAuth, async (_req, res) => {
  try {
    const { rows } = await query(
      'SELECT filename, byte_size, width, height, created_at FROM uploads ORDER BY created_at DESC LIMIT 60',
    );
    res.json({
      items: rows.map((r) => ({
        ...r,
        url: `/api/uploads/${r.filename}`,
      })),
    });
  } catch {
    res.status(500).json({ error: 'Bilder konnten nicht geladen werden.' });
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

// ---- Rental Inquiries ----
const inquiryAttempts = new Map();
function isInquiryRateLimited(ip) {
  const now = Date.now();
  const entry = inquiryAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    inquiryAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 10;
}

app.post('/api/inquiries', async (req, res) => {
  try {
    const ip = req.ip || 'unknown';
    if (isInquiryRateLimited(ip)) {
      return res.status(429).json({
        error: 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es in 15 Minuten erneut.',
      });
    }

    // Honeypot check: silently accept bots without storing or emailing
    if (String(req.body?.website || '').trim()) {
      return res.status(201).json({ ok: true, id: 0, emailSent: false });
    }

    const vehicle = String(req.body?.vehicle || '').trim().slice(0, 200);
    const dateFrom = String(req.body?.dateFrom || '').trim().slice(0, 40);
    const dateTo = String(req.body?.dateTo || '').trim().slice(0, 40);
    const dogs = String(req.body?.dogs || '').trim().slice(0, 60);
    const name = String(req.body?.name || '').trim().slice(0, 120);
    const email = String(req.body?.email || '').trim().slice(0, 160);
    const phone = String(req.body?.phone || '').trim().slice(0, 60);
    const notes = String(req.body?.notes || '').trim().slice(0, 3000);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        error: 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an.',
      });
    }

    let companyEmail = 'info@caravan-vermieter-bund.de';
    try {
      const { rows: textRows } = await query(
        "SELECT value FROM site_texts WHERE key = 'company'",
      );
      if (textRows[0]?.value) {
        const parsed = JSON.parse(textRows[0].value);
        if (parsed?.email) companyEmail = String(parsed.email).trim();
      }
    } catch {
      // Fallback to default email
    }

    const { rows } = await query(
      `INSERT INTO inquiries (vehicle, date_from, date_to, dogs, name, email, phone, notes, ip)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, created_at`,
      [vehicle, dateFrom, dateTo, dogs, name, email, phone, notes, ip],
    );
    const inquiry = rows[0];

    const emailResult = await sendInquiryEmail({
      toEmail: companyEmail,
      vehicle,
      dateFrom,
      dateTo,
      dogs,
      name,
      email,
      phone,
      notes,
      inquiryId: inquiry.id,
    });

    await query(
      'UPDATE inquiries SET email_sent = $1, email_error = $2 WHERE id = $3',
      [Boolean(emailResult.sent), emailResult.error || '', inquiry.id],
    );

    await query(
      `INSERT INTO audit_log (action, actor, details)
       VALUES ('inquiry_created', $1, $2::jsonb)`,
      [
        email,
        JSON.stringify({
          inquiryId: inquiry.id,
          vehicle,
          emailSent: Boolean(emailResult.sent),
        }),
      ],
    ).catch(() => {});

    return res.status(201).json({
      ok: true,
      id: inquiry.id,
      emailSent: Boolean(emailResult.sent),
    });
  } catch (err) {
    console.error('[inquiries:post]', err);
    return res.status(500).json({ error: 'Anfrage konnte nicht gespeichert werden.' });
  }
});

app.get('/api/admin/inquiries', requireAuth, async (_req, res) => {
  try {
    const { rows } = await query(
      `SELECT id, vehicle, date_from, date_to, dogs, name, email, phone, notes, status, email_sent, email_error, created_at
       FROM inquiries
       ORDER BY created_at DESC
       LIMIT 200`,
    );
    res.json({ inquiries: rows });
  } catch (err) {
    console.error('[inquiries:list]', err);
    res.status(500).json({ error: 'Anfragen konnten nicht geladen werden.' });
  }
});

app.patch('/api/admin/inquiries/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const status = String(req.body?.status || '').trim();
    if (!Number.isInteger(id) || id <= 0 || !['new', 'in_progress', 'done'].includes(status)) {
      return res.status(400).json({ error: 'Ungültige Anfrage oder Status.' });
    }
    const { rows } = await query(
      'UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING id, status',
      [status, id],
    );
    if (!rows[0]) return res.status(404).json({ error: 'Anfrage nicht gefunden.' });
    return res.json({ ok: true, inquiry: rows[0] });
  } catch (err) {
    console.error('[inquiries:patch]', err);
    return res.status(500).json({ error: 'Status konnte nicht aktualisiert werden.' });
  }
});

app.delete('/api/admin/inquiries/:id', requireRole('admin'), async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Ungültige ID.' });
    }
    await query('DELETE FROM inquiries WHERE id = $1', [id]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('[inquiries:delete]', err);
    return res.status(500).json({ error: 'Löschen fehlgeschlagen.' });
  }
});

// ---- Boot ----

/**
 * Listens on `port`, moving to the next one while the address is in use.
 *
 * Only EADDRINUSE is retried: any other listen error (EACCES on a privileged
 * port, a bad host) is a real fault and is thrown rather than hidden behind a
 * port that happens to work.
 */
function listen(port, attemptsLeft) {
  return new Promise((resolve, reject) => {
    const server = app.listen(port);

    const onError = (err) => {
      server.removeListener('listening', onListening);
      if (err.code !== 'EADDRINUSE') return reject(err);
      if (attemptsLeft <= 0) {
        return reject(
          new Error(
            attemptsLeft === 0 && port === env.port
              ? `Port ${port} is in use and PORT_STRICT=true. Free the port, or drop PORT_STRICT to let the server take the next free one.`
              : `No free port found in ${env.port}–${port}. Free one up, raise PORT_SEARCH_LIMIT, or set PORT to a free port.`,
          ),
        );
      }
      console.warn(`[backend] Port ${port} is in use, trying ${port + 1}…`);
      resolve(listen(port + 1, attemptsLeft - 1));
    };

    const onListening = () => {
      server.removeListener('error', onError);
      resolve(server);
    };

    server.once('error', onError);
    server.once('listening', onListening);
  });
}

async function start() {
  await runMigrations();
  await ensureSeedData();

  // PORT_STRICT keeps the configured port or nothing at all.
  const attempts = env.portStrict ? 0 : env.portSearchLimit;
  const server = await listen(env.port, attempts);
  const { port } = server.address();

  console.log(`[backend] Dog-Camper API listening on http://localhost:${port}`);
  if (port !== env.port) {
    console.warn(
      `[backend] Started on ${port} instead of ${env.port}. The frontend reads the API URL from\n` +
        `          NEXT_PUBLIC_API_URL / API_URL, so point those at port ${port} or it will keep\n` +
        `          calling ${env.port}.`,
    );
  }
}

start().catch((err) => {
  console.error('[backend] Startup failed:', err.message);
  process.exit(1);
});
