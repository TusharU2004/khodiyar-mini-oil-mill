import { createConnection } from '@/lib/db';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from '@/lib/auth';

function isBcryptHash(str) {
  return typeof str === 'string' && /^\$2[aby]\$\d{2}\$/.test(str);
}

function timingSafeEquals(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const email = (body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required' },
        { status: 400 }
      );
    }

    const db = await createConnection();

    const [rows] = await db.query(
      `SELECT users.id, users.username, users.email, users.password, users.status, roles.name AS role_name
       FROM users
       JOIN roles ON users.role_id = roles.id
       WHERE LOWER(users.email) = ?
       LIMIT 1`,
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const user = rows[0];
    let passwordOk = false;

    if (isBcryptHash(user.password)) {
      passwordOk = await bcrypt.compare(password, user.password);
    } else {
      // Seamless migration for legacy plain-text rows: verify safely, then auto-hash to bcrypt.
      passwordOk = timingSafeEquals(user.password, password);
      if (passwordOk) {
        try {
          const hashed = await bcrypt.hash(password, 10);
          await db.query('UPDATE users SET password = ? WHERE id = ?', [hashed, user.id]);
        } catch (migrateErr) {
          console.error('Password auto-hash migration warning:', migrateErr.message);
        }
      }
    }

    if (!passwordOk) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    if (user.status === 0) {
      return NextResponse.json({ message: 'Account inactive' }, { status: 403 });
    }

    if (user.role_name !== 'admin') {
      return NextResponse.json({ message: 'Access denied. Not an admin' }, { status: 403 });
    }

    const sessionUser = {
      id: user.id,
      name: user.username,
      email: user.email,
      role: user.role_name,
    };

    const token = await createSessionToken(sessionUser);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());

    return NextResponse.json({
      message: 'Login successful',
      user: sessionUser,
    });
  } catch (err) {
    console.error('Login API Error:', err.message);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
