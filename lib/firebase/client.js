import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

/**
 * Browser-side Firebase. These values are public by design — Firebase
 * identifies the project with them and enforces access through Auth rules, not
 * secrecy. The service account key is a different matter and lives only in
 * lib/firebase/admin.js.
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Fast refresh re-runs this module; getApps() keeps it to one instance.
function firebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

/**
 * Auth and storage are resolved on first use, never at module scope.
 *
 * `getAuth()` throws on a missing API key, and this module is reachable from
 * the root layout — at module scope that turns one absent environment variable
 * into a failed prerender of every page in the build.
 */
export function firebaseAuth() {
  return getAuth(firebaseApp());
}

export function firebaseStorage() {
  return getStorage(firebaseApp());
}

export function googleProvider() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return provider;
}

/**
 * Analytics is browser-only and unsupported in some environments (SSR, in-app
 * webviews, blocked trackers), so it is loaded lazily and allowed to fail
 * silently rather than taking a page down with it.
 */
export async function initAnalytics() {
  if (typeof window === "undefined") return null;
  if (!firebaseConfig.measurementId || !firebaseConfig.apiKey) return null;

  try {
    const { getAnalytics, isSupported } = await import("firebase/analytics");
    if (!(await isSupported())) return null;
    return getAnalytics(firebaseApp());
  } catch {
    return null;
  }
}

export async function logAnalyticsEvent(name, params = {}) {
  const analytics = await initAnalytics();
  if (!analytics) return;
  const { logEvent } = await import("firebase/analytics");
  logEvent(analytics, name, params);
}
