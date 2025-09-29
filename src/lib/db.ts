import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;
const MONGODB_DB = process.env.MONGODB_DB;

type Cached = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

declare global { var _mongooseCache: Cached | undefined; }

export async function dbConnect() {
  if (!global._mongooseCache) global._mongooseCache = { conn: null, promise: null };
  const cached = global._mongooseCache;

  if (cached.conn) {
    console.log("✅ Using existing MongoDB connection");
    return cached.conn;
  }
  if (!cached.promise) {
    console.log("🚀 Connecting to MongoDB…");
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: MONGODB_DB,
        serverSelectionTimeoutMS: 5000, // <-- fail in 5s instead of hanging
      })
      .then((m) => {
        console.log("🎉 MongoDB connected");
        return m;
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
