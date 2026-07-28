import Link from "next/link";

import { GoogleButton } from "@/components/shared/google-button";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "Forgot your password",
  description: "How to get back into your Finding account.",
};

/**
 * Password reset needs a transactional email provider, which isn't configured
 * yet. Rather than show a form that silently does nothing, this says so and
 * offers the route that does work.
 */
export default function ForgotPasswordPage() {
  return (
    <div>
      <p className="eyebrow">Account recovery</p>
      <h1 className="display mt-3 text-[2.5rem]">Locked out?</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
        Email-based password reset isn&rsquo;t switched on yet. Two things that will
        get you back in today:
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <p className="text-[14px] font-medium">
            If you signed up with Google, just sign in again
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Google handles the password, so there is nothing here to reset.
          </p>
          <div className="mt-3">
            <GoogleButton label="Continue with Google" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        <div>
          <p className="text-[14px] font-medium">Email support</p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
            Write from the address on your account and we&rsquo;ll verify you and reset
            it manually.
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-block text-[14px] font-medium underline underline-offset-4"
          >
            Contact support
          </Link>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
