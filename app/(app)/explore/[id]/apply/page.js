import { ShieldAlert } from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import CollaborationCard from "@/models/CollaborationCard";
import StudentProfile from "@/models/StudentProfile";

import { ApplyForm } from "./apply-form";

export const metadata = { title: "Apply" };

const OBJECT_ID = /^[a-f\d]{24}$/i;

export default async function ApplyPage({ params }) {
  const { id } = await params;
  if (!OBJECT_ID.test(id)) notFound();

  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=/explore/${id}/apply`);

  await connectDB();
  const card = await CollaborationCard.findById(id).lean();
  if (!card || card.moderation?.isHidden) notFound();
  if (card.ownerId.toString() === session.user.id) redirect(`/explore/${id}`);

  if (!session.user.isVerifiedStudent) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <PageHeader title="Apply" />
        <EmptyState
          icon={ShieldAlert}
          title="Verify your student status first"
          description="Applications carry weight here, so they only come from verified students."
          action={
            <ButtonLink href="/settings/verification" className="rounded-xl">
              Start verification
            </ButtonLink>
          }
        />
      </div>
    );
  }

  const existing = await Application.findOne({
    cardId: id,
    applicantId: session.user.id,
  }).lean();

  if (existing) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <PageHeader title="Already applied" description={card.title} />
        <p className="rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
          Your application is <strong>{existing.status.replace("-", " ")}</strong>. You
          can track it under My collaborations.
        </p>
        <ButtonLink href="/collaborations" variant="outline" className="rounded-xl">
          View my applications
        </ButtonLink>
      </div>
    );
  }

  const profile = await StudentProfile.findOne({ userId: session.user.id })
    .select("hoursPerWeek")
    .lean();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <PageHeader title={`Apply: ${card.title}`} description={card.summary} />
      <div className="mt-8">
        <ApplyForm
          cardId={id}
          roles={card.roles.map((role) => role.title)}
          questions={card.applicationQuestions ?? []}
          defaultHours={profile?.hoursPerWeek ?? 5}
        />
      </div>
    </div>
  );
}
