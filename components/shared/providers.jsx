"use client";

import { SessionProvider } from "next-auth/react";
import { Suspense } from "react";

import { Analytics } from "@/components/shared/analytics";

export function Providers({ children }) {
  return (
    <SessionProvider>
      {/* useSearchParams needs a Suspense boundary to keep pages static. */}
      <Suspense fallback={null}>
        <Analytics />
      </Suspense>
      {children}
    </SessionProvider>
  );
}
