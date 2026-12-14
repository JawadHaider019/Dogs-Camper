import fs from 'fs';
import { NextResponse } from 'next/server';
import { contentTypeFor, resolveUploadPath } from '@/lib/uploads';

export const dynamic = 'force-dynamic';

/**
 * Serves images the client uploaded through the admin.
 *
 * These cannot live in public/, because `next start` only serves what was
 * there when the server booted. Reading from disk per request means a freshly
 * uploaded image is visible immediately.
 */
export async function GET(_request, { params }) {
  const { file } = await params;
  const filePath = resolveUploadPath(file);
  if (!filePath) return new NextResponse('Not found', { status: 404 });

  // Only the image types the upload route can produce are served back; an
  // unexpected extension is treated as absent rather than guessed at.
  const contentType = contentTypeFor(filePath);
  if (!contentType) return new NextResponse('Not found', { status: 404 });

  let stat;
  try {
    stat = fs.statSync(filePath);
  } catch {
    return new NextResponse('Not found', { status: 404 });
  }
  if (!stat.isFile()) return new NextResponse('Not found', { status: 404 });

  return new NextResponse(fs.readFileSync(filePath), {
    headers: {
      'Content-Type': contentType,
      'Content-Length': String(stat.size),
      // Names carry an upload timestamp, so a given URL never changes.
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
