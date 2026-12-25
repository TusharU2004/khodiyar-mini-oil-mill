'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Star,
  Plus,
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

export default function AdminDashboard() {
  const [dailyData, setDailyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [pieData, setPieData] = useState([]);

  const COLORS = ['#1e3a28', '#c98a2c', '#3c6e4d', '#e0b15c'];

  useEffect(() => {
    const daily = [
      { date: '2025-10-05', earnings: 1200 },
      { date: '2025-10-06', earnings: 1500 },
      { date: '2025-10-07', earnings: 800 },
      { date: '2025-10-08', earnings: 1900 },
      { date: '2025-10-09', earnings: 2200 },
      { date: '2025-10-10', earnings: 1700 },
      { date: '2025-10-11', earnings: 2500 },
    ];

    const monthly = [
      { month: 'Jan', earnings: 12000 },
      { month: 'Feb', earnings: 9800 },
      { month: 'Mar', earnings: 14500 },
      { month: 'Apr', earnings: 9000 },
      { month: 'May', earnings: 15500 },
      { month: 'Jun', earnings: 13000 },
      { month: 'Jul', earnings: 16800 },
      { month: 'Aug', earnings: 12000 },
      { month: 'Sep', earnings: 19000 },
      { month: 'Oct', earnings: 21000 },
    ];

    const pie = [
      { name: 'Groundnut Oil', value: 40000 },
      { name: 'Filtered Oil', value: 25000 },
      { name: 'Byproducts', value: 15000 },
      { name: 'Other Sales', value: 8000 },
    ];

    setDailyData(daily);
    setMonthlyData(monthly);
    setPieData(pie);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero">
        <div>
          <h1>Welcome Back to Khodiyar Oil Mill</h1>
          <p>Monitor sales, purchases, products, customer reviews, and inquiries in one place.</p>
        </div>
        <Link href="/admin/sales" className="btn btn-gold btn-sm">
          <Plus size={16} />
          New Sales Invoice
        </Link>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Monthly Sales (Sample)</div>
            <div className="kpi-value">₹21,000</div>
            <div className="kpi-sub">Connect live DB anytime</div>
          </div>
          <div className="kpi-icon">
            <TrendingUp size={21} />
          </div>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Weekly Total (Sample)</div>
            <div className="kpi-value">₹11,800</div>
            <div className="kpi-sub">7-day earnings snapshot</div>
          </div>
          <div className="kpi-icon">
            <ShoppingBag size={21} />
          </div>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Active Pack Sizes</div>
            <div className="kpi-value">3 Packs</div>
            <div className="kpi-sub">1L · 5L · 15Kg Tin</div>
          </div>
          <div className="kpi-icon">
            <Package size={21} />
          </div>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Brand Rating</div>
            <div className="kpi-value">5.0 / 5</div>
            <div className="kpi-sub">Manage in Reviews</div>
          </div>
          <div className="kpi-icon">
            <Star size={21} />
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-card">
          <h2>Daily Earnings Report</h2>
          <ResponsiveContainer width="100%" height={290}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c3" />
              <XAxis dataKey="date" tick={{ fill: '#5c4d3e', fontSize: 12 }} />
              <YAxis tick={{ fill: '#5c4d3e', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="earnings"
                stroke="#1e3a28"
                strokeWidth={3}
                dot={{ fill: '#c98a2c', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Monthly Earnings Report</h2>
          <ResponsiveContainer width="100%" height={290}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5d9c3" />
              <XAxis dataKey="month" tick={{ fill: '#5c4d3e', fontSize: 12 }} />
              <YAxis tick={{ fill: '#5c4d3e', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="earnings" fill="#c98a2c" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card pie-card">
          <h2>Product-wise Earnings</h2>
          <ResponsiveContainer width="100%" height={330}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={115}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
