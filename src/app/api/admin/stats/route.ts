import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
    try {
        await connectDB();
        const count = await User.countDocuments();
        return Response.json({ count }, { status: 200 });
    } catch (error) {
        console.error("Error fetching user count:", error);
        return Response.json({ count: 0 }, { status: 500 });
    }
}
