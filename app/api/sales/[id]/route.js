import { NextResponse } from 'next/server';
import { createConnection } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

function normalizeSalePayload(body = {}) {
  return {
    party_name: body.party_name ?? body.partyName ?? '',
    party_mobile: body.party_mobile ?? body.partyMobile ?? null,
    party_address: body.party_address ?? body.partyAddress ?? null,
    sales_date: body.sales_date ?? body.salesDate ?? body.sale_date ?? new Date().toISOString().split('T')[0],
    bill_no: body.bill_no ?? body.billNo ?? '',
    voucher_no: body.voucher_no ?? body.voucherNo ?? null,
    payment_type: body.payment_type ?? body.paymentType ?? 'credit',
    discount: Number(body.discount) || 0,
    remarks: body.remarks ?? null,
    items: Array.isArray(body.items) ? body.items : [],
  };
}

export async function GET(req, context) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const db = await createConnection();

    const [sales] = await db.query(
      `SELECT * FROM sales WHERE id = ? AND deleted_at IS NULL LIMIT 1`,
      [id]
    );
    if (!sales.length) {
      return NextResponse.json({ error: 'Sale not found' }, { status: 404 });
    }

    const [items] = await db.query(
      `SELECT * FROM sale_items WHERE sale_id = ? AND deleted_at IS NULL ORDER BY id ASC`,
      [id]
    );

    return NextResponse.json({ ...sales[0], items });
  } catch (error) {
    console.error('Error fetching sale:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req, context) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const data = normalizeSalePayload(body);

    if (data.items.length === 0) {
      return NextResponse.json({ error: 'Items are required' }, { status: 400 });
    }

    const db = await createConnection();

    const subtotal = Number(
      data.items
        .reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.rate) || 0), 0)
        .toFixed(2)
    );
    const grandTotal = Number((subtotal - data.discount).toFixed(2));

    await db.query(
      `UPDATE sales SET
        party_name=?, party_mobile=?, party_address=?, sales_date=?, bill_no=?, voucher_no=?,
        payment_type=?, subtotal=?, discount=?, grand_total=?, remarks=?
       WHERE id=?`,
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
        id,
      ]
    );

    await db.query(`UPDATE sale_items SET deleted_at = NOW() WHERE sale_id = ?`, [id]);

    const values = data.items.map((item) => {
      const qty = Number(item.quantity) || 0;
      const rate = Number(item.rate) || 0;
      const amount = Number((qty * rate).toFixed(2));
      return [id, item.product_id, qty, rate, item.packing || null, amount];
    });

    await db.query(
      `INSERT INTO sale_items (sale_id, product_id, quantity, rate, packing, amount)
       VALUES ?`,
      [values]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating sale:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const db = await createConnection();

    await db.query(`UPDATE sale_items SET deleted_at = NOW() WHERE sale_id = ?`, [id]);
    await db.query(`UPDATE sales SET deleted_at = NOW() WHERE id = ?`, [id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting sale:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
