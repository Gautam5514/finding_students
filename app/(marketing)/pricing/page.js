import { Check } from "lucide-react";

import { ButtonLink } from "@/components/shared/button-link";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata = {
  title: "Pricing",
  description:
    "Matching, messaging and project workspaces are free for students. Paid plans are for institutions and recruiters.",
};

const PLANS = [
  {
    name: "Student",
    price: "Free",
    note: "Always, for the parts that matter",
    features: [
      "Verified student profile",
      "Explore and search all open collaborations",
      "Skill-based matching with reasons",
      "Apply to cards and invite people",
      "Project workspace, tasks and milestones",
      "Team chat",
      "Reliability score and reviews",
    ],
    cta: { label: "Create your profile", href: "/register" },
    highlight: true,
  },
  {
    name: "Student Pro",
    price: "Later",
    note: "Not yet available",
    features: [
      "AI-assisted profile and card writing",
      "Advanced matching and profile insights",
      "Higher application and active-card limits",
      "Extended portfolio",
      "Private team tooling",
    ],
    cta: { label: "See how it works", href: "/how-it-works", variant: "outline" },
  },
  {
    name: "Institutions",
    price: "Talk to us",
    note: "Colleges and recruiters",
    features: [
      "Verified private community for your students",
      "Run hackathons and internal challenges",
      "Participation and completion reporting",
      "Recruiter access to completed project work",
      "Sponsored challenges",
    ],
    cta: { label: "Get in touch", href: "/contact", variant: "outline" },
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-3xl">
        <p className="eyebrow">Pricing</p>
        <h1 className="display mt-5 text-5xl text-balance md:text-6xl">
          Free for students. Genuinely.
        </h1>
        <p className="mt-7 text-[17px] leading-relaxed text-muted-foreground">
          We will never charge a student to message a teammate they have already been
          matched with. The money, when it comes, comes from institutions and
          recruiters who want access to what students here have actually built.
        </p>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={
              plan.highlight
                ? "rounded-2xl border-2 border-primary bg-card p-8"
                : "surface p-8"
            }
          >
            <p className="eyebrow">{plan.name}</p>
            <p className="display mt-4 text-[2.5rem]">{plan.price}</p>
            <p className="mt-1 text-[13px] text-muted-foreground">{plan.note}</p>

            <ul className="mt-7 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[14px] leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>

            <ButtonLink
              href={plan.cta.href}
              variant={plan.cta.variant}
              className="mt-8 w-full justify-center rounded-xl"
            >
              {plan.cta.label}
            </ButtonLink>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="Questions"
          title="What free actually covers"
          description="Posting, matching, applying, forming a team, running the project and building your reliability record. If a feature is needed to finish a project with someone, it stays free."
        />
      </div>
    </div>
  );
}
