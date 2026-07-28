import mongoose from "mongoose";

// Cached across hot reloads in dev and across warm serverless invocations in
// prod, so we never open a new connection pool per request.
const cached = globalThis._mongoose ?? { conn: null, promise: null };
globalThis._mongoose = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;

  // Checked here rather than at import time: a missing variable should fail
  // the request that needs the database, not the whole build.
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI in environment");

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
      // Serverless runs many short-lived instances, each with its own pool.
      // A small cap keeps a traffic spike from exhausting Atlas connections.
      maxPoolSize: 5,
      minPoolSize: 0,
      // Fail fast instead of hanging a lambda until the platform kills it —
      // usually means the deployment's IP isn't allowed in Atlas.
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
