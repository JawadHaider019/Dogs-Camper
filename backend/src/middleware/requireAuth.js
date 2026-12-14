import crypto from 'crypto';
import { COOKIE_NAME, sessionUser } from '../auth.js';
import { env } from '../env.js';

/** Attaches req.admin when the request carries a live session cookie. */
export async function attachAdmin(req, _res, next) {
  try {
    req.admin = await sessionUser(req.cookies?.[COOKIE_NAME]);
  } catch (err) {
    console.error('[auth] Failed to verify session:', err.message);
    req.admin = null;
  }
  next();
}

/** Rejects anything without a live session. */
export function requireAuth(req, res, next) {
  if (!req.admin) return res.status(401).json({ error: 'Nicht angemeldet.' });
  next();
}

/**
 * Rejects a live session whose role is not in the allowed list.
 *
 * Always mounted after requireAuth, so an unauthenticated request still gets
 * 401 rather than 403 — the caller can tell "log in" from "not for you".
 */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.admin) return res.status(401).json({ error: 'Nicht angemeldet.' });
    if (!roles.includes(req.admin.role)) {
      return res.status(403).json({ error: 'Für diesen Bereich fehlt die Berechtigung.' });
    }
    next();
  };
}

/**
 * Lets the Next.js frontend read unpublished content server-to-server.
 *
 * The frontend renders the site on the server and has no admin cookie, but it
 * must not be able to write — this grants reads only, and only when a service
 * token is configured and matches.
 */
export function allowServiceRead(req, _res, next) {
  const header = req.get('x-service-token');
  if (env.serviceToken && header) {
    const a = Buffer.from(header);
    const b = Buffer.from(env.serviceToken);
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      req.serviceRead = true;
    }
  }
  next();
}
