import { connectDB } from "@/lib/mongodb";
import Expense from "@/models/Expense";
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

// GET - Fetch all expenses for the logged-in user
export async function GET(req: Request) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized - Please log in again" }, { status: 401 });
        }

        await connectDB();
        const expenses = await Expense.find({ userId }).sort({ date: -1 });

        return Response.json(expenses, { status: 200 });
    } catch (error) {
        console.error("Get expenses error:", error);
        return Response.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}

// POST - Create a new expense
export async function POST(req: Request) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized - Please log in again" }, { status: 401 });
        }

        const body = await req.json();
        const { category, amount, date, notes } = body;

        // Validation
        if (!category || category.trim() === "") {
            return Response.json({ message: "Please select a category" }, { status: 400 });
        }

        if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
            return Response.json({ message: "Amount must be greater than 0" }, { status: 400 });
        }

        if (!date) {
            return Response.json({ message: "Please select a date" }, { status: 400 });
        }

        await connectDB();
        const newExpense = await Expense.create({
            userId,
            category: category.trim(),
            amount: parseFloat(amount),
            date: new Date(date),
            notes: notes?.trim() || "",
        });

        return Response.json(newExpense, { status: 201 });
    } catch (error: any) {
        console.error("Create expense error:", error);

        // Handle mongoose validation errors
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors)
                .map((err: any) => err.message)
                .join(", ");
            return Response.json({ message: messages }, { status: 400 });
        }

        return Response.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
