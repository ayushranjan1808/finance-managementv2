import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Budget from "@/models/Budget";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "default_secret_key_change_me";

export async function POST(req: Request) {
    try {
        await connectDB();

        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        let decoded: any;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return NextResponse.json({ message: "Invalid Token" }, { status: 401 });
        }

        const { category, limitAmount, period } = await req.json();

        if (!category || !limitAmount || !period) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        const newBudget = await Budget.create({
            userId: decoded.userId,
            category,
            limitAmount,
            period,
        });

        return NextResponse.json(newBudget, { status: 201 });
    } catch (error: any) {
        console.error("Create Budget Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await connectDB();

        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        let decoded: any;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return NextResponse.json({ message: "Invalid Token" }, { status: 401 });
        }

        const budgets = await Budget.find({ userId: decoded.userId }).sort({ createdAt: -1 });

        return NextResponse.json(budgets, { status: 200 });
    } catch (error: any) {
        console.error("Get Budgets Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
