import mongoose, { Schema, model, models, Document } from "mongoose";

export interface IExpense extends Document {
    userId: string;
    category: string;
    amount: number;
    date: Date;
    notes?: string;
    createdAt: Date;
}

const ExpenseSchema = new Schema({
    userId: {
        type: String,
        required: [true, "User ID is required"],
        index: true,
    },
    category: {
        type: String,
        required: [true, "Category is required"],
    },
    amount: {
        type: Number,
        required: [true, "Amount is required"],
        min: [0.01, "Amount must be greater than 0"],
    },
    date: {
        type: Date,
        required: [true, "Date is required"],
    },
    notes: {
        type: String,
        default: "",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Index for faster queries
ExpenseSchema.index({ userId: 1, createdAt: -1 });

const Expense = models.Expense || model<IExpense>("Expense", ExpenseSchema);

export default Expense;
