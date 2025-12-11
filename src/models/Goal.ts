import mongoose from "mongoose";

const GoalSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true },
        name: { type: String, required: true },
        targetAmount: { type: Number, required: true },
        targetDate: { type: Date, required: true },
        createdAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.models.Goal || mongoose.model("Goal", GoalSchema);
