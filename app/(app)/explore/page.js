import { Compass } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/shared/button-link";
import { CardItem } from "@/components/shared/card-item";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import { rankCards } from "@/lib/matching";
import { connectDB } from "@/lib/mongodb";
import { cn } from "@/lib/utils";
import CollaborationCard from "@/models/CollaborationCard";
import StudentProfile from "@/models/StudentProfile";

export const metadata = {
  title: "Explore collaborations",
  description: "Find a team, a partner, or a project worth finishing.",
};

export default async function ExplorePage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category;

  const session = await auth();
  await connectDB();

  const filter = {
    status: { $in: ["published", "recruiting"] },
    isPrivate: false,
    "moderation.isHidden": false,
  };
  if (category) filter.category = category;

  const cards = await CollaborationCard.find(filter)
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(40)
    .lean();

  // Signed-in students get the list ranked by fit, with the reasons shown.
  let ranked = cards.map((card) => ({ card, score: undefined, reasons: [] }));
  if (session?.user) {
    const profile = await StudentProfile.findOne({ userId: session.user.id }).lean();
    if (profile) ranked = rankCards(profile, cards);
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <PageHeader
        eyebrow="Explore"
        title="Collaborations open now"
        description="Every card is something a student is actually trying to finish. Apply with a pitch, not a follow request."
        action={
          session?.user ? (
            <ButtonLink href="/collaborations/new" className="rounded-xl">
              Post a card
            </ButtonLink>
          ) : (
            <ButtonLink href="/register" className="rounded-xl">
              Join to apply
            </ButtonLink>
          )
        }
      />

      <nav className="flex flex-wrap gap-2">
        <Link
          href="/explore"
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
            !category
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card hover:bg-muted",
          )}
        >
          All
        </Link>
        {CATEGORIES.map((item) => (
          <Link
            key={item.slug}
            href={`/explore?category=${item.slug}`}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              category === item.slug
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {ranked.length ? (
        <div className="space-y-4">
          {ranked.map((entry) => (
            <CardItem
              key={entry.card._id.toString()}
              card={entry.card}
              score={entry.score}
              reasons={entry.reasons}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Compass}
          title={category ? "Nothing here yet" : "No collaborations posted yet"}
          description={
            category
              ? "No one has posted in this category so far. Try another, or post the first card yourself."
              : "You're early. Post the first Collaboration Card and it will show up here for everyone else."
          }
          action={
            session?.user ? (
              <ButtonLink href="/collaborations/new" className="rounded-xl">
                Post a Collaboration Card
              </ButtonLink>
            ) : (
              <ButtonLink href="/register" className="rounded-xl">
                Create your profile
              </ButtonLink>
            )
          }
        />
      )}
    </div>
  );
}
