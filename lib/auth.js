import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import authConfig from "@/lib/auth.config";
import { connectDB } from "@/lib/mongodb";
import StudentProfile from "@/models/StudentProfile";
import User from "@/models/User";

const BCRYPT_ROUNDS = 12;

export function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    ...authConfig.providers,

    /**
     * Firebase Auth as an identity provider. The browser signs in with the
     * Firebase SDK and hands us the resulting ID token; we verify it with the
     * Admin SDK and mint our own session. Firebase owns the credential, Mongo
     * owns the student record — one session system, not two.
     */
    Credentials({
      id: "firebase",
      name: "Firebase",
      credentials: { idToken: {} },
      async authorize(credentials) {
        // Imported lazily so the service account is only ever loaded on the
        // server path that actually needs it.
        const { verifyIdToken } = await import("@/lib/firebase/admin");
        const decoded = await verifyIdToken(credentials?.idToken);

        if (!decoded?.email) return null;
        // An unverified email would let anyone claim someone else's address.
        if (!decoded.email_verified) return null;

        await connectDB();
        const email = decoded.email.toLowerCase();
        let user = await User.findOne({ email });

        if (user) {
          if (user.status === "banned" || user.status === "deleted") return null;
          if (!user.firebaseUid) {
            user.firebaseUid = decoded.uid;
            await user.save();
          }
        } else {
          user = await User.create({
            name: decoded.name ?? "Student",
            email,
            image: decoded.picture,
            firebaseUid: decoded.uid,
            emailVerifiedAt: new Date(),
          });
          await StudentProfile.create({ userId: user._id });
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),

    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").toLowerCase().trim();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        await connectDB();
        const user = await User.findOne({ email }).select("+passwordHash");

        // Compare against a dummy hash when the account has no password, so
        // response time does not reveal whether the email exists.
        const hash =
          user?.passwordHash ??
          "$2a$12$0000000000000000000000000000000000000000000000000000";
        const ok = await verifyPassword(password, hash);

        if (!user || !user.passwordHash || !ok) return null;
        if (user.status === "banned" || user.status === "deleted") return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,

    async jwt({ token, user, trigger }) {
      if (user?.email) token.email = user.email;

      // Refresh the cached claims on sign-in and whenever the client calls
      // `update()`. Also refresh while onboarding is unfinished: the proxy
      // gates on that flag, so a stale token would bounce the user straight
      // back to /onboarding after they complete it. The extra read stops as
      // soon as the flag flips.
      const isStale = !token.uid || !token.onboardingCompleted;
      if (!user && trigger !== "update" && !isStale) return token;

      try {
        await connectDB();
        // `.lean()` matters here: the JWT is serialised with structuredClone,
        // which throws on Mongoose documents and their array subclasses.
        const dbUser = await User.findOne({ email: token.email?.toLowerCase() })
          .select(
            "_id name image roles status verificationStatus onboardingCompletedAt sessionEpoch",
          )
          .lean();

        // The account is genuinely gone (deleted or banned-and-purged), so the
        // session should die with it.
        if (!dbUser) return null;

        token.uid = dbUser._id.toString();
        token.name = dbUser.name;
        token.picture = dbUser.image ?? null;
        token.roles = [...(dbUser.roles ?? [])];
        token.status = dbUser.status;
        token.verificationStatus = dbUser.verificationStatus;
        token.onboardingCompleted = Boolean(dbUser.onboardingCompletedAt);
        token.sessionEpoch = dbUser.sessionEpoch;
      } catch (error) {
        // A database blip must not log everybody out. Keep the existing claims
        // and try again on the next request.
        console.error("[auth] could not refresh session claims", error);
        if (!token.uid) return null;
      }

      return token;
    },
  },
  events: {
    async signIn({ user }) {
      if (!user?.email) return;
      await connectDB();
      await User.updateOne(
        { email: user.email.toLowerCase() },
        { $set: { lastActiveAt: new Date() } },
      );
    },
  },
});

/** Session for route handlers and server components, or null. */
export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

/** Throws a typed error the API helper turns into a 401/403. */
export async function requireUser({ verified = false, roles = [] } = {}) {
  const user = await getCurrentUser();
  if (!user) {
    const error = new Error("Sign in to continue");
    error.status = 401;
    throw error;
  }
  if (user.status !== "active") {
    const error = new Error("Your account is not active");
    error.status = 403;
    throw error;
  }
  if (verified && user.verificationStatus !== "verified") {
    const error = new Error("Verify your student status to continue");
    error.status = 403;
    throw error;
  }
  if (roles.length && !roles.some((role) => user.roles?.includes(role))) {
    const error = new Error("You do not have access to this");
    error.status = 403;
    throw error;
  }
  return user;
}
