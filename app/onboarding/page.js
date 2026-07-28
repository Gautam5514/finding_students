import { redirect } from "next/navigation";

import { Logo } from "@/components/shared/logo";
import { auth } from "@/lib/auth";

import { OnboardingWizard } from "./onboarding-wizard";

export const metadata = {
  title: "Set up your profile",
};

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.onboardingCompleted) redirect("/dashboard");

  return (
    <div className="flex min-h-full flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center px-5">
        <Logo />
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 px-5 py-10">
        <OnboardingWizard defaultName={session.user.name} />
      </main>
    </div>
  );
}
