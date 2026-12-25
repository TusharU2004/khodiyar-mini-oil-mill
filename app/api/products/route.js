import { createConnection } from '@/lib/db';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();
    const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { name } = await req.json();
    if (!name || !String(name).trim()) {
      return NextResponse.json({ error: 'Name required' }, { status: 400 });
    }

    const db = await createConnection();
    const [result] = await db.query('INSERT INTO products (name) VALUES (?)', [String(name).trim()]);
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id, name } = await req.json();
    if (!id || !name || !String(name).trim()) {
      return NextResponse.json({ error: 'ID & Name required' }, { status: 400 });
    }

    const db = await createConnection();
    await db.query('UPDATE products SET name = ? WHERE id = ?', [String(name).trim(), id]);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const db = await createConnection();
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
