import { createConnection } from '@/lib/db';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

function getFinancialYearString(date = new Date()) {
  const year = date.getFullYear();
  if (date.getMonth() >= 3) {
    return `${String(year).slice(2)}-${String(year + 1).slice(2)}`;
  }
  return `${String(year - 1).slice(2)}-${String(year).slice(2)}`;
}

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();
    const fy = getFinancialYearString();
    const prefix = `KOM/${fy}/`;

    const [rows] = await db.query(
      `SELECT bill_no FROM purchases WHERE bill_no LIKE ? ORDER BY id DESC LIMIT 1`,
      [`${prefix}%`]
    );

    let nextNumber = 1;
    if (rows.length > 0) {
      const lastNum = parseInt(rows[0].bill_no.split('/').pop(), 10);
      if (!isNaN(lastNum)) nextNumber = lastNum + 1;
    }

    const formatted = String(nextNumber).padStart(4, '0');
    return NextResponse.json({ billNo: `${prefix}${formatted}` });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
