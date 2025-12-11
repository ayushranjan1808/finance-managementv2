"use client";

import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

interface Expense {
  amount: number;
  category: string;
  date: string;
}

// Pie colors (adjust if you want)
const COLORS = ["#4F46E5", "#22C55E", "#EF4444", "#F59E0B", "#3B82F6", "#A78BFA", "#06B6D4"];

export default function DashboardCharts() {
  const [monthlyData, setMonthlyData] = useState<{ month: string; amount: number }[]>([]);
  const [categoryData, setCategoryData] = useState<{ name: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function loadExpenses() {
      try {
        setLoading(true);
        const res = await fetch("/api/expenses");
        if (!res.ok) {
          console.error("Failed to fetch /api/expenses:", res.status);
          setMonthlyData([]);
          setCategoryData([]);
          return;
        }
        const data: Expense[] = await res.json();

        // Group by month (short name) and by category
        const monthlyMap: Record<string, number> = {};
        const categoryMap: Record<string, number> = {};

        data.forEach((e) => {
          // defensive: ensure date exists
          const date = e.date ? new Date(e.date) : new Date();
          const month = date.toLocaleString("default", { month: "short", timeZone: "UTC" });

          monthlyMap[month] = (monthlyMap[month] || 0) + Number(e.amount || 0);
          const cat = e.category || "Other";
          categoryMap[cat] = (categoryMap[cat] || 0) + Number(e.amount || 0);
        });

        // Convert maps to arrays - keep months sorted by calendar order
        const monthOrder = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const monthlyArr = Object.keys(monthlyMap)
          .sort((a,b) => monthOrder.indexOf(a) - monthOrder.indexOf(b))
          .map((m) => ({ month: m, amount: Math.round(monthlyMap[m] * 100) / 100 }));

        const categoryArr = Object.keys(categoryMap)
          .map((k) => ({ name: k, value: Math.round(categoryMap[k] * 100) / 100 }));

        if (!mounted) return;
        setMonthlyData(monthlyArr);
        setCategoryData(categoryArr);
      } catch (err) {
        console.error("Error loading expenses:", err);
        setMonthlyData([]);
        setCategoryData([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadExpenses();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <div className="p-5 bg-white/5 rounded-xl border border-white/10 shadow-sm min-h-[320px]">
        <h2 className="text-xl font-semibold mb-3 text-white">Monthly Expense Trend</h2>

        {loading ? (
          <div className="flex items-center justify-center h-64 text-gray-300">Loading chart…</div>
        ) : monthlyData.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-300">No expense data yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2b2b2b" />
              <XAxis dataKey="month" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#4F46E5" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="p-5 bg-white/5 rounded-xl border border-white/10 shadow-sm min-h-[320px]">
        <h2 className="text-xl font-semibold mb-3 text-white">Category-wise Spending</h2>

        {loading ? (
          <div className="flex items-center justify-center h-64 text-gray-300">Loading chart…</div>
        ) : categoryData.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-300">No expense categories yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name}`}
                labelLine={false}
              >
                {categoryData.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `₹${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
