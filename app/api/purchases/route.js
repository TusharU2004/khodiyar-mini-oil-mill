import { createConnection } from '@/lib/db';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();
    const [rows] = await db.query(
      `SELECT id, party_name, purchase_date, bill_no, voucher_no, payment_type, subtotal, discount, grand_total, remarks, created_at
       FROM purchases
       WHERE deleted_at IS NULL
       ORDER BY id DESC`
    );
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const body = await req.json();
    const {
      partyName,
      purchaseDate,
      billNo,
      voucherNo = null,
      paymentType = 'credit',
      remarks = null,
      items,
      discount = 0,
    } = body;

    if (!partyName || !billNo || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = await createConnection();

    const [existing] = await db.query(
      'SELECT id FROM purchases WHERE bill_no = ? AND deleted_at IS NULL LIMIT 1',
      [billNo]
    );
    if (existing.length > 0) {
      return NextResponse.json({ error: 'Bill number already exists' }, { status: 400 });
    }

    const safeDiscount = Number(discount) || 0;
    const subtotal = Number(
      items
        .reduce((s, it) => s + (Number(it.quantity) || 0) * (Number(it.rate) || 0), 0)
        .toFixed(2)
    );
    const grandTotal = Number((subtotal - safeDiscount).toFixed(2));

    const [result] = await db.query(
      `INSERT INTO purchases
        (party_name, purchase_date, bill_no, voucher_no, payment_type, subtotal, discount, grand_total, remarks, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [partyName, purchaseDate, billNo, voucherNo, paymentType, subtotal, safeDiscount, grandTotal, remarks]
    );

    const purchaseId = result.insertId;

    const itemPromises = items.map((it) => {
      const qty = Number(it.quantity) || 0;
      const rate = Number(it.rate) || 0;
      const amount = Number((qty * rate).toFixed(2));
      return db.query(
        `INSERT INTO purchase_items (purchase_id, product_id, quantity, rate, packing, amount, created_at)
         VALUES (?, ?, ?, ?, ?, ?, NOW())`,
        [purchaseId, it.product_id, qty, rate, it.packing || null, amount]
      );
    });

    await Promise.all(itemPromises);

    return NextResponse.json({ success: true, id: purchaseId }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
