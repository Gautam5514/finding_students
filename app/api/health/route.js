import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Post-deploy smoke check. Reports which services are actually reachable so a
 * broken deployment says *what* is broken — a missing Atlas IP allowlist entry
 * and a missing environment variable look identical from the outside.
 *
 * Only ever reports presence, never values.
 */
export async function GET() {
  const checks = {
    env: {
      MONGODB_URI: Boolean(process.env.MONGODB_URI),
      AUTH_SECRET: Boolean(process.env.AUTH_SECRET),
      CLOUDINARY: Boolean(
        process.env.CLOUDINARY_CLOUD_NAME &&
          process.env.CLOUDINARY_API_KEY &&
          process.env.CLOUDINARY_API_SECRET,
      ),
      FIREBASE_ADMIN: Boolean(
        process.env.FIREBASE_PROJECT_ID &&
          process.env.FIREBASE_CLIENT_EMAIL &&
          process.env.FIREBASE_PRIVATE_KEY,
      ),
      FIREBASE_CLIENT: Boolean(
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
          process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      ),
    },
    database: "unknown",
  };

  try {
    const connection = await connectDB();
    await connection.connection.db.admin().ping();
    checks.database = "connected";
  } catch (error) {
    checks.database = "unreachable";
    checks.databaseHint = error.message?.includes("ECONNREFUSED")
      ? "Connection refused — check the URI"
      : "Check Atlas Network Access allows 0.0.0.0/0 and the password is current";
  }

  const healthy =
    checks.database === "connected" && Object.values(checks.env).every(Boolean);

  return NextResponse.json(
    { status: healthy ? "ok" : "degraded", ...checks },
    { status: healthy ? 200 : 503 },
  );
}
