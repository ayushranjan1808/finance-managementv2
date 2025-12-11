import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

let globalWithMongoose = global as any;

export async function connectDB() {
    if (!MONGODB_URI) {
        throw new Error("❌ Missing MONGODB_URI in environment variables");
    }

    if (globalWithMongoose.mongoose) return globalWithMongoose.mongoose;

    try {
        const conn = await mongoose.connect(MONGODB_URI);
        globalWithMongoose.mongoose = conn;
        console.log(`🔥 MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error("❌ Error connecting to MongoDB:", error);
        throw error;
    }
}

export default connectDB;
