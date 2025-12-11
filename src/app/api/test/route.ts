import { connectDB } from "@/lib/mongodb";

export async function GET() {
    try {
        await connectDB();
        return Response.json(
            { status: "OK", message: "MongoDB Connected & API working 🚀" },
            { status: 200 }
        );
    } catch (error: any) {
        return Response.json({ error: error.message }, { status: 500 });
    }
}
