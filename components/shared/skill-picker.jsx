"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXPERIENCE_LEVELS, SUGGESTED_SKILLS } from "@/lib/constants";

/**
 * Skills are always name + self-declared level. The level is a starting point
 * only — endorsements from completed projects are what make it credible.
 */
export function SkillPicker({ value = [], onChange, max = 20 }) {
  const [draft, setDraft] = useState("");

  const chosen = new Set(value.map((skill) => skill.name.toLowerCase()));
  const suggestions = SUGGESTED_SKILLS.filter(
    (skill) => !chosen.has(skill.toLowerCase()),
  ).slice(0, 12);

  function add(name) {
    const clean = name.trim();
    if (!clean || chosen.has(clean.toLowerCase()) || value.length >= max) return;
    onChange([...value, { name: clean, level: "beginner" }]);
    setDraft("");
  }

  function setLevel(name, level) {
    onChange(value.map((skill) => (skill.name === name ? { ...skill, level } : skill)));
  }

  function remove(name) {
    onChange(value.filter((skill) => skill.name !== name));
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              add(draft);
            }
          }}
          placeholder="Add a skill and press Enter"
          maxLength={50}
        />
        <Button type="button" variant="outline" onClick={() => add(draft)}>
          Add
        </Button>
      </div>

      {value.length ? (
        <ul className="space-y-2">
          {value.map((skill) => (
            <li
              key={skill.name}
              className="flex items-center gap-3 rounded-xl border border-border/70 bg-card px-3 py-2"
            >
              <span className="flex-1 truncate text-sm font-medium">{skill.name}</span>
              <Select
                value={skill.level}
                onValueChange={(level) => setLevel(skill.name, level)}
              >
                <SelectTrigger size="sm" className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EXPERIENCE_LEVELS.map((level) => (
                    <SelectItem key={level} value={level} className="capitalize">
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <button
                type="button"
                onClick={() => remove(skill.name)}
                aria-label={`Remove ${skill.name}`}
                className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {suggestions.length && value.length < max ? (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => add(skill)}
              className="rounded-full border border-dashed border-border px-3 py-1 text-[13px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              + {skill}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
