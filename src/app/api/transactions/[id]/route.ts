import { connectDB } from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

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

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const body = await req.json();

        await connectDB();
        const transaction = await Transaction.findOne({ _id: id, userId });

        if (!transaction) {
            return Response.json({ message: "Transaction not found" }, { status: 404 });
        }

        Object.assign(transaction, body);
        await transaction.save();

        return Response.json(transaction, { status: 200 });
    } catch (error) {
        console.error("Update transaction error:", error);
        return Response.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;

        await connectDB();
        const result = await Transaction.deleteOne({ _id: id, userId });

        if (result.deletedCount === 0) {
            return Response.json({ message: "Transaction not found" }, { status: 404 });
        }

        return Response.json({ message: "Transaction deleted" }, { status: 200 });
    } catch (error) {
        console.error("Delete transaction error:", error);
        return Response.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
