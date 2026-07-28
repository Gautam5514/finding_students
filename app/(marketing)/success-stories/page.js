import { ButtonLink } from "@/components/shared/button-link";
import { ProsePage, ProseSection } from "@/components/shared/prose-page";

export const metadata = {
  title: "Success stories",
  description: "Finished projects from teams that met on Finding.",
};

export default function SuccessStoriesPage() {
  return (
    <ProsePage
      eyebrow="Success stories"
      title="Nothing to show yet"
      intro="This page will fill with real teams and real finished work. Right now it would be dishonest to put anything on it."
    >
      <ProseSection title="Why it is empty">
        <p>
          Finding is new. A page of invented testimonials is the easiest thing in the
          world to write and the fastest way to lose the trust the whole platform runs
          on. When teams here complete projects, we will ask them if we can tell you
          about it, and their names will be on it.
        </p>
      </ProseSection>

      <ProseSection title="What will go here">
        <p>
          The project, who was on the team, what each person contributed, how long it
          took, and what it turned into. Pulled from the actual milestone record, not
          from a marketing brief.
        </p>
      </ProseSection>

      <ProseSection title="Be one of the first">
        <p>
          Early teams shape what this becomes. If you finish something here, we would
          like to write about it.
        </p>
      </ProseSection>

      <div className="pt-2">
        <ButtonLink href="/explore" size="lg" className="rounded-xl">
          Browse open collaborations
        </ButtonLink>
      </div>
    </ProsePage>
  );
}
