"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Receipt, PiggyBank, Target, PieChart, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Expenses", href: "/dashboard/expenses", icon: Receipt },
    { name: "Budgets", href: "/dashboard/budgets", icon: PiggyBank },
    { name: "Goals", href: "/dashboard/goals", icon: Target },
    { name: "Reports", href: "/dashboard/reports", icon: PieChart },
    { name: "Profile", href: "/dashboard/profile", icon: User },
];

export function UserSidebar() {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <div className="flex h-full w-64 flex-col bg-[#111827] text-white shadow-elevated border-r border-slate-800">
            {/* Brand Header */}
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    SmartBudget
                </h1>
                <p className="text-xs text-slate-400 mt-1">Finance Tracker</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-250",
                                isActive
                                    ? "bg-[#1E293B] text-white shadow-lg"
                                    : "text-slate-300 hover:bg-[#2563EB] hover:text-white hover:translate-x-1"
                            )}
                        >
                            <Icon className={cn("h-5 w-5", isActive ? "text-blue-400" : "text-slate-400")} />
                            <span className="text-white">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Logout Section */}
            <div className="p-4 border-t border-slate-800">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-slate-300 hover:text-red-400 hover:bg-slate-800 transition-all duration-250"
                    onClick={logout}
                >
                    <LogOut className="h-5 w-5" />
                    <span className="text-white">Logout</span>
                </Button>
            </div>
        </div>
    );
}
