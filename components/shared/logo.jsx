import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {/*
       * Two strokes meeting at a point: different strengths converging, which
       * is the whole product in one mark.
       */}
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-[9px] bg-primary text-primary-foreground"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="none">
          <path
            d="M3.5 3.5 8 12l4.5-8.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-tight">Finding</span>
    </Link>
  );
}
