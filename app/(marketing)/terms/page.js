import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "Terms and conditions",
  description: "The rules for using Finding.",
};

export default function TermsPage() {
  return (
    <ProsePage
      eyebrow="Legal"
      title="Terms and conditions"
      intro="By creating an account you agree to these terms. They are deliberately short."
      updated="July 2026"
    >
      <div className="rounded-xl border border-warning/40 bg-warning/8 px-5 py-4 text-[14px] leading-relaxed">
        These terms have not been reviewed by a lawyer. Have them reviewed before
        opening the platform to real users or taking any payment.
      </div>

      <ProseSection title="Who can use Finding">
        <p>
          You must be 18 or older and a current student. Accounts are verified with a
          college email address or a student ID. One account per person; accounts are
          not transferable.
        </p>
      </ProseSection>

      <ProseSection title="How you agree to behave">
        <ProseList
          items={[
            "Represent your skills, experience and identity honestly.",
            "Follow the academic integrity policy — it forms part of these terms.",
            "Do not harass, threaten, defraud or impersonate anyone.",
            "Do not upload material you have no right to share.",
            "Honour the commitments you accept, or tell your team promptly when you cannot.",
          ]}
        />
      </ProseSection>

      <ProseSection title="Your work stays yours">
        <p>
          Finding claims no ownership of the work you create with collaborators. You
          grant us only the permission needed to display your content to the people you
          intend it for, and to operate the service.
        </p>
        <p>
          Ownership between collaborators is for the team to agree. Each project has a
          collaboration agreement covering credit, ownership and any revenue or prize
          split; settle it before you start.
        </p>
      </ProseSection>

      <ProseSection title="Reputation data">
        <p>
          Reliability scores, reviews and completion records are generated from your
          activity. You can dispute a review you believe is unfair, and disputed
          reviews are excluded from your score until a moderator resolves it. You
          cannot delete accurate records of collaborations you took part in.
        </p>
      </ProseSection>

      <ProseSection title="Suspension and removal">
        <p>
          We may warn, restrict, suspend or remove accounts that breach these terms,
          the academic integrity policy, or the safety rules. Serious cases — fraud,
          harassment, impersonation — result in immediate removal.
        </p>
      </ProseSection>

      <ProseSection title="No guarantees">
        <p>
          Finding helps you find collaborators. It does not guarantee that you will be
          matched, that a team will form, that anyone will meet their commitments, or
          that a project will succeed. The service is provided as-is, and may change or
          be unavailable at times.
        </p>
      </ProseSection>

      <ProseSection title="Changes">
        <p>
          We will post material changes to these terms on this page and notify
          registered users. Continuing to use Finding after a change means you accept
          it.
        </p>
      </ProseSection>
    </ProsePage>
  );
}
