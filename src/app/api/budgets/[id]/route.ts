import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Budget from "@/models/Budget";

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

        const updatedBudget = await Budget.findOneAndUpdate(
            { _id: id, userId: decoded.userId },
            { $set: body },
            { new: true }
        );

        if (!updatedBudget) {
            return NextResponse.json({ message: "Budget not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json(updatedBudget, { status: 200 });
    } catch (error: any) {
        console.error("Update Budget Error:", error);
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

        const deletedBudget = await Budget.findOneAndDelete({ _id: id, userId: decoded.userId });

        if (!deletedBudget) {
            return NextResponse.json({ message: "Budget not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json({ message: "Budget deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Budget Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
