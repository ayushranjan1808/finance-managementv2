"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORIES = ["Food", "Transport", "Rent", "Utilities", "Entertainment", "Others"];

interface Expense {
    _id: string;
    category: string;
    amount: number;
    date: string;
    notes?: string;
}

export default function ExpensesPage() {
    const { user } = useAuth();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [notes, setNotes] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const fetchExpenses = async () => {
        if (!user) return;
        try {
            const res = await fetch("/api/expenses");
            if (res.status === 401) {
                toast.error("Session expired. Please log in again.");
                return;
            }
            if (!res.ok) throw new Error("Failed to fetch expenses");
            const data = await res.json();
            setExpenses(data);
        } catch (error) {
            toast.error("Failed to load expenses");
            console.error("Error fetching expenses:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, [user]);

    const validateForm = () => {
        if (!amount || amount.trim() === "") {
            toast.error("Please enter an amount");
            return false;
        }

        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            toast.error("Amount must be greater than 0");
            return false;
        }

        if (!category || category.trim() === "") {
            toast.error("Please select a category");
            return false;
        }

        if (!date) {
            toast.error("Please select a date");
            return false;
        }

        return true;
    };

    const handleAddExpense = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please log in to add expenses");
            return;
        }

        if (!validateForm()) return;

        setSubmitting(true);
        const loadingToast = toast.loading("Adding expense...");

        try {
            const res = await fetch("/api/expenses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    category,
                    amount: parseFloat(amount),
                    date,
                    notes,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                toast.error(data.message || "Failed to add expense");
                return;
            }

            // Success!
            toast.success("Expense added successfully!", { id: loadingToast });

            // Reset form
            setAmount("");
            setNotes("");
            setCategory(CATEGORIES[0]);
            setDate(new Date().toISOString().split('T')[0]);

            // Refresh list
            fetchExpenses();
        } catch (error) {
            toast.error("Failed to connect. Please check your internet.", { id: loadingToast });
            console.error("Error adding expense:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this expense?")) return;

        const loadingToast = toast.loading("Deleting expense...");

        try {
            const res = await fetch(`/api/expenses/${id}`, {
                method: "DELETE",
            });

            const data = await res.json();

            if (!res.ok) {
                toast.error(data.message || "Failed to delete expense");
                return;
            }

            toast.success("Expense deleted successfully", { id: loadingToast });
            fetchExpenses();
        } catch (error) {
            toast.error("Failed to delete expense", { id: loadingToast });
            console.error("Error deleting expense:", error);
        }
    };

    const formatDate = (dateStr: string) => {
        try {
            return new Date(dateStr).toLocaleDateString();
        } catch {
            return 'N/A';
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold tracking-tight text-white">Expense Tracking</h2>

            <div className="grid gap-6 md:grid-cols-12">
                {/* Expense Entry Form */}
                <Card className="md:col-span-4 h-fit">
                    <CardHeader>
                        <CardTitle>Add New Expense</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAddExpense} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Amount *</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    disabled={submitting}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category *</Label>
                                <Select
                                    id="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    disabled={submitting}
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="date">Date *</Label>
                                <Input
                                    id="date"
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    disabled={submitting}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="notes">Notes (Optional)</Label>
                                <Input
                                    id="notes"
                                    placeholder="Description"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    disabled={submitting}
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={submitting}>
                                {submitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Adding...
                                    </>
                                ) : (
                                    "Add Expense"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Expense List */}
                <Card className="md:col-span-8">
                    <CardHeader>
                        <CardTitle>Recent Expenses</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Notes</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="w-[50px]"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center">
                                            <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                                        </TableCell>
                                    </TableRow>
                                ) : expenses.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-slate-400">
                                            No expenses found. Add your first expense above!
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    expenses.map((expense) => (
                                        <TableRow key={expense._id}>
                                            <TableCell>{formatDate(expense.date)}</TableCell>
                                            <TableCell>{expense.category}</TableCell>
                                            <TableCell className="text-slate-300">{expense.notes || "-"}</TableCell>
                                            <TableCell className="text-right font-bold">${expense.amount.toFixed(2)}</TableCell>
                                            <TableCell>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(expense._id)}
                                                    className="hover:bg-red-500/10"
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-400" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
