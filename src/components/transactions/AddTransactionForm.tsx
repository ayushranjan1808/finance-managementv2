"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { addTransaction } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/constants";
import { TransactionType } from "@/types";

export function AddTransactionForm({ onSuccess }: { onSuccess?: () => void }) {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [type, setType] = useState<TransactionType>("expense");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [description, setDescription] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        try {
            await addTransaction({
                userId: user.uid,
                type,
                amount: parseFloat(amount),
                category,
                date: new Date(date),
                description,
            });

            // Reset form
            setAmount("");
            setDescription("");
            setDate(new Date().toISOString().split("T")[0]);
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error("Error adding transaction", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
            <div className="flex gap-2 p-1 bg-muted rounded-lg">
                <button
                    type="button"
                    onClick={() => { setType("expense"); setCategory(EXPENSE_CATEGORIES[0]); }}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === "expense" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Expense
                </button>
                <button
                    type="button"
                    onClick={() => { setType("income"); setCategory(INCOME_CATEGORIES[0]); }}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === "income" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Income
                </button>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Amount</label>
                <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-2 rounded-md border bg-background"
                    placeholder="0.00"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 rounded-md border bg-background"
                >
                    {(type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2 rounded-md border bg-background"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-2 rounded-md border bg-background"
                    placeholder="What was this for?"
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Adding..." : "Add Transaction"}
            </Button>
        </form>
    );
}
