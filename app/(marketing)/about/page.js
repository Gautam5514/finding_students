import { ProsePage, ProseSection } from "@/components/shared/prose-page";

export const metadata = {
  title: "About us",
  description: "Why Finding exists and what it refuses to become.",
};

export default function AboutPage() {
  return (
    <ProsePage
      eyebrow="About"
      title="Why this exists"
      intro="Most students who want to build something never do, and it is rarely because the idea was bad. It is because they could not find the two other people who would have made it possible."
    >
      <ProseSection title="The gap">
        <p>
          A student with a research question and no statistics background. A designer
          who wants a real product in their portfolio. Someone preparing for an exam
          who knows they will not keep to it alone. All of them are one introduction
          away from something better, and none of the places they already spend time —
          group chats, forums, professional networks — are built to make that
          introduction on the basis of what someone can actually do.
        </p>
      </ProseSection>

      <ProseSection title="What we built instead">
        <p>
          Finding starts from an outcome, not a profile. You post what you are trying
          to accomplish, the roles you need, the hours you can give and the deadline
          you are working towards. People apply with a pitch. The match is scored on
          skill fit, availability overlap, experience and track record — and the
          reasons are always shown, because a number nobody can interrogate is not
          worth trusting.
        </p>
      </ProseSection>

      <ProseSection title="What we refuse to become">
        <p>
          Not a feed. Not a place to accumulate followers. Not somewhere you can pay
          to have your assignment written. The measure we care about is not signups or
          time in the app — it is how many teams completed a real milestone together.
          Every feature has to earn its place against that.
        </p>
      </ProseSection>

      <ProseSection title="Where we are">
        <p>
          Early. We are starting with verified college students in India, in a small
          number of institutions, because a collaboration network is worthless until
          it is dense enough that the right person is actually on it. If you are a
          student who wants to help shape this, or a college that wants to run it with
          a cohort, get in touch.
        </p>
      </ProseSection>
    </ProsePage>
  );
}
