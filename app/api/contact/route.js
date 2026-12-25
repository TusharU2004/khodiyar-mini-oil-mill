import { NextResponse } from "next/server";
import { createConnection } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

// GET all contact messages (admin only)
export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();
    const [rows] = await db.query(`
      SELECT * FROM contact_messages ORDER BY id DESC
    `);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST new contact message (public — website contact form)
export async function POST(req) {
  try {
    const data = await req.json();
    const db = await createConnection();

    const { name, email, contact, subject, reason } = data || {};

    if (!name || !email || !contact || !subject) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const [result] = await db.query(
      `INSERT INTO contact_messages (name, email, contact, subject, message_text)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, contact, subject, reason || null]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error("Error saving contact message:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
