import { connectDB } from "@/lib/mongodb";
import Expense from "@/models/Expense";
import Budget from "@/models/Budget";
import Goal from "@/models/Goal";
import mongoose from "mongoose";

export async function getTodayExpense(userId: string) {
    await connectDB();
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const expenses = await Expense.find({
        userId: userId, // Expense uses String userId
        date: { $gte: startOfDay, $lte: endOfDay }
    });

    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    return { total, count: expenses.length, expenses };
}

export async function getMonthlyExpense(userId: string) {
    await connectDB();
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const expenses = await Expense.find({
        userId: userId,
        date: { $gte: startOfMonth }
    });

    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Group by category
    const byCategory = expenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
    }, {} as Record<string, number>);

    return { total, byCategory };
}

export async function getBudgetStatus(userId: string) {
    await connectDB();
    // Budget uses ObjectId for userId
    const budgets = await Budget.find({ userId: new mongoose.Types.ObjectId(userId) });

    // We need to calculate current spending for each budget category to show progress
    // This is a bit complex as budget period varies. For MVP, let's assume monthly budgets for simplicity 
    // or just return the budget limits and let AI infer or generic advice.
    // But better: fetch monthly expenses and map to budgets.

    const { byCategory: monthlyExpenses } = await getMonthlyExpense(userId);

    const status = budgets.map(b => {
        const spent = monthlyExpenses[b.category] || 0;
        return {
            category: b.category,
            limit: b.amount,
            spent: spent,
            remaining: b.amount - spent,
            period: b.period
        };
    });

    return status;
}

export async function getGoalProgress(userId: string) {
    await connectDB();
    // Goal uses ObjectId for userId
    const goals = await Goal.find({ userId: new mongoose.Types.ObjectId(userId) });
    return goals.map(g => ({
        name: g.name,
        target: g.targetAmount,
        current: g.currentAmount,
        deadline: g.targetDate
    }));
}

export async function getRecentExpenses(userId: string, limit: number = 5) {
    await connectDB();
    const expenses = await Expense.find({ userId: userId })
        .sort({ date: -1 })
        .limit(limit);

    return expenses.map(e => ({
        category: e.category,
        amount: e.amount,
        date: e.date,
        notes: e.notes
    }));
}

export async function searchExpenseByKeyword(userId: string, keyword: string) {
    await connectDB();
    const regex = new RegExp(keyword, 'i');
    const expenses = await Expense.find({
        userId: userId,
        $or: [
            { category: regex },
            { notes: regex }
        ]
    }).sort({ date: -1 }).limit(5);

    return expenses;
}
