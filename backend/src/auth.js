import crypto from 'crypto';
import { query } from './db.js';
import { env } from './env.js';

export const COOKIE_NAME = 'dc_admin_session';
const SCRYPT_KEYLEN = 64;

/** Addresses differing only in case or surrounding space are the same login. */
export const normaliseEmail = (value) => String(value ?? '').trim().toLowerCase();

export function hashPassword(plain) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = crypto.scryptSync(plain, salt, SCRYPT_KEYLEN).toString('hex');
  return `${salt}:${key}`;
}

function passwordMatches(plain, stored) {
  const [salt, keyHex] = String(stored ?? '').split(':');
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  let derived;
  try {
    derived = crypto.scryptSync(plain, salt, expected.length || SCRYPT_KEYLEN);
  } catch {
    return false;
  }
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

/**
 * A throwaway hash, compared against when no such user exists.
 *
 * Skipping the comparison would make a missing address measurably faster to
 * reject than a wrong password, which tells an attacker which addresses are
 * real. Deriving against this instead keeps both paths the same shape.
 */
const DUMMY_HASH = hashPassword(crypto.randomBytes(32).toString('hex'));

/** The raw token goes in the cookie; only its digest is stored. */
const digest = (token) => crypto.createHash('sha256').update(token).digest('hex');

/**
 * Verifies credentials and, on success, opens a session.
 *
 * Sessions are rows, not self-describing tokens, so revoking one is a write
 * the next request sees — unlike a signed blob, which stays valid until it
 * expires no matter what the server does.
 */
export async function login({ email, password, userAgent, ip }) {
  if (typeof password !== 'string' || !password) return null;

  const { rows } = await query(
    'SELECT id, email, password_hash FROM admin_users WHERE lower(email) = $1',
    [normaliseEmail(email)],
  );
  const user = rows[0];
  const ok = passwordMatches(password, user ? user.password_hash : DUMMY_HASH);
  if (!user || !ok) return null;

  const token = crypto.randomBytes(32).toString('base64url');
  const { rows: sessionRows } = await query(
    `INSERT INTO admin_sessions (user_id, token_hash, expires_at, user_agent, ip)
     VALUES ($1, $2, now() + ($3 || ' days')::interval, $4, $5)
     RETURNING id, expires_at`,
    [user.id, digest(token), String(env.sessionDays), userAgent || null, ip || null],
  );

  // Opportunistic cleanup; keeps the table from growing without a cron job.
  query('DELETE FROM admin_sessions WHERE expires_at < now() - interval \'30 days\'')
    .catch(() => {});

  return { token, user: { id: user.id, email: user.email }, expiresAt: sessionRows[0].expires_at };
}

/** Resolves a cookie token to its user, or null. */
export async function sessionUser(token) {
  if (!token || typeof token !== 'string') return null;
  const { rows } = await query(
    `SELECT u.id, u.email
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
      WHERE s.token_hash = $1
        AND s.revoked_at IS NULL
        AND s.expires_at > now()`,
    [digest(token)],
  );
  return rows[0] || null;
}

/** Ends one session. Returns whether a live session was actually ended. */
export async function logout(token) {
  if (!token) return false;
  const { rowCount } = await query(
    'UPDATE admin_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL',
    [digest(token)],
  );
  return rowCount > 0;
}

/** Creates the admin, or updates the password of an existing one. */
export async function upsertAdmin(email, password) {
  const normalised = normaliseEmail(email);
  if (!normalised.includes('@')) throw new Error('Keine gültige E-Mail-Adresse.');
  if (!password || password.length < 12) {
    throw new Error('Das Passwort muss mindestens 12 Zeichen haben.');
  }
  const { rows } = await query(
    `INSERT INTO admin_users (email, password_hash) VALUES ($1, $2)
     ON CONFLICT (lower(email))
       DO UPDATE SET password_hash = EXCLUDED.password_hash, updated_at = now()
     RETURNING id, email, (xmax = 0) AS created`,
    [normalised, hashPassword(password)],
  );
  return rows[0];
}

export async function countAdmins() {
  const { rows } = await query('SELECT count(*)::int AS n FROM admin_users');
  return rows[0].n;
}

export function sessionCookieOptions(maxAgeSeconds) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    // Cross-site cookies need Secure; behind a same-domain reverse proxy this
    // is simply good practice.
    secure: env.isProd,
    path: '/',
    maxAge: maxAgeSeconds * 1000,
  };
}
