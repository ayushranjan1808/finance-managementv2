import { connectDB } from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import mongoose from "mongoose";

const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key_change_me";

async function getUser(req: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;
    try {
        const decoded: any = jwt.verify(token, JWT_SECRET);
        return decoded.userId;
    } catch (err) {
        return null;
    }
}

export async function GET(req: Request) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        await connectDB();

        // Aggregate totals
        const totals = await Transaction.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" },
                },
            },
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        totals.forEach((t) => {
            if (t._id === "income") totalIncome = t.total;
            if (t._id === "expense") totalExpense = t.total;
        });

        const balance = totalIncome - totalExpense;

        // Aggregate by category (expenses only)
        const categoryBreakdown = await Transaction.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId),
                    type: "expense",
                },
            },
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" },
                },
            },
            { $sort: { total: -1 } },
        ]);

        return Response.json({
            totalIncome,
            totalExpense,
            balance,
            categoryBreakdown: categoryBreakdown.map(c => ({ category: c._id, amount: c.total })),
        }, { status: 200 });

    } catch (error) {
        console.error("Dashboard summary error:", error);
        return Response.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
