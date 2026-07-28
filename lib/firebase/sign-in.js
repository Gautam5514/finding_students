"use client";

import { signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";
import { signIn as nextAuthSignIn } from "next-auth/react";

import { firebaseAuth, googleProvider } from "@/lib/firebase/client";

/**
 * Exchanges a signed-in Firebase user for an application session.
 *
 * Firebase's session is short-lived and lives in the browser; ours is the
 * httpOnly cookie Auth.js issues. We sign out of Firebase straight after the
 * swap so there is exactly one source of truth for "am I logged in".
 */
async function exchangeForSession(auth, firebaseUser, { redirect = false } = {}) {
  const idToken = await firebaseUser.getIdToken(true);
  const result = await nextAuthSignIn("firebase", { idToken, redirect });
  await firebaseSignOut(auth);
  return result;
}

export async function signInWithGoogle(options) {
  const auth = firebaseAuth();
  const credential = await signInWithPopup(auth, googleProvider());
  return exchangeForSession(auth, credential.user, options);
}

/** Maps Firebase error codes to something a student can act on. */
export function firebaseErrorMessage(error) {
  switch (error?.code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return null; // The user backed out on purpose; say nothing.
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in popup. Allow popups and try again.";
    case "auth/account-exists-with-different-credential":
      return "That email is already registered with a different sign-in method.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network problem. Check your connection and try again.";
    case "auth/unauthorized-domain":
      return "This domain isn't authorised in Firebase yet.";
    case "auth/invalid-api-key":
    case "auth/configuration-not-found":
      return "Google sign-in isn't configured for this deployment.";
    default:
      return "We couldn't sign you in. Try again.";
  }
}
