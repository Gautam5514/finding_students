import { cn } from "@/lib/utils";

const TONES = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
};

/**
 * A segmented meter rather than a smooth bar.
 *
 * Scores here are judgements about people — match fit, reliability, profile
 * strength — and discrete notches read as a considered reading rather than a
 * precise measurement of something unmeasurable.
 */
export function Meter({
  value = 0,
  segments = 14,
  tone = "primary",
  className,
  label,
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const filled = Math.round((clamped / 100) * segments);

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="flex flex-1 gap-[3px]" aria-hidden>
        {Array.from({ length: segments }, (_, index) => (
          <span
            key={index}
            className={cn(
              "h-2.5 flex-1 rounded-[2px] transition-colors",
              index < filled ? TONES[tone] : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}
