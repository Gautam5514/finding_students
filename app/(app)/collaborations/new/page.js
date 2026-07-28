import { ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";

import { CardForm } from "./card-form";

export const metadata = { title: "Post a Collaboration Card" };

export default async function NewCardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // The API enforces this too; showing it here saves a wasted form fill.
  if (!session.user.isVerifiedStudent) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <PageHeader title="Post a Collaboration Card" />
        <EmptyState
          icon={ShieldAlert}
          title="Verify your student status first"
          description="Anyone can browse, but only verified students can recruit. It's the one rule that keeps teams here real."
          action={
            <ButtonLink href="/settings/verification" className="rounded-xl">
              Start verification
            </ButtonLink>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <PageHeader
        title="Post a Collaboration Card"
        description="Be specific about the goal, the roles and the hours. Vague cards get vague applicants."
      />
      <div className="mt-8">
        <CardForm />
      </div>
    </div>
  );
}
