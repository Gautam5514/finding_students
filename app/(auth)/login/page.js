import Link from "next/link";
import { Suspense } from "react";

import { GoogleButton } from "@/components/shared/google-button";
import { Separator } from "@/components/ui/separator";

import { LoginForm } from "./login-form";

export const metadata = {
  title: "Log in",
  description: "Sign in to your Finding account.",
};

export default function LoginPage() {
  return (
    <div>
      <p className="eyebrow">Log in</p>
      <h1 className="display mt-3 text-[2.5rem]">Welcome back</h1>
      <p className="mt-3 text-[15px] text-muted-foreground">
        Pick up where your team left off.
      </p>

      <div className="mt-8 space-y-5">
        <GoogleButton />

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>

      <div className="mt-6 space-y-2 text-center text-sm">
        <p>
          <Link href="/forgot-password" className="text-muted-foreground hover:text-foreground">
            Forgot your password?
          </Link>
        </p>
        <p className="text-muted-foreground">
          New here?{" "}
          <Link href="/register" className="font-medium text-foreground hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
