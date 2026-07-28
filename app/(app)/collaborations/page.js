import { Users } from "lucide-react";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { CardItem } from "@/components/shared/card-item";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";
import CollaborationCard from "@/models/CollaborationCard";

export const metadata = { title: "My collaborations" };

export default async function CollaborationsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();

  const [cards, applications] = await Promise.all([
    CollaborationCard.find({ ownerId: session.user.id })
      .sort({ createdAt: -1 })
      .lean(),
    Application.find({ applicantId: session.user.id })
      .sort({ createdAt: -1 })
      .populate("cardId", "title category")
      .lean(),
  ]);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-10">
      <PageHeader
        title="My collaborations"
        description="Cards you've posted and applications you've sent."
        action={
          <ButtonLink href="/collaborations/new" className="rounded-xl">
            Post a card
          </ButtonLink>
        }
      />

      <section className="space-y-4">
        <h2 className="eyebrow">Cards you posted</h2>
        {cards.length ? (
          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card._id.toString()} className="relative">
                <Badge
                  variant="secondary"
                  className="absolute top-6 right-6 z-10 capitalize"
                >
                  {card.status}
                </Badge>
                <CardItem card={card} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Users}
            title="You haven't posted anything yet"
            description="A Collaboration Card is how you tell people what you're trying to finish and who you need to finish it."
            action={
              <ButtonLink href="/collaborations/new" className="rounded-xl">
                Post your first card
              </ButtonLink>
            }
          />
        )}
      </section>

      <section className="space-y-4">
        <h2 className="eyebrow">Applications you sent</h2>
        {applications.length ? (
          <ul className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
            {applications.map((application) => (
              <li
                key={application._id.toString()}
                className="flex flex-wrap items-center gap-3 px-5 py-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {application.cardId?.title ?? "Card removed"}
                  </p>
                  <p className="text-[13px] text-muted-foreground">
                    Applied as {application.role}
                  </p>
                </div>
                <Badge variant="secondary" className="capitalize">
                  {application.status.replace("-", " ")}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-border px-5 py-8 text-center text-sm text-muted-foreground">
            Nothing yet. Applications you send from Explore show up here.
          </p>
        )}
      </section>
    </div>
  );
}
