import { ButtonLink } from "@/components/shared/button-link";
import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "For recruiters",
  description:
    "See what a student actually built, what they contributed, and whether their teammates would work with them again.",
};

export default function ForRecruitersPage() {
  return (
    <ProsePage
      eyebrow="For recruiters"
      title="Evidence instead of adjectives"
      intro="A student CV lists what someone claims to know. It rarely tells you what they finished, what part of it was theirs, or whether anyone enjoyed working with them."
    >
      <ProseSection title="What a Finding profile shows">
        <ProseList
          items={[
            "Projects completed, with the role the student held.",
            "Contribution records and approved milestones, timestamped as the work happened.",
            "Teammate reviews on communication, reliability, quality and teamwork.",
            "Whether collaborators chose to work with them a second time.",
            "Verified institution, course and graduation year.",
          ]}
        />
      </ProseSection>

      <ProseSection title="What you will never see">
        <p>
          Private projects, private messages, verification documents, or students who
          have not switched on recruiter discovery. Consent is the default, and it is
          off until the student turns it on.
        </p>
      </ProseSection>

      <ProseSection title="Honest status">
        <p>
          The recruiter portal is not built yet, and it would be premature if it were:
          the data that makes it valuable only exists once a cohort of students has
          finished real projects here. If you want early access as that fills in, tell
          us what you would want to filter on.
        </p>
      </ProseSection>

      <div className="pt-2">
        <ButtonLink href="/contact" size="lg" className="rounded-xl">
          Register your interest
        </ButtonLink>
      </div>
    </ProsePage>
  );
}
