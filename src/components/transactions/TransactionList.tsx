"use client";

import { Transaction } from "@/types";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TransactionListProps {
    transactions: Transaction[];
    onDelete: (id: string) => void;
    loading?: boolean;
}

export function TransactionList({ transactions, onDelete, loading }: TransactionListProps) {
    if (loading) return <div className="p-4 text-center text-muted-foreground">Loading transactions...</div>;

    if (transactions.length === 0) {
        return (
            <div className="p-8 text-center border rounded-lg bg-card text-muted-foreground">
                No transactions yet. Add one to get started!
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {transactions.map((t) => (
                <div
                    key={t.id}
                    className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {t.type === 'income' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        </div>
                        <div>
                            <p className="font-medium">{t.category}</p>
                            <p className="text-sm text-muted-foreground">{t.description}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground">{t.date.toLocaleDateString()}</p>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => t.id && onDelete(t.id)}>
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    );
}
