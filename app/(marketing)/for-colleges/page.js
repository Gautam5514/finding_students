import { ButtonLink } from "@/components/shared/button-link";
import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "For colleges",
  description:
    "Give your students a way to find each other across departments, and see what actually gets finished.",
};

export default function ForCollegesPage() {
  return (
    <ProsePage
      eyebrow="For colleges"
      title="Your students already want to build together"
      intro="The interdisciplinary team that would have made a project work usually exists on campus. It just never meets, because nothing connects a final-year statistics student to a designer two buildings away."
    >
      <ProseSection title="What a college community gives you">
        <ProseList
          items={[
            "A verified, private space for your students only.",
            "Cross-department team formation based on skills rather than friendship groups.",
            "Hackathons and internal challenges run on the platform.",
            "Faculty or alumni mentors attached to teams.",
            "Participation and completion reporting, exportable.",
            "A showcase of finished student work you can point at.",
          ]}
        />
      </ProseSection>

      <ProseSection title="What it does not do">
        <p>
          It is not an LMS, and it does not assess anyone. It does not replace your
          existing tooling — teams keep using Drive, GitHub and whatever else they
          already have. Finding handles the part none of those do: who should be
          working with whom, and whether the work got finished.
        </p>
      </ProseSection>

      <ProseSection title="Honest status">
        <p>
          The college dashboard is in development. What works today is verification,
          matching, applications, project workspaces and the reliability record — which
          is enough to run a cohort or a single hackathon with us and see whether it
          holds up. We are looking for one or two institutions to do exactly that.
        </p>
      </ProseSection>

      <div className="pt-2">
        <ButtonLink href="/contact" size="lg" className="rounded-xl">
          Talk to us about a pilot
        </ButtonLink>
      </div>
    </ProsePage>
  );
}
