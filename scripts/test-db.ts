import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function testDB() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("❌ MONGODB_URI missing in environment variables");
        }

        console.log("⏳ Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("🔥 MongoDB Connected Successfully!");

        if (mongoose.connection.db) {
            const collections = await mongoose.connection.db.listCollections().toArray();
            console.log("📁 Available Collections:", collections.map(c => c.name));
        }

        await mongoose.connection.close();
        console.log("🔌 Connection Closed.\n\n✔ Test Completed Successfully.\n");
    } catch (err: any) {
        console.error("❌ Connection Failed:", err.message);
        process.exit(1);
    }
}

testDB();
