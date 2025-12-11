const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

console.log("URI defined:", !!MONGODB_URI);

async function test() {
    try {
        console.log("Testing MongoDB connection...");
        await mongoose.connect(MONGODB_URI);
        console.log("Connection successful!");
        console.log("Host:", mongoose.connection.host);
        process.exit(0);
    } catch (error) {
        console.error("Connection failed:", error);
        process.exit(1);
    }
}

test();
