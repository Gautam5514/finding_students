"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  CATEGORIES,
  COLLABORATION_MODES,
  COMPENSATION_TYPES,
  EXPERIENCE_LEVELS,
  LANGUAGES,
  SERIOUSNESS_LEVELS,
} from "@/lib/constants";
import { collaborationCardSchema } from "@/lib/validation";

function SelectField({ control, name, label, options, error, capitalize = true }) {
  return (
    <Field label={label} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => {
                const value = typeof option === "string" ? option : option.value;
                const text = typeof option === "string" ? option : option.label;
                return (
                  <SelectItem
                    key={value}
                    value={value}
                    className={capitalize ? "capitalize" : undefined}
                  >
                    {text}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        )}
      />
    </Field>
  );
}

export function CardForm() {
  const [saving, setSaving] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(collaborationCardSchema),
    defaultValues: {
      title: "",
      summary: "",
      description: "",
      category: "hackathon",
      outcome: "",
      roles: [{ title: "", count: 1, requiredSkills: [], experienceLevel: "beginner" }],
      teamSize: 2,
      experienceLevel: "beginner",
      hoursPerWeek: 6,
      durationWeeks: 4,
      mode: "online",
      language: "English",
      location: "",
      isPrivate: false,
      compensation: "unpaid",
      seriousness: "committed",
      applicationQuestions: [],
      links: [],
      ipPreference: "",
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "roles" });
  // useWatch rather than watch(): the latter returns a fresh function each
  // render, which opts the whole component out of React Compiler memoization.
  const mode = useWatch({ control, name: "mode" });

  async function submit(values, publish) {
    setSaving(true);
    try {
      const response = await fetch("/api/collaboration-cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, publish }),
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.errors) {
          for (const [fieldName, message] of Object.entries(payload.errors)) {
            setError(fieldName, { message });
          }
          toast.error("Check the highlighted fields.");
        } else {
          toast.error(payload.error ?? "We couldn't save that. Try again.");
        }
        return;
      }

      toast.success(publish === false ? "Saved as draft." : "Your card is live.");
      window.location.assign(publish === false ? "/collaborations" : "/explore");
    } finally {
      setSaving(false);
    }
  }

  const busy = saving || isSubmitting;

  return (
    <form onSubmit={handleSubmit((values) => submit(values, true))} className="space-y-8" noValidate>
      <section className="space-y-5">
        <h2 className="text-sm font-semibold">What are you building?</h2>

        <Field
          label="Title"
          htmlFor="title"
          error={errors.title?.message}
          hint="Say the thing plainly. “Need a React Native dev for a 4-week hackathon build.”"
        >
          <Input id="title" maxLength={120} {...register("title")} />
        </Field>

        <Field
          label="One-line summary"
          htmlFor="summary"
          error={errors.summary?.message}
          hint="This is what people read in Explore."
        >
          <Textarea id="summary" rows={2} maxLength={300} {...register("summary")} />
        </Field>

        <Field label="Details" htmlFor="description" error={errors.description?.message}>
          <Textarea
            id="description"
            rows={7}
            maxLength={5000}
            placeholder="What the project is, what's already done, how you want to work together."
            {...register("description")}
          />
        </Field>

        <Field
          label="Expected outcome"
          htmlFor="outcome"
          error={errors.outcome?.message}
          hint="What will exist when you're finished? A paper, a repo, a submitted entry."
        >
          <Input id="outcome" maxLength={500} {...register("outcome")} />
        </Field>

        <SelectField
          control={control}
          name="category"
          label="Category"
          error={errors.category?.message}
          capitalize={false}
          options={CATEGORIES.map((category) => ({
            value: category.slug,
            label: category.label,
          }))}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Who do you need?</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              append({
                title: "",
                count: 1,
                requiredSkills: [],
                experienceLevel: "beginner",
              })
            }
          >
            <Plus className="size-3.5" />
            Add role
          </Button>
        </div>

        {errors.roles?.message ? (
          <p className="text-[13px] text-destructive">{errors.roles.message}</p>
        ) : null}

        <ul className="space-y-4">
          {fields.map((field, index) => (
            <li
              key={field.id}
              className="space-y-4 rounded-xl border border-border/70 bg-card p-4"
            >
              <div className="flex items-start gap-3">
                <Field
                  label="Role"
                  htmlFor={`roles.${index}.title`}
                  error={errors.roles?.[index]?.title?.message}
                  className="flex-1"
                >
                  <Input
                    id={`roles.${index}.title`}
                    placeholder="React Native developer"
                    {...register(`roles.${index}.title`)}
                  />
                </Field>
                <Field
                  label="How many"
                  htmlFor={`roles.${index}.count`}
                  error={errors.roles?.[index]?.count?.message}
                  className="w-24"
                >
                  <Input
                    id={`roles.${index}.count`}
                    type="number"
                    min={1}
                    max={10}
                    {...register(`roles.${index}.count`, { valueAsNumber: true })}
                  />
                </Field>
                {fields.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label="Remove role"
                    className="mt-7 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                ) : null}
              </div>

              <Field
                label="Skills this role needs"
                htmlFor={`roles.${index}.skills`}
                hint="Comma separated. These drive matching."
                error={errors.roles?.[index]?.requiredSkills?.message}
              >
                <Controller
                  control={control}
                  name={`roles.${index}.requiredSkills`}
                  render={({ field: skillField }) => (
                    <Input
                      id={`roles.${index}.skills`}
                      defaultValue={(skillField.value ?? []).join(", ")}
                      placeholder="React Native, Firebase"
                      onChange={(event) =>
                        skillField.onChange(
                          event.target.value
                            .split(",")
                            .map((skill) => skill.trim())
                            .filter(Boolean),
                        )
                      }
                    />
                  )}
                />
              </Field>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <h2 className="text-sm font-semibold">Commitment</h2>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field
            label="Team size"
            htmlFor="teamSize"
            error={errors.teamSize?.message}
          >
            <Input
              id="teamSize"
              type="number"
              min={2}
              max={20}
              {...register("teamSize", { valueAsNumber: true })}
            />
          </Field>
          <Field
            label="Hours per week"
            htmlFor="hoursPerWeek"
            error={errors.hoursPerWeek?.message}
          >
            <Input
              id="hoursPerWeek"
              type="number"
              min={1}
              max={60}
              {...register("hoursPerWeek", { valueAsNumber: true })}
            />
          </Field>
          <Field
            label="Duration (weeks)"
            htmlFor="durationWeeks"
            error={errors.durationWeeks?.message}
          >
            <Input
              id="durationWeeks"
              type="number"
              min={1}
              max={104}
              {...register("durationWeeks", { valueAsNumber: true })}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Start date" htmlFor="startDate" error={errors.startDate?.message}>
            <Input id="startDate" type="date" {...register("startDate")} />
          </Field>
          <Field label="Deadline" htmlFor="deadline" error={errors.deadline?.message}>
            <Input id="deadline" type="date" {...register("deadline")} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            control={control}
            name="experienceLevel"
            label="Experience level"
            error={errors.experienceLevel?.message}
            options={EXPERIENCE_LEVELS}
          />
          <SelectField
            control={control}
            name="seriousness"
            label="Seriousness"
            error={errors.seriousness?.message}
            options={SERIOUSNESS_LEVELS}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            control={control}
            name="mode"
            label="Online or offline"
            error={errors.mode?.message}
            options={COLLABORATION_MODES}
          />
          <SelectField
            control={control}
            name="language"
            label="Working language"
            error={errors.language?.message}
            capitalize={false}
            options={LANGUAGES}
          />
        </div>

        {mode !== "online" ? (
          <Field
            label="Location"
            htmlFor="location"
            error={errors.location?.message}
            hint="Required for offline and hybrid work."
          >
            <Input id="location" maxLength={120} {...register("location")} />
          </Field>
        ) : null}

        <SelectField
          control={control}
          name="compensation"
          label="Compensation"
          error={errors.compensation?.message}
          options={COMPENSATION_TYPES}
        />

        <Controller
          control={control}
          name="isPrivate"
          render={({ field }) => (
            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-card px-4 py-3">
              <div>
                <p className="text-sm font-medium">Keep this private</p>
                <p className="text-[13px] text-muted-foreground">
                  Hidden from Explore. Invite people directly instead.
                </p>
              </div>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </div>
          )}
        />

        <Field
          label="Ownership and credit"
          htmlFor="ipPreference"
          error={errors.ipPreference?.message}
          hint="Optional, but worth stating up front. Who owns the output, how credit is shared."
        >
          <Textarea id="ipPreference" rows={3} maxLength={500} {...register("ipPreference")} />
        </Field>
      </section>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/70 pt-6">
        <Button type="submit" className="rounded-xl" disabled={busy}>
          {busy ? "Publishing…" : "Publish card"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="rounded-xl"
          disabled={busy}
          onClick={handleSubmit((values) => submit(values, false))}
        >
          Save as draft
        </Button>
      </div>
    </form>
  );
}
