import { connectDB } from "@/lib/mongodb";
import { Transaction, UserProfile, Budget, Goal } from "@/types";
import User from "@/models/User";
import TransactionModel from "@/models/Transaction";
import BudgetModel from "@/models/Budget";
import GoalModel from "@/models/Goal";

// --- User Operations ---
export const getUser = async (uid: string): Promise<UserProfile | undefined> => {
    try {
        await connectDB();
        const user = await User.findById(uid).select("-password").lean();

        if (!user) return undefined;

        return {
            uid: user._id.toString(),
            email: user.email,
            displayName: user.name,
            role: user.role || "user",
            currency: user.currency || "USD",
            createdAt: user.createdAt,
        } as UserProfile;
    } catch (error) {
        console.error("Error fetching user:", error);
        return undefined;
    }
};

export const createUser = async (uid: string, data: UserProfile): Promise<void> => {
    try {
        await connectDB();
        await User.create({
            _id: uid,
            name: data.displayName,
            email: data.email,
            role: data.role || "user",
            currency: data.currency || "USD",
        });
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
};

export const updateUser = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
    try {
        await connectDB();
        const updateData: any = {};

        if (data.displayName) updateData.name = data.displayName;
        if (data.currency) updateData.currency = data.currency;
        if (data.role) updateData.role = data.role;

        await User.findByIdAndUpdate(uid, updateData, { new: true });
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

export const getAllUsers = async (): Promise<UserProfile[]> => {
    try {
        await connectDB();
        const users = await User.find({}).select("-password").sort({ createdAt: -1 }).lean();

        return users.map(user => ({
            uid: user._id.toString(),
            email: user.email,
            displayName: user.name,
            role: user.role || "user",
            currency: user.currency || "USD",
            createdAt: user.createdAt,
        })) as UserProfile[];
    } catch (error) {
        console.error("Error fetching all users:", error);
        return [];
    }
};

export const getUserCount = async (): Promise<number> => {
    try {
        await connectDB();
        return await User.countDocuments();
    } catch (error) {
        console.error("Error counting users:", error);
        return 0;
    }
};

// --- Transaction Operations ---
export const getTransactions = async (userId: string): Promise<Transaction[]> => {
    try {
        await connectDB();
        const transactions = await TransactionModel.find({ userId })
            .sort({ date: -1 })
            .lean();

        return transactions.map(t => ({
            id: t._id.toString(),
            userId: t.userId.toString(),
            type: t.type,
            category: t.category,
            amount: t.amount,
            description: t.description || "",
            date: t.date,
            createdAt: t.createdAt,
        })) as Transaction[];
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return [];
    }
};

export const addTransaction = async (transaction: Omit<Transaction, "id">): Promise<string> => {
    try {
        await connectDB();
        const newTransaction = await TransactionModel.create({
            userId: transaction.userId,
            type: transaction.type,
            category: transaction.category,
            amount: transaction.amount,
            description: transaction.description || "",
            date: transaction.date || new Date(),
        });

        return newTransaction._id.toString();
    } catch (error) {
        console.error("Error adding transaction:", error);
        throw error;
    }
};

export const updateTransaction = async (id: string, updates: Partial<Transaction>): Promise<void> => {
    try {
        await connectDB();
        const updateData: any = {};

        if (updates.type) updateData.type = updates.type;
        if (updates.category) updateData.category = updates.category;
        if (updates.amount !== undefined) updateData.amount = updates.amount;
        if (updates.description !== undefined) updateData.description = updates.description;
        if (updates.date) updateData.date = updates.date;

        await TransactionModel.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
        console.error("Error updating transaction:", error);
        throw error;
    }
};

export const deleteTransaction = async (id: string): Promise<void> => {
    try {
        await connectDB();
        await TransactionModel.findByIdAndDelete(id);
    } catch (error) {
        console.error("Error deleting transaction:", error);
        throw error;
    }
};

// --- Budget Operations ---
export const getBudgets = async (userId: string): Promise<Budget[]> => {
    try {
        await connectDB();
        const budgets = await BudgetModel.find({ userId }).lean();

        return budgets.map(b => ({
            id: b._id.toString(),
            userId: b.userId.toString(),
            category: b.category,
            limitAmount: b.limitAmount,
            period: b.period,
            createdAt: b.createdAt,
        })) as Budget[];
    } catch (error) {
        console.error("Error fetching budgets:", error);
        return [];
    }
};

export const addBudget = async (budget: Omit<Budget, "id">): Promise<string> => {
    try {
        await connectDB();
        const newBudget = await BudgetModel.create({
            userId: budget.userId,
            category: budget.category,
            limitAmount: budget.limitAmount,
            period: budget.period,
        });

        return newBudget._id.toString();
    } catch (error) {
        console.error("Error adding budget:", error);
        throw error;
    }
};

export const deleteBudget = async (id: string): Promise<void> => {
    try {
        await connectDB();
        await BudgetModel.findByIdAndDelete(id);
    } catch (error) {
        console.error("Error deleting budget:", error);
        throw error;
    }
};

// --- Goal Operations ---
export const getGoals = async (userId: string): Promise<Goal[]> => {
    try {
        await connectDB();
        const goals = await GoalModel.find({ userId }).lean();

        return goals.map(g => ({
            id: g._id.toString(),
            userId: g.userId.toString(),
            name: g.name,
            targetAmount: g.targetAmount,
            currentAmount: g.currentAmount || 0,
            targetDate: g.targetDate,
            createdAt: g.createdAt,
        })) as Goal[];
    } catch (error) {
        console.error("Error fetching goals:", error);
        return [];
    }
};

export const addGoal = async (goal: Omit<Goal, "id">): Promise<string> => {
    try {
        await connectDB();
        const newGoal = await GoalModel.create({
            userId: goal.userId,
            name: goal.name,
            targetAmount: goal.targetAmount,
            currentAmount: goal.currentAmount || 0,
            targetDate: goal.targetDate,
        });

        return newGoal._id.toString();
    } catch (error) {
        console.error("Error adding goal:", error);
        throw error;
    }
};

export const updateGoal = async (id: string, updates: Partial<Goal>): Promise<void> => {
    try {
        await connectDB();
        const updateData: any = {};

        if (updates.name) updateData.name = updates.name;
        if (updates.targetAmount !== undefined) updateData.targetAmount = updates.targetAmount;
        if (updates.currentAmount !== undefined) updateData.currentAmount = updates.currentAmount;
        if (updates.targetDate) updateData.targetDate = updates.targetDate;

        await GoalModel.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
        console.error("Error updating goal:", error);
        throw error;
    }
};

export const deleteGoal = async (id: string): Promise<void> => {
    try {
        await GoalModel.findByIdAndDelete(id);
    } catch (error) {
        console.error("Error deleting goal:", error);
        throw error;
    }
};
