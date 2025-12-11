import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "default_secret_key_change_me";

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        let decoded: any;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return Response.json({ message: "Invalid token" }, { status: 401 });
        }

        // Verify admin role (assuming role is stored in user doc, not just token)
        await connectDB();
        const adminUser = await User.findById(decoded.userId);
        if (!adminUser || adminUser.role !== 'admin') {
            return Response.json({ message: "Forbidden" }, { status: 403 });
        }

        const users = await User.find({}).select("-password").sort({ createdAt: -1 });

        const formattedUsers = users.map(user => ({
            uid: user._id,
            email: user.email,
            displayName: user.name,
            role: user.role,
            currency: user.currency,
            createdAt: user.createdAt
        }));

        return Response.json(formattedUsers, { status: 200 });

    } catch (error: any) {
        console.error("Fetch users error:", error);
        return Response.json({ message: error.message || "Internal Server Error" }, { status: 500 });
    }
}
