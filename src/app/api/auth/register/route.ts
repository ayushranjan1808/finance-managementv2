import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return Response.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        await connectDB();

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return Response.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return Response.json(
            {
                message: "User registered successfully",
                user: {
                    uid: newUser._id,
                    email: newUser.email,
                    displayName: newUser.name
                }
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Registration error:", error);
        return Response.json(
            { message: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
