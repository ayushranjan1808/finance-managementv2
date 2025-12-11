"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface Expense {
    amount: number;
    date: string;
}

export default function PortfolioGrowthChart() {
    const FIXED_MONTHLY_INCOME = 20000;

    const [savingsData, setSavingsData] = useState<any[]>([]);

    useEffect(() => {
        async function loadExpenses() {
            try {
                const res = await fetch("/api/expenses");
                const expenses: Expense[] = await res.json();

                const monthlyExpense: any = {};

                expenses.forEach((exp) => {
                    const month = new Date(exp.date).toLocaleString("default", { month: "short" });
                    monthlyExpense[month] = (monthlyExpense[month] || 0) + exp.amount;
                });

                const portfolio = Object.keys(monthlyExpense).map((month) => ({
                    month,
                    expense: monthlyExpense[month],
                    savings: FIXED_MONTHLY_INCOME - monthlyExpense[month],
                }));

                setSavingsData(portfolio);
            } catch (err) {
                console.log("Error:", err);
            }
        }

        loadExpenses();
    }, []);

    return (
        <div className="p-5 bg-white/10 rounded-xl border border-white/20 backdrop-blur-md shadow-lg mt-6">
            <h2 className="text-xl font-bold mb-3 text-white">Portfolio Growth (Savings Trend)</h2>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={savingsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="month" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip />
                    <Line type="monotone" dataKey="savings" stroke="#22C55E" strokeWidth={3} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
