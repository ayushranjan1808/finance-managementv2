"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, PiggyBank, Target, TrendingDown } from "lucide-react";
import { getTransactions, getBudgets, getGoals } from "@/lib/db";
import { Transaction, Budget, Goal } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import DashboardCharts from "@/components/dashboard/DashboardCharts";
import PortfolioGrowthChart from "@/components/dashboard/PortfolioGrowthChart";

export default function UserDashboard() {
    const { user } = useAuth();
    const [expenses, setExpenses] = useState<Transaction[]>([]);
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;

            try {
                // Fetch Dashboard Summary
                const summaryRes = await fetch("/api/dashboard/summary");
                if (!summaryRes.ok) throw new Error("Failed to fetch summary");
                const summaryData = await summaryRes.json();

                // Fetch Recent Transactions
                const transactionsRes = await fetch("/api/transactions");
                if (!transactionsRes.ok) throw new Error("Failed to fetch transactions");
                const transactionsData = await transactionsRes.json();

                setExpenses(transactionsData.filter((t: Transaction) => t.type === "expense").slice(0, 5));

                // Set summary data (using state or just logging for now as the UI expects specific state)
                // Ideally we would update the state to hold summaryData

                // Fetch Budgets
                const budgetsRes = await fetch("/api/budgets");
                if (budgetsRes.ok) {
                    const budgetsData = await budgetsRes.json();
                    setBudgets(budgetsData);
                }

                // Fetch Goals
                const goalsRes = await fetch("/api/goals");
                if (goalsRes.ok) {
                    const goalsData = await goalsRes.json();
                    setGoals(goalsData);
                }

            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    if (loading) {
        return <div>Loading dashboard...</div>;
    }

    const totalExpensesThisMonth = expenses.reduce((acc, curr) => acc + curr.amount, 0); // Simplified for demo
    const activeBudgetsCount = budgets.length;
    const goalsInProgressCount = goals.length;

    const formatDate = (date: { seconds: number } | Date | string) => {
        if (!date) return 'N/A';
        if (typeof date === 'string') return new Date(date).toLocaleDateString();
        if ('seconds' in date) return new Date(date.seconds * 1000).toLocaleDateString();
        return (date as Date).toLocaleDateString();
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Expenses (Recent)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${totalExpensesThisMonth.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">
                            Based on recent activity
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Budgets</CardTitle>
                        <PiggyBank className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{activeBudgetsCount}</div>
                        <p className="text-xs text-muted-foreground">
                            Budgets currently active
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Goals In Progress</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{goalsInProgressCount}</div>
                        <p className="text-xs text-muted-foreground">
                            Financial goals set
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Last Expense</CardTitle>
                        <TrendingDown className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            ${expenses[0]?.amount.toFixed(2) || "0.00"}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {expenses[0]?.category || "No expenses"}
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Expenses</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {expenses.map((expense) => (
                                    <TableRow key={expense.id}>
                                        <TableCell className="font-medium">{expense.category}</TableCell>
                                        <TableCell>{formatDate(expense.date)}</TableCell>
                                        <TableCell className="text-right">${expense.amount.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                                {expenses.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center">No recent expenses</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Placeholder for charts or quick actions */}
                        <div className="h-[200px] flex items-center justify-center border rounded-md bg-muted/10 text-muted-foreground">
                            Chart Placeholder
                        </div>
                    </CardContent>
                </Card>
            </div>

            <DashboardCharts />
            <PortfolioGrowthChart />
        </div>
    );
}
