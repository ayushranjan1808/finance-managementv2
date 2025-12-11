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

// DELETE - Delete an expense
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized - Please log in again" }, { status: 401 });
        }

        const { id } = await params;

        await connectDB();
        const expense = await Expense.findById(id);

        if (!expense) {
            return Response.json({ message: "Expense not found" }, { status: 404 });
        }

        // Verify expense belongs to user
        if (expense.userId !== userId) {
            return Response.json({ message: "Forbidden - You don't have permission" }, { status: 403 });
        }

        await Expense.findByIdAndDelete(id);

        return Response.json({ message: "Expense deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Delete expense error:", error);
        return Response.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}

// PATCH - Update an expense
export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await getUser(req);
        if (!userId) {
            return Response.json({ message: "Unauthorized - Please log in again" }, { status: 401 });
        }

        const { id } = await params;
        const body = await req.json();
        const { category, amount, date, notes } = body;

        await connectDB();
        const expense = await Expense.findById(id);

        if (!expense) {
            return Response.json({ message: "Expense not found" }, { status: 404 });
        }

        // Verify expense belongs to user
        if (expense.userId !== userId) {
            return Response.json({ message: "Forbidden - You don't have permission" }, { status: 403 });
        }

        // Validation
        if (category !== undefined && category.trim() === "") {
            return Response.json({ message: "Category cannot be empty" }, { status: 400 });
        }

        if (amount !== undefined && (isNaN(amount) || parseFloat(amount) <= 0)) {
            return Response.json({ message: "Amount must be greater than 0" }, { status: 400 });
        }

        // Update fields
        if (category) expense.category = category.trim();
        if (amount) expense.amount = parseFloat(amount);
        if (date) expense.date = new Date(date);
        if (notes !== undefined) expense.notes = notes.trim();

        await expense.save();

        return Response.json(expense, { status: 200 });
    } catch (error: any) {
        console.error("Update expense error:", error);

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
