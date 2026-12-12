import crypto from 'crypto';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'dc_admin_session';
// Pre-hashed scrypt for default setup password "DogCamper2027!" (override via ADMIN_PASSWORD_HASH or ADMIN_PASSWORD env)
const DEFAULT_SALT = 'dc_salt_2027';
const DEFAULT_HASH = crypto.scryptSync('DogCamper2027!', DEFAULT_SALT, 64).toString('hex');

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || 'dog-camper-admin-hmac-secret-2027';
}

export function verifyPassword(plainPassword) {
  if (!plainPassword || typeof plainPassword !== 'string') return false;

  if (process.env.ADMIN_PASSWORD) {
    const a = Buffer.from(plainPassword);
    const b = Buffer.from(process.env.ADMIN_PASSWORD);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  const stored = process.env.ADMIN_PASSWORD_HASH || `${DEFAULT_SALT}:${DEFAULT_HASH}`;
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;

  const derived = crypto.scryptSync(plainPassword, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
}

export function createSessionToken() {
  const payload = JSON.stringify({
    role: 'admin',
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  });
  const b64 = Buffer.from(payload).toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return false;
  const [b64, sig] = token.split('.');
  if (!b64 || !sig) return false;
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(b64).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(b64, 'base64url').toString('utf8'));
    return Boolean(data?.role === 'admin' && data?.exp > Date.now());
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export { COOKIE_NAME };
