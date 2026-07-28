import { ButtonLink } from "@/components/shared/button-link";
import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "For students",
  description:
    "Find people to build, study, compete and create with — and end up with a record of what you finished.",
};

export default function ForStudentsPage() {
  return (
    <ProsePage
      eyebrow="For students"
      title="The people, not the platform"
      intro="You already have somewhere to chat and somewhere to store files. What you do not have is a reliable way to find the one person whose skills fill the gap in yours."
    >
      <ProseSection title="What you can use it for">
        <ProseList
          items={[
            "A research collaborator who has the methods background you do not.",
            "A hackathon team assembled around actual roles, not whoever replied first.",
            "A portfolio project with a designer, so the thing you ship looks finished.",
            "A daily accountability partner for an exam you refuse to fail alone.",
            "A co-author for a blog, a book, or a paper.",
            "A teammate for a college tournament.",
          ]}
        />
      </ProseSection>

      <ProseSection title="Why it is worth the setup">
        <p>
          Your profile here becomes something a claim on a CV is not: a record of
          projects you actually completed, roles you actually held, and teammates who
          said they would work with you again. That is the part that compounds.
        </p>
      </ProseSection>

      <ProseSection title="What it costs">
        <p>
          Nothing, for everything that matters — matching, applying, messaging your
          team, running the project. See{" "}
          <a href="/pricing" className="underline underline-offset-2">
            pricing
          </a>
          .
        </p>
      </ProseSection>

      <div className="pt-2">
        <ButtonLink href="/register" size="lg" className="rounded-xl">
          Create your profile
        </ButtonLink>
      </div>
    </ProsePage>
  );
}
