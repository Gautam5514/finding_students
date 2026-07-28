import { ProsePage, ProseSection } from "@/components/shared/prose-page";

export const metadata = {
  title: "Contact and support",
  description: "How to reach us about support, safety, privacy or partnerships.",
};

// One real inbox, routed by subject line. Set NEXT_PUBLIC_SUPPORT_EMAIL before
// launch — a contact page pointing at an address nobody reads is worse than no
// contact page.
const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "connect@triplehash.in";

const CHANNELS = [
  {
    title: "Support",
    body: "Something broken, an account problem, or a question about how a feature works.",
    subject: "Support",
  },
  {
    title: "Safety and moderation",
    body: "Harassment, a scam, impersonation, or an academic integrity concern. These are read first.",
    subject: "Safety report",
  },
  {
    title: "Privacy",
    body: "A request for a copy of your data, or to have your account deleted.",
    subject: "Privacy request",
  },
  {
    title: "Colleges and recruiters",
    body: "Running a cohort, a hackathon, or access to student project work.",
    subject: "Partnership enquiry",
  },
];

export default function ContactPage() {
  return (
    <ProsePage
      eyebrow="Contact"
      title="Get in touch"
      intro="There is no ticket queue to disappear into. Email us with the right subject line and a person reads it."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-2">
        {CHANNELS.map((channel) => (
          <div key={channel.title} className="bg-card px-6 py-6">
            <p className="eyebrow">{channel.title}</p>
            <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">
              {channel.body}
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(channel.subject)}`}
              className="mt-3 inline-block text-[14px] font-medium underline underline-offset-4"
            >
              Email about {channel.title.toLowerCase()}
            </a>
          </div>
        ))}
      </div>

      <ProseSection title="If you are in danger">
        <p>
          If you or someone else is at immediate risk, contact your local emergency
          services first. Report to us afterwards so we can act on the account.
        </p>
      </ProseSection>
    </ProsePage>
  );
}
