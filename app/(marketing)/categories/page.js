import Link from "next/link";

import { CATEGORIES } from "@/lib/constants";

export const metadata = {
  title: "Categories",
  description: "The kinds of collaboration students use Finding for.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-3xl">
        <p className="eyebrow">Categories</p>
        <h1 className="display mt-5 text-5xl text-balance md:text-6xl">
          Twelve ways to work together.
        </h1>
        <p className="mt-7 text-[17px] leading-relaxed text-muted-foreground">
          Every Collaboration Card belongs to one of these. Pick the one closest to
          what you are trying to finish.
        </p>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/explore?category=${category.slug}`}
            className="group bg-card px-6 py-6 transition-colors hover:bg-accent"
          >
            <span className="block text-[17px] font-semibold tracking-tight">
              {category.label}
            </span>
            <span className="mt-1.5 block text-[14px] leading-relaxed text-muted-foreground">
              {category.description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
