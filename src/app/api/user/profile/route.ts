import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key_change_me";

export async function PUT(req: Request) {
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

        const { displayName, currency } = await req.json();

        await connectDB();
        const updatedUser = await User.findByIdAndUpdate(
            decoded.userId,
            { name: displayName, currency },
            { new: true }
        ).select("-password");

        if (!updatedUser) {
            return Response.json({ message: "User not found" }, { status: 404 });
        }

        return Response.json({
            message: "Profile updated successfully",
            user: {
                uid: updatedUser._id,
                email: updatedUser.email,
                displayName: updatedUser.name,
                currency: updatedUser.currency
            }
        });

    } catch (error: any) {
        console.error("Profile update error:", error);
        return Response.json({ message: error.message || "Internal Server Error" }, { status: 500 });
    }
}
