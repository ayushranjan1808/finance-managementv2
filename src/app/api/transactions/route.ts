import { connectDB } from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "default_secret_key_change_me";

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
        const transactions = await Transaction.find({ userId }).sort({ date: -1 });

        return Response.json(transactions, { status: 200 });
    } catch (error) {
        console.error("Get transactions error:", error);
        return Response.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { type, category, amount, description, date } = body;

        if (!type || !category || !amount) {
            return Response.json({ message: "Missing required fields" }, { status: 400 });
        }

        await connectDB();
        const newTransaction = await Transaction.create({
            userId,
            type,
            category,
            amount,
            description,
            date: date || new Date(),
        });

        return Response.json(newTransaction, { status: 201 });
    } catch (error) {
        console.error("Create transaction error:", error);
        return Response.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
