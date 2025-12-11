import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Goal from "@/models/Goal";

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

        const { name, targetAmount, targetDate } = await req.json();

        if (!name || !targetAmount || !targetDate) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        const newGoal = await Goal.create({
            userId: decoded.userId,
            name,
            targetAmount,
            targetDate,
        });

        return NextResponse.json(newGoal, { status: 201 });
    } catch (error: any) {
        console.error("Create Goal Error:", error);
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

        const goals = await Goal.find({ userId: decoded.userId }).sort({ createdAt: -1 });

        return NextResponse.json(goals, { status: 200 });
    } catch (error: any) {
        console.error("Get Goals Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
