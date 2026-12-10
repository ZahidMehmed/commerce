import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dotenv.config();

// Sirf local computer par Google DNS lagayein, Vercel par nahi
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

mongoose.set("strictQuery", false);

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  const dbUrl = process.env.MONGO_URI || process.env.DATABASE_URL;

  if (!dbUrl) {
    throw new Error("MONGO_URI environment variable missing hai!");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(dbUrl, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((mongooseInstance) => {
        console.log("✅ MongoDB Successfully Connected!");
        return mongooseInstance;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    console.error("❌ Database connection failure:", error.message);
    throw error;
  }

  return cached.conn;
}

export default connectDB;
