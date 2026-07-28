import {
  ProseList,
  ProsePage,
  ProseSection,
} from "@/components/shared/prose-page";

export const metadata = {
  title: "Safety and trust",
  description:
    "Verification, privacy controls, reporting, and how to stay safe when collaboration moves offline.",
};

export default function SafetyPage() {
  return (
    <ProsePage
      eyebrow="Safety"
      title="Safety and trust"
      intro="Finding puts strangers into working relationships with deadlines attached. That only works if the room is real and the exits are obvious."
      updated="July 2026"
    >
      <ProseSection title="Everyone here is a verified student, 18 or older">
        <p>
          Accounts are verified with a college email address or a student ID reviewed
          by a moderator. Until an account is verified it can browse, but it cannot
          post a Collaboration Card or apply to one.
        </p>
        <p>
          Finding is limited to adults. We do not knowingly allow accounts from anyone
          under 18, and an account found to belong to a minor is removed.
        </p>
      </ProseSection>

      <ProseSection title="What other people can see">
        <ProseList
          items={[
            "Your phone number and personal email are never shown to other users.",
            "Verification documents are visible only to moderators, and are deleted after review.",
            "You control whether your college, your location, and your profile appear in search.",
            "Recruiter discovery is off unless you turn it on.",
            "Private Collaboration Cards and project workspaces are invite-only.",
          ]}
        />
      </ProseSection>

      <ProseSection title="Messaging is tied to collaboration">
        <p>
          You cannot be cold-messaged by anyone who wants your attention. Conversations
          open when you are accepted onto a team, or when you accept an invitation.
          This removes most of what makes open-DM platforms unpleasant.
        </p>
      </ProseSection>

      <ProseSection title="Reporting and blocking">
        <p>
          Every profile, card, project and message can be reported. Reports go to a
          moderation queue with a priority, and every moderator action is written to an
          audit log. You can block any account, which stops them contacting you or
          applying to your cards.
        </p>
        <p>
          Report immediately if you encounter harassment, a request for money, a
          request for personal financial details, pressure to move to another platform,
          or anyone claiming to be a student who plainly is not.
        </p>
      </ProseSection>

      <ProseSection title="Meeting in person">
        <p>
          Offline and hybrid collaborations are allowed, and for some work they are
          better. If you are meeting a collaborator for the first time: meet on campus
          or somewhere public, tell someone where you are going, and do not share your
          address. If something feels wrong, leave. You do not owe anyone an
          explanation, and it does not count against your reliability.
        </p>
      </ProseSection>

      <ProseSection title="Common scams to watch for">
        <ProseList
          items={[
            "Anyone asking you to pay to join a project, a team, or a competition.",
            "Offers to pay you for completed academic work — that is prohibited, and reportable.",
            "Requests to move the conversation off-platform before any work has started.",
            "Links to sign in with your college credentials on a site that is not your college.",
            "Anyone pressuring you to act quickly. Urgency is the oldest tool there is.",
          ]}
        />
      </ProseSection>
    </ProsePage>
  );
}
