'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ShoppingCart,
  MessageSquare,
  Star,
  Plus,
  RefreshCw,
} from 'lucide-react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './dashboard.css';

const COLORS = ['#1e3a28', '#c98a2c', '#3c6e4d', '#e0b15c', '#5b7b66', '#9b6b23'];

function formatINR(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })}`;
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch('/api/admin/dashboard', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(res.status === 401 ? 'Session expired. Please log in again.' : 'Failed to load live dashboard data.');
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message || 'Could not load dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const summary = data?.summary || {
    totalSales: 0,
    monthSales: 0,
    salesInvoices: 0,
    totalPurchases: 0,
    monthPurchases: 0,
    purchaseInvoices: 0,
    productsCount: 0,
    totalMessages: 0,
    unreadMessages: 0,
    totalReviews: 0,
    avgRating: 0,
  };

  const dailyData = data?.dailyData || [];
  const monthlyData = data?.monthlyData || [];
  const productData = data?.productData || [];
  const recentSales = data?.recentSales || [];

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero">
        <div>
          <h1>Welcome Back to Khodiyar Oil Mill</h1>
          <p>Live sales, purchases, unread inquiries, and reviews directly from your database.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={loadDashboard}
            className="btn btn-outline-light btn-sm"
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <Link href="/admin/sales" className="btn btn-gold btn-sm">
            <Plus size={16} />
            New Sales Invoice
          </Link>
        </div>
      </div>

      {error && (
        <div
          style={{
            marginBottom: '1.25rem',
            padding: '0.9rem 1.2rem',
            borderRadius: '12px',
            background: '#fef3f2',
            border: '1px solid #f0c2c2',
            color: '#b42318',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          {error}
        </div>
      )}

      <div className="kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">This Month Sales</div>
            <div className="kpi-value">{loading ? '—' : formatINR(summary.monthSales)}</div>
            <div className="kpi-sub">
              Total: {formatINR(summary.totalSales)} ({summary.salesInvoices} bills)
            </div>
          </div>
          <div className="kpi-icon">
            <TrendingUp size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">This Month Purchases</div>
            <div className="kpi-value">{loading ? '—' : formatINR(summary.monthPurchases)}</div>
            <div className="kpi-sub">
              Total: {formatINR(summary.totalPurchases)} ({summary.purchaseInvoices} bills)
            </div>
          </div>
          <div className="kpi-icon">
            <ShoppingCart size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Unread Inquiries</div>
            <div className="kpi-value">{loading ? '—' : summary.unreadMessages}</div>
            <div className="kpi-sub">
              {summary.totalMessages} total ·{' '}
              <Link href="/admin/messages" style={{ color: '#1e3a28', textDecoration: 'underline' }}>
                Open
              </Link>
            </div>
          </div>
          <div className="kpi-icon">
            <MessageSquare size={21} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Customer Rating</div>
            <div className="kpi-value">
              {loading ? '—' : summary.totalReviews > 0 ? `${summary.avgRating} / 5` : 'No reviews'}
            </div>
            <div className="kpi-sub">
              {summary.totalReviews} reviews · {summary.productsCount} products
            </div>
          </div>
          <div className="kpi-icon">
            <Star size={21} />
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-card">
          <h2>Daily Sales (Last 14 Days)</h2>
          {dailyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={290}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c3" />
                <XAxis dataKey="date" tick={{ fill: '#5c4d3e', fontSize: 12 }} />
                <YAxis tick={{ fill: '#5c4d3e', fontSize: 12 }} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="earnings"
                  name="Sales (₹)"
                  stroke="#1e3a28"
                  strokeWidth={3}
                  dot={{ fill: '#c98a2c', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: '#857360', padding: '4rem 1rem', textAlign: 'center' }}>
              {loading ? 'Loading live sales...' : 'No sales recorded in the last 14 days yet.'}
            </p>
          )}
        </div>

        <div className="chart-card">
          <h2>Monthly Sales vs Purchases</h2>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={290}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c3" />
                <XAxis dataKey="month" tick={{ fill: '#5c4d3e', fontSize: 12 }} />
                <YAxis tick={{ fill: '#5c4d3e', fontSize: 12 }} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend />
                <Bar dataKey="sales" name="Sales (₹)" fill="#1e3a28" radius={[6, 6, 0, 0]} />
                <Bar dataKey="purchases" name="Purchases (₹)" fill="#c98a2c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: '#857360', padding: '4rem 1rem', textAlign: 'center' }}>
              {loading ? 'Loading monthly totals...' : 'Add sales or purchase invoices to see monthly trends.'}
            </p>
          )}
        </div>

        <div className="chart-card">
          <h2>Product-wise Sales</h2>
          {productData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={productData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={105}
                  label
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: '#857360', padding: '4rem 1rem', textAlign: 'center' }}>
              {loading ? 'Loading product breakdown...' : 'No product-wise sales data yet.'}
            </p>
          )}
        </div>

        <div className="chart-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0 }}>Recent Sales</h2>
            <Link href="/admin/sales" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1e3a28' }}>
              View All →
            </Link>
          </div>

          {recentSales.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5d9c3', textAlign: 'left', color: '#857360' }}>
                    <th style={{ padding: '0.55rem 0.4rem' }}>Bill</th>
                    <th style={{ padding: '0.55rem 0.4rem' }}>Party</th>
                    <th style={{ padding: '0.55rem 0.4rem' }}>Date</th>
                    <th style={{ padding: '0.55rem 0.4rem', textAlign: 'right' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSales.map((s) => (
                    <tr key={s.id} style={{ borderBottom: '1px solid #eee5d4' }}>
                      <td style={{ padding: '0.65rem 0.4rem', fontWeight: 600, color: '#1e3a28' }}>
                        {s.bill_no}
                      </td>
                      <td style={{ padding: '0.65rem 0.4rem' }}>{s.party_name}</td>
                      <td style={{ padding: '0.65rem 0.4rem', color: '#5c4d3e' }}>
                        {new Date(s.sales_date).toLocaleDateString('en-IN')}
                      </td>
                      <td style={{ padding: '0.65rem 0.4rem', textAlign: 'right', fontWeight: 700 }}>
                        {formatINR(s.grand_total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#857360', padding: '3rem 1rem', textAlign: 'center' }}>
              {loading ? 'Loading recent invoices...' : 'No sales invoices yet.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
