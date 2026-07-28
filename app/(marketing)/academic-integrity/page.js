import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "Academic integrity policy",
  description:
    "What collaboration means here, what counts as cheating, and what happens when the line is crossed.",
};

export default function AcademicIntegrityPage() {
  return (
    <ProsePage
      eyebrow="Policy"
      title="Academic integrity"
      intro="Finding exists to help students work together. It does not exist to help anyone hand in work they did not do. That distinction is the whole basis of the platform, so it is worth stating precisely."
      updated="July 2026"
    >
      <ProseSection title="What is welcome">
        <ProseList
          items={[
            "Working together on a project where every member contributes and every member is credited.",
            "Peer review — reading someone's draft and telling them what is weak.",
            "Methodology guidance: how to design a study, choose a test, structure an argument.",
            "Data analysis support, where the person whose work it is understands what was done.",
            "Editing for clarity, grammar and structure on work the author wrote.",
            "Study partners, accountability partners and revision groups.",
            "Mentorship from someone further along than you.",
          ]}
        />
      </ProseSection>

      <ProseSection title="What is not">
        <ProseList
          items={[
            "Writing an assignment, essay, thesis or dissertation that someone else will submit as their own.",
            "Selling or buying completed academic work, in whole or in part.",
            "Fabricating, falsifying or selectively omitting data.",
            "Taking an exam, test or assessment on someone else's behalf.",
            "Passing off someone else's writing, code or research as your own — including a teammate's.",
            "Impersonating another student, a member of staff, or an institution.",
            "Sharing material you do not have the right to share: paid course content, leaked papers, pirated books.",
          ]}
        />
      </ProseSection>

      <ProseSection title="The line, in one sentence">
        <p>
          If the person submitting the work could not explain it, defend it, and
          reproduce the reasoning behind it, the help went too far.
        </p>
      </ProseSection>

      <ProseSection title="What happens when it is crossed">
        <p>
          Reports are reviewed by a moderator. Depending on what is found, the outcome
          is a warning, restricted messaging, suspension, or removal. Collaboration
          Cards that solicit prohibited work are taken down whether or not anyone
          responded to them, and the reliability record shows moderation outcomes.
        </p>
        <p>
          We do not report students to their institutions unprompted. We do cooperate
          with an institution that contacts us about a specific, credible case.
        </p>
      </ProseSection>

      <ProseSection title="Why we are strict about this">
        <p>
          A platform that quietly tolerates ghostwriting gets blocked by colleges, and
          deserves to be. The value of a completed project here comes from the fact
          that it was genuinely completed. Every account that games that makes everyone
          else&rsquo;s record worth less.
        </p>
      </ProseSection>
    </ProsePage>
  );
}
