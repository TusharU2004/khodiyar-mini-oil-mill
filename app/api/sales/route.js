import { NextResponse } from 'next/server';
import { createConnection } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

function normalizeSalePayload(body = {}) {
  return {
    party_name: body.party_name ?? body.partyName ?? '',
    party_mobile: body.party_mobile ?? body.partyMobile ?? null,
    party_address: body.party_address ?? body.partyAddress ?? null,
    sales_date: body.sales_date ?? body.salesDate ?? new Date().toISOString().split('T')[0],
    bill_no: body.bill_no ?? body.billNo ?? '',
    voucher_no: body.voucher_no ?? body.voucherNo ?? null,
    payment_type: body.payment_type ?? body.paymentType ?? 'credit',
    discount: Number(body.discount) || 0,
    remarks: body.remarks ?? null,
    items: Array.isArray(body.items) ? body.items : [],
  };
}

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();
    const [rows] = await db.query(
      `SELECT * FROM sales WHERE deleted_at IS NULL ORDER BY id DESC`
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching sales:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const body = await req.json();
    const data = normalizeSalePayload(body);

    if (!data.party_name || !data.bill_no || data.items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = await createConnection();

    const [existing] = await db.query(
      'SELECT id FROM sales WHERE bill_no = ? AND deleted_at IS NULL LIMIT 1',
      [data.bill_no]
    );
    if (existing.length > 0) {
      return NextResponse.json({ error: 'Bill number already exists' }, { status: 400 });
    }

    const subtotal = Number(
      data.items
        .reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.rate) || 0), 0)
        .toFixed(2)
    );
    const grandTotal = Number((subtotal - data.discount).toFixed(2));

    const [result] = await db.query(
      `INSERT INTO sales
        (party_name, party_mobile, party_address, sales_date, bill_no, voucher_no, payment_type, subtotal, discount, grand_total, remarks)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.party_name,
        data.party_mobile,
        data.party_address,
        data.sales_date,
        data.bill_no,
        data.voucher_no,
        data.payment_type,
        subtotal,
        data.discount,
        grandTotal,
        data.remarks,
      ]
    );

    const saleId = result.insertId;

    const values = data.items.map((item) => {
      const qty = Number(item.quantity) || 0;
      const rate = Number(item.rate) || 0;
      const amount = Number((qty * rate).toFixed(2));
      return [saleId, item.product_id, qty, rate, item.packing || null, amount];
    });

    await db.query(
      `INSERT INTO sale_items (sale_id, product_id, quantity, rate, packing, amount)
       VALUES ?`,
      [values]
    );

    return NextResponse.json({ success: true, id: saleId }, { status: 201 });
  } catch (error) {
    console.error('Error adding sale:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
