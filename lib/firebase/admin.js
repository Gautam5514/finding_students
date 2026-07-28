import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getStorage } from "firebase-admin/storage";

/**
 * Server-only Firebase. This module holds the service account and must never
 * be imported from a client component — the "server-only" guard below turns a
 * mistake into a build error instead of a leaked private key.
 */
import "server-only";

/**
 * Initialised on first use, not at import. Building without the service
 * account present should not fail the build; only the sign-in requests that
 * need to verify a token should fail, and with a clear message.
 */
function app() {
  if (getApps().length) return getApp();

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Missing Firebase Admin credentials in environment");
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      // Dashboards and .env files store the key with literal \n sequences;
      // pasting it with real newlines works too, since this is then a no-op.
      privateKey: privateKey.replace(/\\n/g, "\n"),
    }),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  });
}

export function adminAuth() {
  return getAuth(app());
}

export function adminStorage() {
  return getStorage(app());
}

/**
 * Verifies an ID token minted by the browser SDK. `checkRevoked` makes a
 * signed-out or disabled Firebase user fail here rather than silently keeping
 * access. Returns null on any failure — callers treat that as "not signed in".
 */
export async function verifyIdToken(idToken) {
  if (!idToken) return null;
  try {
    return await adminAuth().verifyIdToken(idToken, true);
  } catch {
    return null;
  }
}
