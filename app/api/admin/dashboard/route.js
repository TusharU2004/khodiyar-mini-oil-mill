import { NextResponse } from 'next/server';
import { createConnection } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const db = await createConnection();

    // Summary totals (safe separate queries so one empty table never breaks the dashboard)
    const [[salesSum]] = await db.query(
      `SELECT
         COUNT(*) AS total_invoices,
         COALESCE(SUM(grand_total), 0) AS total_sales,
         COALESCE(SUM(CASE WHEN MONTH(sales_date) = MONTH(CURDATE()) AND YEAR(sales_date) = YEAR(CURDATE()) THEN grand_total ELSE 0 END), 0) AS month_sales
       FROM sales
       WHERE deleted_at IS NULL`
    );

    const [[purchaseSum]] = await db.query(
      `SELECT
         COUNT(*) AS total_invoices,
         COALESCE(SUM(grand_total), 0) AS total_purchases,
         COALESCE(SUM(CASE WHEN MONTH(purchase_date) = MONTH(CURDATE()) AND YEAR(purchase_date) = YEAR(CURDATE()) THEN grand_total ELSE 0 END), 0) AS month_purchases
       FROM purchases
       WHERE deleted_at IS NULL`
    );

    const [[productCount]] = await db.query(
      `SELECT COUNT(*) AS count FROM products`
    );

    const [[msgStats]] = await db.query(
      `SELECT
         COUNT(*) AS total_messages,
         COALESCE(SUM(CASE WHEN status = 0 OR status IS NULL THEN 1 ELSE 0 END), 0) AS unread_messages
       FROM contact_messages`
    );

    const [[reviewStats]] = await db.query(
      `SELECT
         COUNT(*) AS total_reviews,
         COALESCE(AVG(rating), 0) AS avg_rating
       FROM reviews`
    );

    // Daily earnings — last 14 active days (or last 14 days)
    const [dailyRows] = await db.query(
      `SELECT DATE_FORMAT(sales_date, '%d %b') AS date,
              COALESCE(SUM(grand_total), 0) AS earnings
       FROM sales
       WHERE deleted_at IS NULL
         AND sales_date >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
       GROUP BY DATE(sales_date), DATE_FORMAT(sales_date, '%d %b')
       ORDER BY DATE(sales_date) ASC`
    );

    // Monthly sales vs purchases — last 6 months / year
    const [monthlySalesRows] = await db.query(
      `SELECT DATE_FORMAT(sales_date, '%Y-%m') AS ym,
              DATE_FORMAT(sales_date, '%b %y') AS month,
              COALESCE(SUM(grand_total), 0) AS sales
       FROM sales
       WHERE deleted_at IS NULL
       GROUP BY ym, month
       ORDER BY ym DESC
       LIMIT 12`
    );

    const [monthlyPurchaseRows] = await db.query(
      `SELECT DATE_FORMAT(purchase_date, '%Y-%m') AS ym,
              DATE_FORMAT(purchase_date, '%b %y') AS month,
              COALESCE(SUM(grand_total), 0) AS purchases
       FROM purchases
       WHERE deleted_at IS NULL
       GROUP BY ym, month
       ORDER BY ym DESC
       LIMIT 12`
    );

    // Merge monthly sales & purchases chronologically
    const monthMap = new Map();
    for (const r of monthlySalesRows) {
      monthMap.set(r.ym, { ym: r.ym, month: r.month, sales: Number(r.sales) || 0, purchases: 0 });
    }
    for (const r of monthlyPurchaseRows) {
      const existing = monthMap.get(r.ym) || { ym: r.ym, month: r.month, sales: 0, purchases: 0 };
      existing.purchases = Number(r.purchases) || 0;
      monthMap.set(r.ym, existing);
    }
    const monthlyData = Array.from(monthMap.values())
      .sort((a, b) => a.ym.localeCompare(b.ym))
      .map(({ month, sales, purchases }) => ({ month, sales, purchases }));

    // Product-wise sales pie chart
    let productData = [];
    try {
      const [pieRows] = await db.query(
        `SELECT p.name AS name, COALESCE(SUM(si.amount), 0) AS value
         FROM sale_items si
         JOIN products p ON si.product_id = p.id
         JOIN sales s ON si.sale_id = s.id
         WHERE si.deleted_at IS NULL AND s.deleted_at IS NULL
         GROUP BY p.id, p.name
         ORDER BY value DESC
         LIMIT 6`
      );
      productData = pieRows.map((r) => ({ name: r.name, value: Number(r.value) || 0 }));
    } catch {
      productData = [];
    }

    // Recent 5 sales
    const [recentSales] = await db.query(
      `SELECT id, bill_no, party_name, sales_date, payment_type, grand_total
       FROM sales
       WHERE deleted_at IS NULL
       ORDER BY id DESC
       LIMIT 5`
    );

    return NextResponse.json({
      summary: {
        totalSales: Number(salesSum.total_sales) || 0,
        monthSales: Number(salesSum.month_sales) || 0,
        salesInvoices: Number(salesSum.total_invoices) || 0,
        totalPurchases: Number(purchaseSum.total_purchases) || 0,
        monthPurchases: Number(purchaseSum.month_purchases) || 0,
        purchaseInvoices: Number(purchaseSum.total_invoices) || 0,
        productsCount: Number(productCount.count) || 0,
        totalMessages: Number(msgStats.total_messages) || 0,
        unreadMessages: Number(msgStats.unread_messages) || 0,
        totalReviews: Number(reviewStats.total_reviews) || 0,
        avgRating: Number(Number(reviewStats.avg_rating || 0).toFixed(1)),
      },
      dailyData: dailyRows.map((r) => ({ date: r.date, earnings: Number(r.earnings) || 0 })),
      monthlyData,
      productData,
      recentSales: recentSales.map((s) => ({
        ...s,
        grand_total: Number(s.grand_total) || 0,
      })),
    });
  } catch (err) {
    console.error('Dashboard API Error:', err.message);
    return NextResponse.json({ error: 'Failed to load dashboard data' }, { status: 500 });
  }
}
