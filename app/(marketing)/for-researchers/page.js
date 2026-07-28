import { ButtonLink } from "@/components/shared/button-link";
import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "For researchers",
  description:
    "Find collaborators with complementary methods, and keep contribution and authorship clear from the start.",
};

export default function ForResearchersPage() {
  return (
    <ProsePage
      eyebrow="For researchers"
      title="Find the methods you are missing"
      intro="Most student research stalls in the same place: a good question, and nobody on hand who knows the analysis, the field work, or the writing conventions well enough to move it forward."
    >
      <ProseSection title="Post the gap, not the paper">
        <p>
          A Collaboration Card states the question, the stage the work is at, the
          specific expertise you need, the hours involved and the deadline. Someone
          with a statistics or domain background can see immediately whether they can
          help, instead of guessing from a profile.
        </p>
      </ProseSection>

      <ProseSection title="Authorship, agreed before the work">
        <p>
          Every project starts with a collaboration agreement covering roles,
          responsibilities, ownership and credit. Contributions and milestones are
          timestamped as you go, so authorship discussions later rest on a record
          rather than memory.
        </p>
      </ProseSection>

      <ProseSection title="Where the line is">
        <ProseList
          items={[
            "Welcome: methodology guidance, analysis support, peer review, editing, literature help.",
            "Not welcome: writing a thesis for someone, fabricating data, or selling completed work.",
          ]}
        />
        <p>
          The full{" "}
          <a href="/academic-integrity" className="underline underline-offset-2">
            academic integrity policy
          </a>{" "}
          sets this out precisely, and it is enforced.
        </p>
      </ProseSection>

      <ProseSection title="Protecting an unpublished idea">
        <p>
          Cards can be private and invite-only, project workspaces are closed, and file
          permissions are explicit. Post a general version publicly and share specifics
          only with people you have accepted.
        </p>
      </ProseSection>

      <div className="pt-2">
        <ButtonLink href="/register" size="lg" className="rounded-xl">
          Find a collaborator
        </ButtonLink>
      </div>
    </ProsePage>
  );
}
