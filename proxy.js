import NextAuth from "next-auth";

import authConfig from "@/lib/auth.config";

// Next 16 renamed the middleware convention to `proxy`. Auth.js returns a
// request handler that applies the `authorized` callback in auth.config.js.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  // Pages only. API routes authorise themselves with requireUser() so they can
  // answer 401/403 instead of being redirected to the login page.
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
