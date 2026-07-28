import { cn } from "@/lib/utils";

/**
 * Section headings carry an index numeral in mono, like a numbered brief.
 * It gives long pages a spine you can scan without reading.
 */
export function SectionHeading({ index, eyebrow, title, description, className }) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-baseline gap-3">
        {index ? (
          <span className="font-mono text-[11px] font-medium text-primary tabular-nums">
            {String(index).padStart(2, "0")}
          </span>
        ) : null}
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      </div>

      <h2 className="text-2xl leading-tight font-semibold tracking-tight md:text-[28px]">
        {title}
      </h2>

      {description ? (
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
