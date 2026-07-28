"use client";

import { cn } from "@/lib/utils";

/**
 * Multi-select as toggleable chips. Used everywhere a student picks from a
 * known vocabulary (languages, goals, interests) — faster than a dropdown on
 * mobile and it shows all the options at once.
 */
export function ChipSelect({ options, value = [], onChange, max, className }) {
  const atLimit = max ? value.length >= max : false;

  function toggle(option) {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
      return;
    }
    if (atLimit) return;
    onChange([...value, option]);
  }

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const key = typeof option === "string" ? option : option.value;
        const label = typeof option === "string" ? option : option.label;
        const selected = value.includes(key);

        return (
          <button
            key={key}
            type="button"
            aria-pressed={selected}
            disabled={!selected && atLimit}
            onClick={() => toggle(key)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
              selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
              !selected && atLimit && "cursor-not-allowed opacity-40 hover:bg-card",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
