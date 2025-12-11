import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Goal from "@/models/Goal";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "default_secret_key_change_me";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

        const { id } = await params;
        const body = await req.json();

        const updatedGoal = await Goal.findOneAndUpdate(
            { _id: id, userId: decoded.userId },
            { $set: body },
            { new: true }
        );

        if (!updatedGoal) {
            return NextResponse.json({ message: "Goal not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json(updatedGoal, { status: 200 });
    } catch (error: any) {
        console.error("Update Goal Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

        const { id } = await params;

        const deletedGoal = await Goal.findOneAndDelete({ _id: id, userId: decoded.userId });

        if (!deletedGoal) {
            return NextResponse.json({ message: "Goal not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json({ message: "Goal deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Goal Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
