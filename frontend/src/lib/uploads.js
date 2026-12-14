import fs from 'fs';
import path from 'path';

/**
 * Where images uploaded through the admin are kept.
 *
 * Deliberately NOT public/uploads: `next start` snapshots the public directory
 * when the server boots, so anything written there afterwards is served as 404
 * until the next restart — which would mean every image the client uploads is
 * invisible to them. These files are served by the /uploads/[...file] route
 * handler instead, which reads from disk on each request.
 *
 * It sits next to data/cms.json so that one directory holds everything the
 * client has created and needs backing up.
 */
export const UPLOAD_DIR = path.join(process.cwd(), 'data', 'uploads');

/** URL prefix the route handler is mounted at. */
export const UPLOAD_URL_PREFIX = '/uploads';

export function ensureUploadDir() {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  return UPLOAD_DIR;
}

/**
 * Resolve a requested upload path to a file inside UPLOAD_DIR, or null.
 *
 * Segments are checked individually and the result is re-checked against the
 * directory root, so neither "..", an absolute segment, nor a symlink can
 * reach outside.
 */
export function resolveUploadPath(segments) {
  if (!Array.isArray(segments) || segments.length === 0) return null;
  if (segments.some((s) => !s || s === '.' || s === '..' || s.includes('/') || s.includes('\\'))) {
    return null;
  }
  const resolved = path.resolve(UPLOAD_DIR, ...segments);
  const root = path.resolve(UPLOAD_DIR);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null;
  return resolved;
}

const CONTENT_TYPES = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};

export function contentTypeFor(filePath) {
  return CONTENT_TYPES[path.extname(filePath).toLowerCase()] || null;
}
