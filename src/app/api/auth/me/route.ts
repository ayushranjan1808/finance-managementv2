import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || "default_secret_key_change_me";

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return Response.json({ user: null }, { status: 200 });
        }

        let decoded: any;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (err) {
            return Response.json({ user: null }, { status: 200 });
        }

        await connectDB();
        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return Response.json({ user: null }, { status: 200 });
        }

        return Response.json({
            user: {
                uid: user._id,
                email: user.email,
                displayName: user.name,
                currency: user.currency
            }
        });

    } catch (error: any) {
        console.error("Auth check error:", error);
        return Response.json({ user: null, error: error.message }, { status: 500 });
    }
}
