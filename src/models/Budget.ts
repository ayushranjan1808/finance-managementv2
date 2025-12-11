import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true },
        category: { type: String, required: true },
        limitAmount: { type: Number, required: true },
        period: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.models.Budget || mongoose.model("Budget", BudgetSchema);
