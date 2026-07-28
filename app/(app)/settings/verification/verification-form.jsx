"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Field } from "@/components/shared/field";
import { UploadField } from "@/components/shared/upload-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { verificationRequestSchema } from "@/lib/validation";

export function VerificationForm({ defaultEmail }) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(verificationRequestSchema),
    defaultValues: {
      collegeEmail: defaultEmail ?? "",
      note: "",
      documentUrl: "",
      documentPublicId: "",
    },
  });

  async function onSubmit(values) {
    const response = await fetch("/api/verification", {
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
      } else {
        toast.error(payload.error ?? "We couldn't submit that. Try again.");
      }
      return;
    }

    setSubmitted(true);
    toast.success("Verification request submitted.");
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-success/40 bg-success/10 p-6">
        <h2 className="text-base font-semibold">Request received</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A moderator will review it, usually within a day. You&rsquo;ll be able to post
          and apply as soon as it&rsquo;s approved.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Field
        label="College email"
        htmlFor="collegeEmail"
        error={errors.collegeEmail?.message}
        hint="An institutional address (.edu, .ac.in) is the fastest route."
      >
        <Input
          id="collegeEmail"
          type="email"
          placeholder="you@college.ac.in"
          {...register("collegeEmail")}
        />
      </Field>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="eyebrow">and / or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <Field
        label="Student ID"
        error={errors.documentUrl?.message}
        hint="Only moderators can open it — it's stored privately and deleted after review."
      >
        <UploadField
          kind="verification"
          label="Upload your student ID"
          accept="image/*,application/pdf"
          onChange={(file) => {
            setValue("documentUrl", file?.url ?? "", { shouldValidate: false });
            setValue("documentPublicId", file?.publicId ?? "");
            if (file) clearErrors(["collegeEmail", "documentUrl"]);
          }}
        />
      </Field>

      <Field
        label="Anything we should know?"
        htmlFor="note"
        error={errors.note?.message}
        hint="Optional. e.g. a student portal link, or why your college email differs."
      >
        <Textarea id="note" rows={4} maxLength={500} {...register("note")} />
      </Field>

      <Button type="submit" className="rounded-xl" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Submit for review"}
      </Button>
    </form>
  );
}
