import Image from "next/image";

import { ButtonLink } from "@/components/shared/button-link";

export const metadata = {
  title: "How it works",
  description:
    "Post what you want to accomplish, get matched on skills and availability, and finish it together in a shared workspace.",
};

const SECTIONS = [
  {
    heading: "Get verified",
    body: "Sign up with your college email or upload your student ID. A moderator reviews it, usually within a day. Verification is what keeps this a room full of real students — and your documents are never shown to other users.",
  },
  {
    heading: "Build a profile people can judge",
    body: "Skills with levels, interests, availability per week, and links to your GitHub, portfolio or publications. As you complete projects here, your profile fills with work you actually did rather than claims you made.",
  },
  {
    heading: "Post a Collaboration Card",
    body: "State the goal, the roles you need, the experience level, the weekly hours and the deadline. A good card reads like an ask, not an advertisement: “Building an AI expense tracker for a hackathon. Need one designer and one React Native dev. Four weeks, six hours a week.”",
  },
  {
    heading: "See why you match",
    body: "Every match shows its reasoning: how many required skills you have, whether your weekly availability overlaps, shared interests, and the other person's track record of finishing. No black-box score.",
  },
  {
    heading: "Apply or invite",
    body: "Applicants pick a role, write a short pitch and answer the owner's questions. Owners shortlist, ask a follow-up, or schedule a quick intro call before accepting anyone.",
  },
  {
    heading: "Agree before you start",
    body: "Before work begins, the team agrees on roles, responsibilities, weekly commitment, deadlines, ownership of the work and how credit is shared. Everyone accepts it. It takes two minutes and prevents most of the arguments.",
  },
  {
    heading: "Work in a shared workspace",
    body: "Group chat, a task board, milestones with due dates, meeting notes and links to your existing tools. We don't replace Google Docs or GitHub — we point at them and keep the plan in one place.",
  },
  {
    heading: "Finish, and prove it",
    body: "Approved milestones and completed projects build your reliability score. Teammates review each other — both sides submit before either is revealed — and the result becomes a record of how you work, not just what you know.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-3xl">
        <p className="eyebrow">How it works</p>
        <h1 className="display mt-5 text-5xl text-balance md:text-7xl">
          From an ask to something finished.
        </h1>
        <p className="mt-7 text-[17px] leading-relaxed text-muted-foreground">
          Every connection starts with something you&rsquo;re trying to accomplish, and
          ends with evidence you accomplished it.
        </p>
      </div>

      <figure className="mt-14">
        <div className="relative aspect-16/9 overflow-hidden rounded-[1.75rem] border border-border/70 bg-muted shadow-[0_36px_80px_-50px_oklch(0.3_0.08_268/0.55)]">
          <Image
            src="/images/finding-how-it-works.png"
            alt="Students progressing from verification and planning through matching, building, and completing a shared project"
            fill
            priority
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-4 text-center text-[13px] text-muted-foreground">
          From a verified profile to work you can point to.
        </figcaption>
      </figure>

      <ol className="mx-auto mt-20 max-w-3xl">
        {SECTIONS.map((section, index) => (
          <li
            key={section.heading}
            className="grid gap-x-8 gap-y-3 border-t border-border/70 py-8 sm:grid-cols-[3rem_1fr]"
          >
            <span className="pt-1 font-mono text-[11px] font-medium text-primary tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-warning/40 bg-warning/8 p-8">
        <p className="eyebrow">Academic integrity</p>
        <h2 className="display mt-3 text-[26px]">One thing we won&rsquo;t help with</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Finding supports collaboration, peer review, editing, methodology guidance and
          mentorship. It is not a place to have your assignment written, to buy a
          dissertation, or to fabricate data. Accounts doing that are removed.
        </p>
        <ButtonLink
          href="/academic-integrity"
          variant="outline"
          className="mt-6 rounded-xl"
        >
          Read the integrity policy
        </ButtonLink>
      </div>
    </div>
  );
}
