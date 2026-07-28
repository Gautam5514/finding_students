import { BadgeCheck, Briefcase, Code2, Globe, ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { Meter } from "@/components/shared/meter";
import { PageHeader } from "@/components/shared/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import { connectDB } from "@/lib/mongodb";
import StudentProfile from "@/models/StudentProfile";

export const metadata = { title: "Your profile" };

const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category.label]),
);

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-border/70 bg-card p-6">
      <h2 className="eyebrow">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const profile = await StudentProfile.findOne({ userId: session.user.id }).lean();

  const links = profile?.links ?? {};
  const externalLinks = [
    { href: links.github, label: "GitHub", icon: Code2 },
    { href: links.linkedin, label: "LinkedIn", icon: Briefcase },
    { href: links.portfolio, label: "Portfolio", icon: Globe },
  ].filter((link) => Boolean(link.href));

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeader
        eyebrow="You"
        title="Your profile"
        description="This is what collaborators see when you apply or get recommended."
        action={
          <ButtonLink href="/settings/profile" variant="outline" className="rounded-xl">
            Edit profile
          </ButtonLink>
        }
      />

      <div className="rounded-2xl border border-border/70 bg-card p-6">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar className="size-16">
            {session.user.image ? <AvatarImage src={session.user.image} alt="" /> : null}
            <AvatarFallback>{session.user.name?.[0] ?? "S"}</AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="display text-[28px]">{session.user.name}</h2>
              {session.user.isVerifiedStudent ? (
                <Badge className="gap-1 bg-success text-success-foreground">
                  <BadgeCheck className="size-3.5" />
                  Verified student
                </Badge>
              ) : (
                <Badge variant="secondary" className="gap-1">
                  <ShieldAlert className="size-3.5" />
                  Unverified
                </Badge>
              )}
            </div>

            {profile?.headline ? (
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                {profile.headline}
              </p>
            ) : null}

            {profile?.college ? (
              <p className="mt-2 text-sm">
                {profile.course} · {profile.college}
                {profile.graduationYear ? ` · Class of ${profile.graduationYear}` : ""}
              </p>
            ) : null}

            {profile?.city || profile?.country ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {[profile.city, profile.country].filter(Boolean).join(", ")}
                {profile.languages?.length ? ` · ${profile.languages.join(", ")}` : ""}
              </p>
            ) : null}
          </div>
        </div>

        {externalLinks.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {externalLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-lg border border-border/70 px-3 py-1.5 text-[13px] transition-colors hover:bg-muted"
                >
                  <Icon className="size-3.5" />
                  {link.label}
                </a>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Section title="Profile strength">
          <p className="text-3xl font-semibold tabular-nums">
            {profile?.profileCompleteness ?? 0}%
          </p>
          <Meter
            value={profile?.profileCompleteness ?? 0}
            className="mt-4"
            label="Profile strength"
          />
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
            Portfolio work and verified links are what move this number.
          </p>
        </Section>

        <Section title="Reliability">
          <p className="text-3xl font-semibold tabular-nums">
            {profile?.reliabilityScore ?? 60}
          </p>
          <Meter
            value={profile?.reliabilityScore ?? 60}
            tone="success"
            className="mt-4"
            label="Reliability score"
          />
          <dl className="mt-4 space-y-1.5 text-[14px] text-muted-foreground">
            <div className="flex justify-between">
              <dt>Projects completed</dt>
              <dd className="tabular-nums">{profile?.stats?.projectsCompleted ?? 0}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Milestones on time</dt>
              <dd className="tabular-nums">{profile?.stats?.milestonesOnTime ?? 0}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Reviews received</dt>
              <dd className="tabular-nums">{profile?.stats?.reviewsReceived ?? 0}</dd>
            </div>
          </dl>
        </Section>
      </div>

      <Section title="Skills">
        {profile?.skills?.length ? (
          <ul className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill.name}
                className="rounded-full border border-border/70 px-3 py-1.5 text-[13px]"
              >
                {skill.name}
                <span className="ml-1.5 text-muted-foreground capitalize">
                  {skill.level}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No skills added yet.</p>
        )}
      </Section>

      <div className="grid gap-6 sm:grid-cols-2">
        <Section title="Interests">
          {profile?.interests?.length ? (
            <ul className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full bg-muted px-3 py-1.5 text-[13px]"
                >
                  {interest}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Nothing listed yet.</p>
          )}
        </Section>

        <Section title="Looking for">
          {profile?.goals?.length ? (
            <ul className="flex flex-wrap gap-2">
              {profile.goals.map((goal) => (
                <li
                  key={goal}
                  className="rounded-full bg-accent px-3 py-1.5 text-[13px] text-accent-foreground"
                >
                  {CATEGORY_LABELS[goal] ?? goal}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Nothing listed yet.</p>
          )}
          <p className="mt-4 text-sm text-muted-foreground">
            {profile?.hoursPerWeek ?? 0} hrs/week · {profile?.preferredMode ?? "online"}
          </p>
        </Section>
      </div>
    </div>
  );
}
