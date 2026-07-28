"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { applicationSchema } from "@/lib/validation";

export function ApplyForm({ cardId, roles, questions, defaultHours }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      cardId,
      role: roles[0] ?? "",
      pitch: "",
      hoursPerWeek: defaultHours ?? 5,
      answers: questions.map((question) => ({ question, answer: "" })),
      samples: [],
    },
  });

  async function onSubmit(values) {
    const response = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (payload.errors) {
        for (const [field, message] of Object.entries(payload.errors)) {
          setError(field, { message });
        }
      }
      toast.error(payload.error ?? "We couldn't send that. Try again.");
      return;
    }

    toast.success("Application sent.");
    window.location.assign("/collaborations");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Field label="Which role?" htmlFor="role" error={errors.role?.message}>
        <select
          id="role"
          className="h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          {...register("role")}
        >
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Your pitch"
        htmlFor="pitch"
        error={errors.pitch?.message}
        hint="What you'd bring, and something you've actually built or done. Two short paragraphs beat two pages."
      >
        <Textarea id="pitch" rows={7} maxLength={1500} {...register("pitch")} />
      </Field>

      {questions.map((question, index) => (
        <Field
          key={question}
          label={question}
          htmlFor={`answers.${index}.answer`}
          error={errors.answers?.[index]?.answer?.message}
        >
          <input type="hidden" {...register(`answers.${index}.question`)} />
          <Textarea
            id={`answers.${index}.answer`}
            rows={3}
            maxLength={1000}
            {...register(`answers.${index}.answer`)}
          />
        </Field>
      ))}

      <Field
        label="Hours you can give per week"
        htmlFor="hoursPerWeek"
        error={errors.hoursPerWeek?.message}
        hint="Be honest. Overcommitting is the main reason teams fall apart."
      >
        <Input
          id="hoursPerWeek"
          type="number"
          min={1}
          max={60}
          className="w-32"
          {...register("hoursPerWeek", { valueAsNumber: true })}
        />
      </Field>

      <Button type="submit" className="rounded-xl" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}
