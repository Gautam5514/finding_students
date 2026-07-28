import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "Privacy policy",
  description: "What Finding collects, why, who can see it, and how to get it deleted.",
};

export default function PrivacyPage() {
  return (
    <ProsePage
      eyebrow="Policy"
      title="Privacy"
      intro="This describes what Finding actually collects and does with it, in plain terms. It is written to match how the product is built, not to cover us with vagueness."
      updated="July 2026"
    >
      <div className="rounded-xl border border-warning/40 bg-warning/8 px-5 py-4 text-[14px] leading-relaxed">
        This policy has not yet been reviewed by a lawyer. Before taking real user
        data — particularly under India&rsquo;s DPDP Act or the GDPR — have it reviewed
        and update this page.
      </div>

      <ProseSection title="What we collect">
        <ProseList
          items={[
            "Account details: your name, email address, and a password hash (never the password itself). If you sign in with Google, we receive your name, email and profile photo from Google.",
            "Profile details you enter: college, course, graduation year, city, languages, skills, interests, availability, goals, and any links you add.",
            "Verification material: a college email address and/or a student ID document you upload.",
            "Activity: Collaboration Cards you post, applications you send and receive, project membership, tasks, milestones, meeting attendance, messages, and reviews.",
            "Reports you file or that are filed about you, and any moderation decisions.",
            "Basic analytics about page views, through Firebase Analytics.",
          ]}
        />
      </ProseSection>

      <ProseSection title="Who can see what">
        <ProseList
          items={[
            "Your profile is visible according to your privacy settings — public, verified students only, or private.",
            "Your phone number and personal email are never displayed to other users.",
            "Verification documents are visible only to moderators, through short-lived signed links, and are scheduled for deletion after review.",
            "Private Collaboration Cards and project workspaces are visible only to invited members.",
            "Recruiters can find you only if you switch on recruiter discovery.",
          ]}
        />
      </ProseSection>

      <ProseSection title="Processors we use">
        <ProseList
          items={[
            "MongoDB Atlas — application database.",
            "Google Firebase — authentication and analytics.",
            "Cloudinary — image and document storage.",
            "Vercel — hosting and request logs.",
          ]}
        />
        <p>
          We do not sell your data, and we do not share it with advertisers.
        </p>
      </ProseSection>

      <ProseSection title="How long we keep it">
        <p>
          Account and activity data is kept while your account exists. Verification
          documents carry a deletion date set at upload. Moderation audit logs are kept
          after account deletion, because a record that can be erased by the person it
          concerns is not a record.
        </p>
      </ProseSection>

      <ProseSection title="Your choices">
        <ProseList
          items={[
            "Edit or remove most profile information at any time from Settings.",
            "Control visibility, messaging and recruiter discovery from your privacy settings.",
            "Request a copy of your data, or deletion of your account, by contacting support.",
          ]}
        />
        <p>
          Deleting your account removes your profile and personal details. Contributions
          to shared projects may remain visible to that project&rsquo;s members, since
          other people&rsquo;s records of their own work depend on them.
        </p>
      </ProseSection>

      <ProseSection title="Contact">
        <p>
          Questions about privacy, or a request about your data, go through the{" "}
          <a href="/contact" className="underline underline-offset-2">
            contact page
          </a>
          .
        </p>
      </ProseSection>
    </ProsePage>
  );
}
