import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
    return NextResponse.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout API Error:', error.message);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
