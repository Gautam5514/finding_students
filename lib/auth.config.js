/**
 * Edge-safe half of the Auth.js config. Middleware imports only this — no
 * Mongoose, no bcrypt — because the edge runtime cannot load them.
 */
export const PUBLIC_ROUTES = [
  "/",
  "/how-it-works",
  "/explore",
  "/categories",
  "/for-students",
  "/for-researchers",
  "/for-colleges",
  "/for-recruiters",
  "/success-stories",
  "/pricing",
  "/about",
  "/safety",
  "/academic-integrity",
  "/privacy",
  "/terms",
  "/contact",
];

export const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password"];

const authConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  // Vercel gives every preview deployment its own hostname, so pinning
  // AUTH_URL would break logins on anything but production. Trusting the
  // forwarded host lets each deployment resolve its own callback URLs.
  trustHost: true,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  // Providers are declared in lib/auth.js: all of them need Node APIs
  // (Firebase Admin, bcrypt, Mongoose) that the edge runtime can't load.
  providers: [],
  callbacks: {
    /**
     * Lives here, not in lib/auth.js, because the proxy builds its session
     * from this config alone. Without it the proxy sees only the default
     * name/email/image claims — `onboardingCompleted` reads as undefined and
     * every signed-in user is redirected to /onboarding forever.
     *
     * It is a pure token -> session mapping, so it stays edge-safe.
     */
    session({ session, token }) {
      if (!token?.uid) return session;

      session.user.id = token.uid;
      session.user.roles = token.roles ?? ["student"];
      session.user.status = token.status ?? "active";
      session.user.verificationStatus = token.verificationStatus ?? "unverified";
      session.user.onboardingCompleted = Boolean(token.onboardingCompleted);
      session.user.isVerifiedStudent = token.verificationStatus === "verified";
      return session;
    },

    authorized({ auth: session, request }) {
      const { pathname } = request.nextUrl;
      const isLoggedIn = Boolean(session?.user);

      if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
        return isLoggedIn ? Response.redirect(new URL("/dashboard", request.url)) : true;
      }

      const isPublic =
        PUBLIC_ROUTES.includes(pathname) || pathname.startsWith("/explore/");
      if (isPublic) return true;

      if (!isLoggedIn) return false;

      // Signed in but onboarding unfinished: everything except onboarding
      // itself and account settings is off limits.
      const needsOnboarding = !session.user.onboardingCompleted;
      const onOnboarding = pathname.startsWith("/onboarding");
      if (needsOnboarding && !onOnboarding && !pathname.startsWith("/settings")) {
        return Response.redirect(new URL("/onboarding", request.url));
      }
      if (!needsOnboarding && onOnboarding) {
        return Response.redirect(new URL("/dashboard", request.url));
      }

      if (pathname.startsWith("/admin")) {
        const roles = session.user.roles ?? [];
        return roles.includes("admin") || roles.includes("moderator");
      }

      return true;
    },
  },
};

export default authConfig;
