import { NextResponse } from 'next/server';
import { COOKIE_NAME, createSessionToken, verifyPassword } from '@/lib/adminAuth';

export async function POST(request) {
  try {
    const body = await request.json();
    const ok = verifyPassword(body?.password);
    if (!ok) {
      return NextResponse.json(
        { error: 'Passwort ist nicht korrekt.' },
        { status: 401 },
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return res;
}
