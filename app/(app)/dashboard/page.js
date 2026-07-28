import { ArrowUpRight, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { Meter } from "@/components/shared/meter";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import CollaborationCard from "@/models/CollaborationCard";
import StudentProfile from "@/models/StudentProfile";

export const metadata = { title: "Home" };

function Stat({ label, value, hint }) {
  return (
    <div className="bg-card px-6 py-5">
      <p className="eyebrow">{label}</p>
      <p className="mt-2.5 text-3xl font-semibold tabular-nums">{value}</p>
      {hint ? <p className="mt-1 text-[13px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const [profile, cardCount, applicationCount] = await Promise.all([
    StudentProfile.findOne({ userId: session.user.id }).lean(),
    CollaborationCard.countDocuments({ ownerId: session.user.id }),
    Application.countDocuments({ applicantId: session.user.id }),
  ]);

  const firstName = session.user.name?.split(" ")[0] ?? "there";
  const isVerified = session.user.isVerifiedStudent;
  const completeness = profile?.profileCompleteness ?? 0;
  const reliability = profile?.reliabilityScore ?? 60;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <PageHeader
        eyebrow="Your desk"
        title={`Hi ${firstName}`}
        description="Where your collaborations stand today."
        action={
          <ButtonLink href="/collaborations/new" className="rounded-xl">
            Post a card
          </ButtonLink>
        }
      />

      {!isVerified ? (
        <section className="overflow-hidden rounded-2xl border border-warning/40 bg-warning/8">
          <div className="flex flex-wrap items-center gap-6 p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-warning/20 text-warning-foreground">
              <ShieldAlert className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="eyebrow">Verification {session.user.verificationStatus}</p>
              <h2 className="mt-1.5 text-[17px] font-semibold tracking-tight">
                Get verified to post and apply
              </h2>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                Confirm your college email or upload your student ID. Only moderators
                ever see it, and it&rsquo;s deleted after review.
              </p>
            </div>
            <ButtonLink
              href="/settings/verification"
              variant="outline"
              className="rounded-xl"
            >
              Start verification
            </ButtonLink>
          </div>
        </section>
      ) : null}

      <section className="grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-3">
        <Stat label="Cards posted" value={cardCount} hint="Live and draft" />
        <Stat label="Applications sent" value={applicationCount} hint="All time" />
        <Stat
          label="Milestones"
          value={profile?.stats?.milestonesCompleted ?? 0}
          hint="Completed with a team"
        />
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <section className="surface p-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="eyebrow">Profile strength</p>
            <span className="text-2xl font-semibold tabular-nums">{completeness}%</span>
          </div>
          <Meter value={completeness} className="mt-4" label="Profile strength" />
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
            Complete profiles get roughly twice the responses. Portfolio work and
            verified links move this the most.
          </p>
          <Link
            href="/settings/profile"
            className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium transition-colors hover:text-primary"
          >
            Improve your profile
            <ArrowUpRight className="size-3.5" />
          </Link>
        </section>

        <section className="surface p-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="eyebrow">Reliability</p>
            <span className="text-2xl font-semibold tabular-nums">{reliability}</span>
          </div>
          <Meter
            value={reliability}
            tone="success"
            className="mt-4"
            label="Reliability score"
          />
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
            Earned by finishing milestones, showing up, and being someone people would
            work with again — never by time spent in the app.
          </p>
        </section>
      </div>

      <section className="surface p-6">
        <p className="eyebrow">Recommended for you</p>
        <h2 className="mt-2 text-[17px] font-semibold tracking-tight">
          Matches appear as students post
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
          We rank on skill fit, availability overlap and reliability — and always show
          the reasons behind the score.
        </p>
        <ButtonLink
          href="/explore"
          variant="outline"
          size="sm"
          className="mt-5 rounded-lg"
        >
          Browse collaborations
        </ButtonLink>
      </section>
    </div>
  );
}
