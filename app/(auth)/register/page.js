import Link from "next/link";

import { GoogleButton } from "@/components/shared/google-button";
import { Separator } from "@/components/ui/separator";

import { RegisterForm } from "./register-form";

export const metadata = {
  title: "Create an account",
  description: "Join Finding and start collaborating with verified students.",
};

export default function RegisterPage() {
  return (
    <div>
      <p className="eyebrow">Create account</p>
      <h1 className="display mt-3 text-[2.5rem]">Start collaborating</h1>
      <p className="mt-3 text-[15px] text-muted-foreground">
        Free to join. Verification usually takes about a day.
      </p>

      <div className="mt-8 space-y-5">
        <GoogleButton label="Sign up with Google" callbackUrl="/onboarding" />

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
