"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getBudgets, addBudget, deleteBudget, getTransactions } from "@/lib/db";
import { Budget, Transaction } from "@/types";
import { Trash2 } from "lucide-react";

const CATEGORIES = ["Food", "Transport", "Rent", "Utilities", "Entertainment", "Others"];

export default function BudgetsPage() {
    const { user } = useAuth();
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [expenses, setExpenses] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [period, setPeriod] = useState("monthly");
    const [submitting, setSubmitting] = useState(false);

    const fetchData = async () => {
        if (!user) return;
        try {
            // Fetch Budgets
            const res = await fetch("/api/budgets");
            if (res.ok) {
                const data = await res.json();
                setBudgets(data);
            }

            // Fetch Expenses to calculate progress
            const resTrans = await fetch("/api/transactions");
            if (!resTrans.ok) throw new Error("Failed to fetch transactions");
            const dataTrans = await resTrans.json();
            const expensesData = dataTrans.filter((t: Transaction) => t.type === "expense");
            setExpenses(expensesData);

        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [user]);

    const handleAddBudget = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSubmitting(true);

        try {
            const res = await fetch("/api/budgets", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    category,
                    limitAmount: parseFloat(amount),
                    period
                }),
            });

            if (!res.ok) throw new Error("Failed to create budget");

            // Reset form
            setAmount("");
            setCategory(CATEGORIES[0]);

            // Refresh list
            fetchData();
        } catch (error) {
            console.error("Error adding budget:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this budget?")) return;
        try {
            const res = await fetch(`/api/budgets/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to delete budget");
            fetchData();
        } catch (error) {
            console.error("Error deleting budget:", error);
        }
    };

    const calculateSpent = (category: string) => {
        return expenses
            .filter(e => e.category === category)
            .reduce((acc, curr) => acc + curr.amount, 0);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Budget Management</h2>

            <div className="grid gap-6 md:grid-cols-12">
                {/* Budget Creation Form */}
                <Card className="md:col-span-4 h-fit">
                    <CardHeader>
                        <CardTitle>Create Budget</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAddBudget} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    id="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="amount">Limit Amount</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    required
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="period">Period</Label>
                                <Select
                                    id="period"
                                    value={period}
                                    onChange={(e) => setPeriod(e.target.value)}
                                >
                                    <option value="weekly">Weekly</option>
                                    <option value="monthly">Monthly</option>
                                    <option value="yearly">Yearly</option>
                                </Select>
                            </div>
                            <Button type="submit" className="w-full" disabled={submitting}>
                                {submitting ? "Creating..." : "Set Budget"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Budget List */}
                <div className="md:col-span-8 space-y-4">
                    {loading ? (
                        <div>Loading budgets...</div>
                    ) : budgets.length === 0 ? (
                        <Card>
                            <CardContent className="p-6 text-center text-muted-foreground">
                                No budgets set. Create one to start tracking!
                            </CardContent>
                        </Card>
                    ) : (
                        budgets.map((budget) => {
                            const spent = calculateSpent(budget.category);
                            const percentage = Math.min((spent / budget.limitAmount) * 100, 100);
                            const isOverBudget = spent > budget.limitAmount;

                            return (
                                <Card key={budget._id}>
                                    <CardHeader className="pb-2">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg font-medium">{budget.category}</CardTitle>
                                            <Button variant="ghost" size="sm" onClick={() => handleDelete(budget._id)}>
                                                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className={isOverBudget ? "text-destructive font-medium" : ""}>
                                                    ${spent.toFixed(2)} spent
                                                </span>
                                                <span className="text-muted-foreground">
                                                    of ${budget.limitAmount.toFixed(2)} {budget.period}
                                                </span>
                                            </div>
                                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${isOverBudget ? 'bg-destructive' : 'bg-primary'}`}
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                            <p className="text-xs text-muted-foreground text-right">
                                                {percentage.toFixed(1)}% used
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
