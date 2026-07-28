import Link from "next/link";

import { Logo } from "@/components/shared/logo";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { href: "/explore", label: "Explore collaborations" },
      { href: "/categories", label: "Categories" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { href: "/for-students", label: "Students" },
      { href: "/for-researchers", label: "Researchers" },
      { href: "/for-colleges", label: "Colleges" },
      { href: "/for-recruiters", label: "Recruiters" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: "/safety", label: "Safety & trust" },
      { href: "/academic-integrity", label: "Academic integrity" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/success-stories", label: "Success stories" },
      { href: "/contact", label: "Contact & support" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/70 bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="max-w-68">
            <Logo />
            <p className="display mt-4 text-[22px] text-balance">
              Find the right people. Finish it together.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="eyebrow">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border/70 pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Finding. Built for students, 18+.</p>
          <p>Verified profiles only. Collaboration, never ghostwriting.</p>
        </div>
      </div>
    </footer>
  );
}
