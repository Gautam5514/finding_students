"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { ChipSelect } from "@/components/shared/chip-select";
import { Field } from "@/components/shared/field";
import { SkillPicker } from "@/components/shared/skill-picker";
import { UploadField } from "@/components/shared/upload-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Meter } from "@/components/shared/meter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  CATEGORIES,
  COLLABORATION_MODES,
  EXPERIENCE_LEVELS,
  LANGUAGES,
  SUGGESTED_INTERESTS,
} from "@/lib/constants";
import { onboardingSchemas } from "@/lib/validation";

const STEPS = [
  { key: "identity", title: "Who you are", blurb: "This is what collaborators see first." },
  { key: "education", title: "Where you study", blurb: "Used for verification and matching." },
  { key: "skills", title: "What you can do", blurb: "Be honest — levels get endorsed later." },
  { key: "goals", title: "What you want to do", blurb: "This drives your recommendations." },
  { key: "links", title: "Proof of work", blurb: "Optional, but it doubles your match rate." },
];

const CURRENT_YEAR = new Date().getFullYear();

const BLANK = {
  name: "",
  headline: "",
  avatarUrl: "",
  isAdult: true,
  college: "",
  course: "",
  graduationYear: CURRENT_YEAR + 1,
  city: "",
  country: "India",
  languages: ["English"],
  skills: [],
  interests: [],
  experienceLevel: "beginner",
  goals: [],
  hoursPerWeek: 5,
  preferredMode: "online",
  openToCollaborate: true,
  github: "",
  linkedin: "",
  portfolio: "",
  publications: [],
};

/**
 * Doubles as the profile editor: the same steps and the same endpoint, only
 * the copy and the destination change.
 */
export function OnboardingWizard({
  defaultName,
  initialValues,
  redirectTo = "/dashboard",
  submitLabel = "Finish setup",
}) {
  const { update } = useSession();
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState({
    ...BLANK,
    name: defaultName ?? "",
    ...(initialValues ?? {}),
  });

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  async function handleStepSubmit(stepValues) {
    const merged = { ...values, ...stepValues };
    setValues(merged);

    if (!isLast) {
      setStepIndex((index) => index + 1);
      return;
    }

    const response = await fetch("/api/users/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(merged),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      toast.error(payload.error ?? "We couldn't save your profile. Try again.");
      return;
    }

    // Refresh the JWT so the proxy stops redirecting back to onboarding, then
    // do a full navigation — a client-side push can be served from the router
    // cache with the pre-onboarding session still attached.
    await update();
    window.location.assign(redirectTo);
  }

  return (
    <div>
      <div className="mb-9">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">
            Step {stepIndex + 1} of {STEPS.length}
          </p>
          <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {Math.round(((stepIndex + 1) / STEPS.length) * 100)}%
          </p>
        </div>
        <Meter
          value={((stepIndex + 1) / STEPS.length) * 100}
          segments={STEPS.length}
          className="mt-2.5"
          label="Setup progress"
        />
      </div>

      <h1 className="display text-[2.25rem]">{step.title}</h1>
      <p className="mt-2.5 text-[15px] text-muted-foreground">{step.blurb}</p>

      {/* Keyed so each step gets a fresh form bound to its own schema. */}
      <StepForm
        key={step.key}
        stepKey={step.key}
        values={values}
        isLast={isLast}
        submitLabel={submitLabel}
        canGoBack={stepIndex > 0}
        onBack={() => setStepIndex((index) => index - 1)}
        onSubmit={handleStepSubmit}
      />
    </div>
  );
}

function StepForm({
  stepKey,
  values,
  isLast,
  submitLabel,
  canGoBack,
  onBack,
  onSubmit,
}) {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(onboardingSchemas[stepKey]),
    defaultValues: values,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
      {stepKey === "identity" ? (
        <>
          <Field label="Full name" htmlFor="name" error={errors.name?.message}>
            <Input id="name" {...register("name")} />
          </Field>
          <Field
            label="Headline"
            htmlFor="headline"
            error={errors.headline?.message}
            hint="One line. e.g. “Final-year CS student into ML and open source.”"
          >
            <Input id="headline" maxLength={120} {...register("headline")} />
          </Field>
          <Field
            label="Profile photo"
            error={errors.avatarUrl?.message}
            hint="Optional, but a face makes people twice as likely to reply."
          >
            <UploadField
              kind="avatar"
              label="Upload a photo"
              value={values.avatarUrl}
              onChange={(file) => setValue("avatarUrl", file?.url ?? "")}
            />
          </Field>
        </>
      ) : null}

      {stepKey === "education" ? (
        <>
          <Field
            label="College or university"
            htmlFor="college"
            error={errors.college?.message}
          >
            <Input id="college" {...register("college")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Course" htmlFor="course" error={errors.course?.message}>
              <Input id="course" placeholder="B.Tech CSE" {...register("course")} />
            </Field>
            <Field
              label="Graduation year"
              htmlFor="graduationYear"
              error={errors.graduationYear?.message}
            >
              <Input
                id="graduationYear"
                type="number"
                min={CURRENT_YEAR - 10}
                max={CURRENT_YEAR + 10}
                {...register("graduationYear", { valueAsNumber: true })}
              />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="City" htmlFor="city" error={errors.city?.message}>
              <Input id="city" {...register("city")} />
            </Field>
            <Field label="Country" htmlFor="country" error={errors.country?.message}>
              <Input id="country" {...register("country")} />
            </Field>
          </div>
          <Field label="Languages you work in" error={errors.languages?.message}>
            <Controller
              control={control}
              name="languages"
              render={({ field }) => (
                <ChipSelect
                  options={LANGUAGES}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </Field>
        </>
      ) : null}

      {stepKey === "skills" ? (
        <>
          <Field label="Your skills" error={errors.skills?.message}>
            <Controller
              control={control}
              name="skills"
              render={({ field }) => (
                <SkillPicker value={field.value} onChange={field.onChange} />
              )}
            />
          </Field>
          <Field
            label="Interests"
            error={errors.interests?.message}
            hint="Topics you'd happily spend a semester on."
          >
            <Controller
              control={control}
              name="interests"
              render={({ field }) => (
                <ChipSelect
                  options={SUGGESTED_INTERESTS}
                  value={field.value}
                  onChange={field.onChange}
                  max={20}
                />
              )}
            />
          </Field>
          <Field label="Overall experience level" error={errors.experienceLevel?.message}>
            <Controller
              control={control}
              name="experienceLevel"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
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
              )}
            />
          </Field>
        </>
      ) : null}

      {stepKey === "goals" ? (
        <>
          <Field
            label="What do you want to work on?"
            error={errors.goals?.message}
            hint="Pick up to six. You can change these any time."
          >
            <Controller
              control={control}
              name="goals"
              render={({ field }) => (
                <ChipSelect
                  options={CATEGORIES.map((category) => ({
                    value: category.slug,
                    label: category.label,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  max={6}
                />
              )}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Hours per week"
              htmlFor="hoursPerWeek"
              error={errors.hoursPerWeek?.message}
              hint="Be realistic. Matching uses this."
            >
              <Input
                id="hoursPerWeek"
                type="number"
                min={1}
                max={60}
                {...register("hoursPerWeek", { valueAsNumber: true })}
              />
            </Field>
            <Field label="Preferred mode" error={errors.preferredMode?.message}>
              <Controller
                control={control}
                name="preferredMode"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COLLABORATION_MODES.map((mode) => (
                        <SelectItem key={mode} value={mode} className="capitalize">
                          {mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </div>
          <Controller
            control={control}
            name="openToCollaborate"
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-card px-4 py-3">
                <div>
                  <p className="text-sm font-medium">Open to collaborate</p>
                  <p className="text-[13px] text-muted-foreground">
                    Show me in search and let people invite me.
                  </p>
                </div>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </div>
            )}
          />
        </>
      ) : null}

      {stepKey === "links" ? (
        <>
          <Field label="GitHub" htmlFor="github" error={errors.github?.message}>
            <Input id="github" placeholder="https://github.com/…" {...register("github")} />
          </Field>
          <Field label="LinkedIn" htmlFor="linkedin" error={errors.linkedin?.message}>
            <Input
              id="linkedin"
              placeholder="https://linkedin.com/in/…"
              {...register("linkedin")}
            />
          </Field>
          <Field
            label="Portfolio or website"
            htmlFor="portfolio"
            error={errors.portfolio?.message}
          >
            <Input id="portfolio" placeholder="https://…" {...register("portfolio")} />
          </Field>
        </>
      ) : null}

      <div className="flex items-center gap-3 pt-2">
        {canGoBack ? (
          <Button type="button" variant="ghost" onClick={onBack}>
            Back
          </Button>
        ) : null}
        <Button type="submit" className="ml-auto rounded-xl" disabled={isSubmitting}>
          {isLast ? (isSubmitting ? "Saving…" : submitLabel) : "Continue"}
        </Button>
      </div>
    </form>
  );
}
