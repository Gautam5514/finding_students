import { MessageSquare } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const conversations = await Conversation.find({
    "participants.userId": session.user.id,
  })
    .sort({ updatedAt: -1 })
    .limit(50)
    .lean();

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <PageHeader
        title="Messages"
        description="Conversations open once you're accepted onto a team, or when someone invites you."
      />

      {conversations.length ? (
        <ul className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
          {conversations.map((conversation) => (
            <li key={conversation._id.toString()}>
              <Link
                href={`/messages/${conversation._id}`}
                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {conversation.type === "project" ? "Project chat" : "Direct message"}
                  </p>
                  <p className="truncate text-[13px] text-muted-foreground">
                    {conversation.lastMessage?.body ?? "No messages yet"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={MessageSquare}
          title="No conversations yet"
          description="Messaging is deliberately tied to collaboration: it opens when you join a team or accept an invitation, not on cold outreach."
          action={
            <ButtonLink href="/explore" variant="outline" className="rounded-xl">
              Browse collaborations
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
