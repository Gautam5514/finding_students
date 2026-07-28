import { CalendarDays, Clock, Languages, MapPin, Target, Users } from "lucide-react";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { Meter } from "@/components/shared/meter";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import { scoreMatch } from "@/lib/matching";
import { connectDB } from "@/lib/mongodb";
import CollaborationCard from "@/models/CollaborationCard";
import StudentProfile from "@/models/StudentProfile";

const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category.label]),
);

const OBJECT_ID = /^[a-f\d]{24}$/i;

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!OBJECT_ID.test(id)) return { title: "Collaboration" };

  await connectDB();
  const card = await CollaborationCard.findById(id).select("title summary").lean();
  return card
    ? { title: card.title, description: card.summary }
    : { title: "Collaboration" };
}

function formatDate(value) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function CardDetailPage({ params }) {
  const { id } = await params;
  if (!OBJECT_ID.test(id)) notFound();

  await connectDB();
  const card = await CollaborationCard.findById(id).lean();
  if (!card || card.moderation?.isHidden) notFound();

  const session = await auth();
  const isOwner = session?.user?.id === card.ownerId.toString();

  // Private cards are for invited people only.
  if (card.isPrivate && !isOwner) notFound();

  let match = null;
  if (session?.user && !isOwner) {
    const profile = await StudentProfile.findOne({ userId: session.user.id }).lean();
    if (profile) match = scoreMatch(profile, card);
  }

  const facts = [
    { icon: Clock, label: `${card.hoursPerWeek} hrs/week` },
    { icon: Users, label: `Team of ${card.teamSize}` },
    {
      icon: MapPin,
      label: card.location ? `${card.mode} · ${card.location}` : card.mode,
    },
    { icon: Languages, label: card.language },
    card.deadline ? { icon: CalendarDays, label: `Due ${formatDate(card.deadline)}` } : null,
  ].filter(Boolean);

  return (
    <article className="mx-auto w-full max-w-3xl space-y-8">
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="rounded-full font-normal">
            {CATEGORY_LABELS[card.category] ?? card.category}
          </Badge>
          <Badge variant="secondary" className="rounded-full font-normal capitalize">
            {card.experienceLevel}
          </Badge>
          <Badge variant="secondary" className="rounded-full font-normal capitalize">
            {card.compensation.replace("-", " ")}
          </Badge>
        </div>

        <h1 className="display mt-5 text-[2.75rem] text-balance md:text-5xl">
          {card.title}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
          {card.summary}
        </p>
      </header>

      <dl className="flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-border/70 bg-card px-6 py-5 text-sm">
        {facts.map((fact) => {
          const Icon = fact.icon;
          return (
            <div key={fact.label} className="flex items-center gap-2 capitalize">
              <Icon className="size-4 text-muted-foreground" />
              {fact.label}
            </div>
          );
        })}
      </dl>

      {match ? (
        <section className="rounded-2xl border border-primary/25 bg-accent/40 p-6">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Your fit</p>
              <p className="mt-1.5 text-3xl font-semibold tabular-nums">
                {match.score}%
              </p>
            </div>
            <Meter
              value={match.score}
              className="max-w-56 flex-1"
              label={`${match.score} percent match`}
            />
          </div>
          {match.reasons.length ? (
            <ul className="mt-5 space-y-1.5 border-t border-primary/15 pt-4 text-[14px] text-muted-foreground">
              {match.reasons.map((reason) => (
                <li key={reason} className="flex gap-2">
                  <span aria-hidden className="text-primary">
                    ·
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section>
        <h2 className="eyebrow flex items-center gap-2">
          <Target className="size-4" />
          What finishing looks like
        </h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">{card.outcome}</p>
      </section>

      <section>
        <h2 className="eyebrow">Details</h2>
        <p className="mt-2 whitespace-pre-wrap leading-relaxed text-muted-foreground">
          {card.description}
        </p>
      </section>

      <section>
        <h2 className="eyebrow">Roles open</h2>
        <ul className="mt-3 space-y-3">
          {card.roles.map((role) => (
            <li
              key={role.title}
              className="rounded-xl border border-border/70 bg-card px-5 py-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">{role.title}</p>
                <p className="text-[13px] text-muted-foreground">
                  {Math.max(0, role.count - (role.filled ?? 0))} of {role.count} open
                </p>
              </div>
              {role.requiredSkills?.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {role.requiredSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-muted px-2.5 py-1 text-[13px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {card.ipPreference ? (
        <section>
          <h2 className="eyebrow">Ownership and credit</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {card.ipPreference}
          </p>
        </section>
      ) : null}

      <footer className="border-t border-border/70 pt-6">
        {isOwner ? (
          <p className="text-sm text-muted-foreground">
            This is your card. Applications will appear under My collaborations.
          </p>
        ) : session?.user ? (
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={`/explore/${id}/apply`} size="lg" className="rounded-xl">
              Apply to join
            </ButtonLink>
            <p className="text-[13px] text-muted-foreground">
              You&rsquo;ll write a short pitch and pick a role.
            </p>
          </div>
        ) : (
          <ButtonLink href="/register" size="lg" className="rounded-xl">
            Join to apply
          </ButtonLink>
        )}
      </footer>
    </article>
  );
}
