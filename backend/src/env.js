import fs from 'fs';
import path from 'path';

// Load backend/.env if present (without overriding existing process.env vars)
try {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  }
} catch {
  // Ignore .env read errors; real env vars still apply
}

/**
 * Configuration, read once and validated at boot.
 *
 * The server refuses to start on a bad configuration rather than running in a
 * half-working state that only shows up when the client tries to log in.
 */
const isProd = process.env.NODE_ENV === 'production';

function required(name, hint) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required. ${hint}`);
  }
  return value;
}

export const env = {
  isProd,
  port: Number(process.env.PORT) || 4000,

  databaseUrl: required(
    'DATABASE_URL',
    'Example: postgres://dogcamper:password@localhost:5432/dogcamper',
  ),

  // Only these origins may call the API from a browser with credentials.
  // Server-to-server calls from Next.js send no Origin header and are
  // unaffected by this list.
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  // Shared secret for server-to-server reads from the Next.js frontend, which
  // has no cookie to present. Optional: without it, only public data is
  // readable without a login.
  serviceToken: process.env.SERVICE_TOKEN || '',

  sessionDays: Number(process.env.SESSION_DAYS) || 7,
  uploadMaxBytes: Number(process.env.UPLOAD_MAX_BYTES) || 10 * 1024 * 1024,

  // Postgres over the public internet needs TLS; a local socket does not.
  databaseSsl: process.env.DATABASE_SSL === 'true',
};

if (env.isProd && env.allowedOrigins.some((o) => o.includes('localhost'))) {
  console.warn('[config] ALLOWED_ORIGINS contains localhost while NODE_ENV=production.');
}
