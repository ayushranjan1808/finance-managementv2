import { Transaction } from "@/types";
import { ArrowDownIcon, ArrowUpIcon, Wallet } from "lucide-react";

export function OverviewCards({ transactions }: { transactions: Transaction[] }) {
    const income = transactions
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    return (
        <div className="grid gap-6 md:grid-cols-3 animate-fade-in">
            {/* Total Balance Card */}
            <div className="p-6 rounded-2xl border border-slate-700 bg-[#1E293B] shadow-medium hover:shadow-elevated transition-all duration-250 hover:-translate-y-1">
                <div className="flex flex-row items-center justify-between space-y-0 pb-3">
                    <h3 className="tracking-tight text-sm font-semibold text-slate-300 uppercase">Total Balance</h3>
                    <div className="p-2 rounded-xl bg-blue-500/20">
                        <Wallet className="h-6 w-6 text-blue-400" />
                    </div>
                </div>
                <div className="text-3xl font-bold text-white">${balance.toFixed(2)}</div>
                <p className="text-xs text-slate-400 mt-2 font-medium">
                    Current Net Worth
                </p>
            </div>

            {/* Income Card */}
            <div className="p-6 rounded-2xl border border-green-700 bg-[#1E293B] shadow-medium hover:shadow-elevated transition-all duration-250 hover:-translate-y-1">
                <div className="flex flex-row items-center justify-between space-y-0 pb-3">
                    <h3 className="tracking-tight text-sm font-semibold text-green-300 uppercase">Income</h3>
                    <div className="p-2 rounded-xl bg-green-500/20">
                        <ArrowUpIcon className="h-6 w-6 text-green-400" />
                    </div>
                </div>
                <div className="text-3xl font-bold text-green-400">+${income.toFixed(2)}</div>
                <p className="text-xs text-green-300/70 mt-2 font-medium">
                    Total Earnings
                </p>
            </div>

            {/* Expenses Card */}
            <div className="p-6 rounded-2xl border border-red-700 bg-[#1E293B] shadow-medium hover:shadow-elevated transition-all duration-250 hover:-translate-y-1">
                <div className="flex flex-row items-center justify-between space-y-0 pb-3">
                    <h3 className="tracking-tight text-sm font-semibold text-red-300 uppercase">Expenses</h3>
                    <div className="p-2 rounded-xl bg-red-500/20">
                        <ArrowDownIcon className="h-6 w-6 text-red-400" />
                    </div>
                </div>
                <div className="text-3xl font-bold text-red-400">-${expense.toFixed(2)}</div>
                <p className="text-xs text-red-300/70 mt-2 font-medium">
                    Total Spending
                </p>
            </div>
        </div>
    );
}
