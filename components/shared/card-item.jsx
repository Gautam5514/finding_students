import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import Link from "next/link";

import { Meter } from "@/components/shared/meter";
import { CATEGORIES } from "@/lib/constants";

const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category.label]),
);

function formatDate(value) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function CardItem({ card, score, reasons = [] }) {
  const openSeats = (card.roles ?? []).reduce(
    (sum, role) => sum + (role.count - (role.filled ?? 0)),
    0,
  );

  const facts = [
    { icon: Clock, text: `${card.hoursPerWeek} hrs/week` },
    { icon: Users, text: `${openSeats} open ${openSeats === 1 ? "seat" : "seats"}` },
    {
      icon: MapPin,
      text: card.location ? `${card.mode} · ${card.location}` : card.mode,
    },
    card.deadline ? { icon: CalendarDays, text: `by ${formatDate(card.deadline)}` } : null,
  ].filter(Boolean);

  return (
    // `relative` anchors the title's full-card click overlay below.
    <article className="surface surface-interactive relative p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="eyebrow">{CATEGORY_LABELS[card.category] ?? card.category}</p>
          <h3 className="mt-2.5 text-[19px] leading-snug font-semibold tracking-tight">
            <Link
              href={`/explore/${card._id}`}
              className="after:absolute after:inset-0 hover:underline"
            >
              {card.title}
            </Link>
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {card.summary}
          </p>
        </div>

        {typeof score === "number" ? (
          <div className="w-24 shrink-0 text-right">
            <p className="text-2xl font-semibold tabular-nums">{score}%</p>
            <p className="eyebrow mt-0.5">match</p>
            <Meter
              value={score}
              segments={6}
              className="mt-2"
              label={`${score} percent match`}
            />
          </div>
        ) : null}
      </div>

      <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
        {facts.map((fact) => {
          const Icon = fact.icon;
          return (
            <div key={fact.text} className="flex items-center gap-1.5 capitalize">
              <Icon className="size-3.5" />
              {fact.text}
            </div>
          );
        })}
      </dl>

      {card.roles?.length ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {card.roles.map((role) => (
            <li
              key={role.title}
              className="rounded-md bg-muted px-2.5 py-1 text-[13px] font-medium"
            >
              {role.title}
            </li>
          ))}
        </ul>
      ) : null}

      {reasons.length ? (
        <ul className="mt-5 space-y-1.5 border-t border-border/60 pt-4 text-[13px] text-muted-foreground">
          {reasons.map((reason) => (
            <li key={reason} className="flex gap-2">
              <span aria-hidden className="text-primary">
                ·
              </span>
              {reason}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
