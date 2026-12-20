import { pool, withTransaction } from './db.js';

/**
 * Schema migrations.
 *
 * These run automatically when the server boots, so a deploy needs no manual
 * step. Each entry is applied once and recorded; adding a new one means
 * appending to this list, never editing an entry that has already shipped.
 *
 * A Postgres advisory lock guards the whole run, so two instances starting at
 * the same time cannot both apply the same migration.
 */
const MIGRATIONS = [
  {
    version: '001_initial',
    sql: `
      CREATE TABLE admin_users (
        id            bigserial PRIMARY KEY,
        email         text        NOT NULL,
        password_hash text        NOT NULL,
        created_at    timestamptz NOT NULL DEFAULT now(),
        updated_at    timestamptz NOT NULL DEFAULT now()
      );
      -- Addresses differing only in case are the same login.
      CREATE UNIQUE INDEX admin_users_email_key ON admin_users (lower(email));

      CREATE TABLE admin_sessions (
        id         bigserial PRIMARY KEY,
        user_id    bigint      NOT NULL REFERENCES admin_users (id) ON DELETE CASCADE,
        token_hash text        NOT NULL UNIQUE,
        issued_at  timestamptz NOT NULL DEFAULT now(),
        expires_at timestamptz NOT NULL,
        revoked_at timestamptz,
        user_agent text,
        ip         text
      );
      CREATE INDEX admin_sessions_expires_idx ON admin_sessions (expires_at);

      -- Editable copy, one row per field the admin exposes.
      CREATE TABLE texts (
        key        text PRIMARY KEY,
        value      text        NOT NULL DEFAULT '',
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      -- The vehicle pages keep their nested shape (gallery, specs, equipment),
      -- so the detail stays in jsonb while the columns the API filters and
      -- orders by are real columns.
      CREATE TABLE vehicles (
        id         text PRIMARY KEY,
        position   integer     NOT NULL DEFAULT 0,
        visible    boolean     NOT NULL DEFAULT true,
        data       jsonb       NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE TABLE pricing (
        key        text PRIMARY KEY,
        data       jsonb       NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE TABLE reviews (
        id         bigserial PRIMARY KEY,
        position   integer     NOT NULL DEFAULT 0,
        quote      text        NOT NULL,
        author     text        NOT NULL DEFAULT '',
        meta       text        NOT NULL DEFAULT '',
        image      text        NOT NULL DEFAULT '',
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE TABLE blog_posts (
        id           bigserial PRIMARY KEY,
        slug         text        NOT NULL UNIQUE,
        title        text        NOT NULL,
        excerpt      text        NOT NULL DEFAULT '',
        content      text        NOT NULL DEFAULT '',
        cover_image  text        NOT NULL DEFAULT '',
        published    boolean     NOT NULL DEFAULT false,
        published_at timestamptz,
        created_at   timestamptz NOT NULL DEFAULT now(),
        updated_at   timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX blog_posts_published_idx ON blog_posts (published, published_at DESC);

      -- Image bytes live in the database too, so a restore of the database is
      -- a complete restore and the app needs no writable disk.
      CREATE TABLE uploads (
        id           bigserial PRIMARY KEY,
        filename     text        NOT NULL UNIQUE,
        content_type text        NOT NULL,
        bytes        bytea       NOT NULL,
        byte_size    integer     NOT NULL,
        width        integer,
        height       integer,
        created_at   timestamptz NOT NULL DEFAULT now()
      );
    `,
  },
  {
    version: '002_versions_and_audit',
    sql: `
      CREATE TABLE content_versions (
        id          bigserial PRIMARY KEY,
        snapshot    jsonb       NOT NULL,
        created_by  text        NOT NULL DEFAULT '',
        created_at  timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX content_versions_created_idx ON content_versions (created_at DESC);

      CREATE TABLE audit_log (
        id          bigserial PRIMARY KEY,
        action      text        NOT NULL,
        actor       text        NOT NULL DEFAULT '',
        details     jsonb,
        created_at  timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX audit_log_created_idx ON audit_log (created_at DESC);
    `,
  },
  {
    version: '003_blog_meta',
    sql: `
      ALTER TABLE blog_posts
        ADD COLUMN IF NOT EXISTS meta jsonb NOT NULL DEFAULT '{}'::jsonb;
    `,
  },
  {
    version: '004_user_roles',
    sql: `
      -- Roles keep a blog editor out of the rest of the CMS. Logins created
      -- before this column default to the full-access role.
      ALTER TABLE admin_users
        ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'admin';

      ALTER TABLE admin_users
        DROP CONSTRAINT IF EXISTS admin_users_role_check;
      ALTER TABLE admin_users
        ADD CONSTRAINT admin_users_role_check CHECK (role IN ('admin', 'editor'));
    `,
  },
  {
    version: '005_inquiries',
    sql: `
      CREATE TABLE IF NOT EXISTS inquiries (
        id          bigserial PRIMARY KEY,
        vehicle     text        NOT NULL DEFAULT '',
        date_from   text        NOT NULL DEFAULT '',
        date_to     text        NOT NULL DEFAULT '',
        dogs        text        NOT NULL DEFAULT '',
        name        text        NOT NULL,
        email       text        NOT NULL,
        phone       text        NOT NULL DEFAULT '',
        notes       text        NOT NULL DEFAULT '',
        status      text        NOT NULL DEFAULT 'new',
        email_sent  boolean     NOT NULL DEFAULT false,
        email_error text        NOT NULL DEFAULT '',
        ip          text        NOT NULL DEFAULT '',
        created_at  timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS inquiries_created_idx ON inquiries (created_at DESC);
    `,
  },
];

async function appliedVersions(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version    text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    );
  `);
  const { rows } = await client.query('SELECT version FROM schema_migrations');
  return new Set(rows.map((r) => r.version));
}

export async function runMigrations() {
  const client = await pool.connect();
  try {
    // Arbitrary but fixed key: any other instance booting waits here.
    await client.query('SELECT pg_advisory_lock($1)', [874_201_993]);
    const applied = await appliedVersions(client);

    const pending = MIGRATIONS.filter((m) => !applied.has(m.version));
    if (pending.length === 0) {
      console.log(`[migrate] Schema up to date (${applied.size} migrations).`);
      return;
    }

    for (const migration of pending) {
      console.log(`[migrate] Applying: ${migration.version}`);
      await client.query('BEGIN');
      try {
        await client.query(migration.sql);
        await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [
          migration.version,
        ]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw new Error(`Migration ${migration.version} failed: ${err.message}`);
      }
    }
    console.log(`[migrate] Applied ${pending.length} migration(s).`);
  } finally {
    await client.query('SELECT pg_advisory_unlock($1)', [874_201_993]).catch(() => {});
    client.release();
  }
}

export { withTransaction };

// Also runnable on its own: npm run migrate
if (process.argv[1] && process.argv[1].endsWith('migrate.js')) {
  runMigrations()
    .then(() => pool.end())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[migrate]', err.message);
      process.exit(1);
    });
}
