import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/shared/button-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { CATEGORIES } from "@/lib/constants";

const STEPS = [
  {
    step: "01",
    title: "Say what you want to accomplish",
    body: "Post a Collaboration Card: the goal, the roles you need, the hours you can give and the deadline you're working towards.",
  },
  {
    step: "02",
    title: "Get matched, and see why",
    body: "Ranked on skill fit, shared interests, overlapping availability and proven reliability — with the reasons written out, not a mystery percentage.",
  },
  {
    step: "03",
    title: "Finish, and have it on record",
    body: "Agree on roles, work through milestones together, and end with evidence of what you actually contributed.",
  },
];

const EXAMPLES = [
  {
    quote: "Researching AI in healthcare, need someone strong in statistics.",
    category: "Research",
    meta: "8 hrs/week · 12 weeks",
  },
  {
    quote: "Preparing for GATE, looking for a daily accountability partner.",
    category: "Exam prep",
    meta: "2 hrs/day · 6 months",
  },
  {
    quote: "Hackathon build — need a React Native dev and a designer.",
    category: "Hackathon",
    meta: "6 hrs/week · 4 weeks",
  },
  {
    quote: "Book idea ready, looking for an editor and an illustrator.",
    category: "Writing",
    meta: "4 hrs/week · flexible",
  },
];

const TRUST = [
  {
    index: "01",
    title: "Verified students only",
    body: "College email or student ID, reviewed by a person. Documents stay private and are deleted after review.",
  },
  {
    index: "02",
    title: "Reliability you can see",
    body: "Milestones hit on time, meetings attended, teammates who would work with you again. Earned by finishing, not by logging in.",
  },
  {
    index: "03",
    title: "Collaboration, not ghostwriting",
    body: "Peer review, methodology help and editing are welcome. Writing someone's assignment for them is not, and costs the account.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-32 h-96 bg-[radial-gradient(55%_100%_at_50%_100%,var(--accent),transparent)]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-[minmax(0,0.92fr)_minmax(400px,1.08fr)] lg:py-28">
          <div>
            <p className="eyebrow">For verified college students · 18+</p>

            <h1 className="display mt-6 text-[3.25rem] text-balance sm:text-6xl md:text-[4.75rem]">
              Find the right people.
              <br />
              <span className="text-primary italic">Finish</span> something real.
            </h1>

            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
              Finding is a collaboration network for students — not another feed. Every
              connection starts with a goal: a paper, a hackathon team, a portfolio
              project, an exam you refuse to fail alone.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/register" size="lg" className="rounded-xl">
                Create your profile
              </ButtonLink>
              <ButtonLink
                href="/explore"
                size="lg"
                variant="outline"
                className="rounded-xl"
              >
                Browse collaborations
              </ButtonLink>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border/70 pt-6">
              {[
                ["Free", "to join and match"],
                ["12", "kinds of collaboration"],
                ["1 day", "typical verification"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-xl font-semibold tabular-nums">{value}</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-muted-foreground">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2.75rem] bg-primary/8 blur-3xl"
            />
            <div className="relative aspect-3/2 overflow-hidden rounded-[1.75rem] border border-border/70 bg-muted shadow-[0_40px_90px_-45px_oklch(0.3_0.08_268/0.5)]">
              <Image
                src="/images/finding-collaboration-hero.png"
                alt="A student team bringing research, design, planning and code together around one shared project"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-6 rounded-2xl border border-border/70 bg-background/95 px-5 py-3.5 shadow-lg backdrop-blur-sm sm:right-6 sm:left-auto">
              <p className="eyebrow">Different strengths</p>
              <p className="mt-1 text-sm font-medium">One finished outcome</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border/70">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-24">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps, one outcome"
            description="No browsing thousands of profiles. You post an ask, and the people who fit it come to you."
          />

          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border md:grid-cols-3">
            {STEPS.map((item) => (
              <li key={item.step} className="bg-card p-7 md:p-8">
                <span className="font-mono text-[11px] font-medium text-primary tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Real asks */}
      <section className="border-t border-border/70 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-24">
          <SectionHeading
            eyebrow="What people ask for"
            title="Real asks, not profiles to scroll"
            description="You apply to a goal with a pitch — and the person who posted it sees exactly why you fit."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {EXAMPLES.map((example) => (
              <figure key={example.quote} className="surface p-7">
                <p className="eyebrow">{example.category}</p>
                <blockquote className="display mt-4 text-[26px] text-balance">
                  {example.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-border/70 pt-4 text-[13px] text-muted-foreground">
                  {example.meta}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-border/70">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-24">
          <SectionHeading
            eyebrow="Where to start"
            title="Start from what you want to do"
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/explore?category=${category.slug}`}
                className="group bg-card px-6 py-5 transition-colors hover:bg-accent"
              >
                <span className="block text-[15px] font-medium transition-colors group-hover:text-accent-foreground">
                  {category.label}
                </span>
                <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">
                  {category.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-t border-border/70 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-24">
          <SectionHeading
            eyebrow="Why it works"
            title="Why teams here actually finish"
          />

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {TRUST.map((item) => (
              <div key={item.title}>
                <span className="font-mono text-[11px] font-medium text-primary tabular-nums">
                  {item.index}
                </span>
                <div className="rule-fade mt-3" />
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-border/70">
        <div className="mx-auto w-full max-w-6xl px-5 py-24 text-center md:py-32">
          <h2 className="display mx-auto max-w-3xl text-4xl text-balance md:text-6xl">
            Your next collaborator is one card away.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
            Set up your profile in about five minutes. Post what you&rsquo;re trying to
            finish. See who fits.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/register" size="lg" className="rounded-xl">
              Get started
            </ButtonLink>
            <ButtonLink
              href="/how-it-works"
              size="lg"
              variant="outline"
              className="rounded-xl"
            >
              See how it works
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
