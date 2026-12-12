import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { slugify } from '@/lib/cms';

export async function POST(request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Keine Datei gewählt.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const baseName = slugify(path.basename(file.name, path.extname(file.name)));
    const fileName = `${Date.now()}-${baseName}.webp`;
    const outPath = path.join(uploadDir, fileName);

    // Automatically resize (max width 1600px, without enlarging small images) and compress to WebP
    await sharp(buffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath);

    return NextResponse.json({ ok: true, url: `/uploads/${fileName}` });
  } catch {
    return NextResponse.json(
      { error: 'Bildverarbeitung fehlgeschlagen.' },
      { status: 500 },
    );
  }
}
