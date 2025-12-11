import { useState, useEffect } from "react";

export interface SummaryData {
    totalBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
}

export interface MonthlyTrendData {
    month: string;
    income: number;
    expense: number;
}

export interface ExpenseBreakdownData {
    name: string;
    value: number;
    [key: string]: string | number;
}

export interface RecentTransaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    category: string;
    type: "income" | "expense";
}

export interface DashboardData {
    summaryData: SummaryData;
    monthlyTrendData: MonthlyTrendData[];
    expenseBreakdownData: ExpenseBreakdownData[];
    recentTransactions: RecentTransaction[];
    loading: boolean;
}

export function useDashboardData(): DashboardData {
    const [data, setData] = useState<DashboardData>({
        summaryData: {
            totalBalance: 0,
            monthlyIncome: 0,
            monthlyExpenses: 0,
        },
        monthlyTrendData: [],
        expenseBreakdownData: [],
        recentTransactions: [],
        loading: true,
    });

    useEffect(() => {
        // Simulate API fetch
        const fetchData = async () => {
            // Mock Data
            const mockData: DashboardData = {
                summaryData: {
                    totalBalance: 45320.50,
                    monthlyIncome: 8500.00,
                    monthlyExpenses: 3250.00,
                },
                monthlyTrendData: [
                    { month: "Jan", income: 4000, expense: 2400 },
                    { month: "Feb", income: 3000, expense: 1398 },
                    { month: "Mar", income: 2000, expense: 9800 },
                    { month: "Apr", income: 2780, expense: 3908 },
                    { month: "May", income: 1890, expense: 4800 },
                    { month: "Jun", income: 2390, expense: 3800 },
                ],
                expenseBreakdownData: [
                    { name: "Rent", value: 1200 },
                    { name: "Food", value: 800 },
                    { name: "Shopping", value: 400 },
                    { name: "Utilities", value: 300 },
                    { name: "Transport", value: 250 },
                ],
                recentTransactions: [
                    { id: "1", date: "2025-11-20", description: "Grocery Store", amount: 150.50, category: "Food", type: "expense" },
                    { id: "2", date: "2025-11-19", description: "Freelance Payment", amount: 1200.00, category: "Income", type: "income" },
                    { id: "3", date: "2025-11-18", description: "Electric Bill", amount: 85.00, category: "Utilities", type: "expense" },
                    { id: "4", date: "2025-11-17", description: "Uber Ride", amount: 24.00, category: "Transport", type: "expense" },
                ],
                loading: false,
            };

            // Simulate delay
            await new Promise((resolve) => setTimeout(resolve, 500));
            setData(mockData);
        };

        fetchData();
    }, []);

    return data;
}
