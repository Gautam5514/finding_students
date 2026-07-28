"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema } from "@/lib/validation";

export function RegisterForm() {
  const router = useRouter();
  const [formError, setFormError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      isAdult: false,
      acceptedTerms: false,
    },
  });

  async function onSubmit(values) {
    setFormError("");

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const payload = await response.json();

    if (!response.ok) {
      // Field errors come back keyed by field name from parseBody().
      if (payload.errors) {
        for (const [field, message] of Object.entries(payload.errors)) {
          setError(field, { message });
        }
      } else {
        setFormError(payload.error ?? "Something went wrong. Try again.");
      }
      return;
    }

    await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    router.push("/onboarding");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Field label="Full name" htmlFor="name" error={errors.name?.message}>
        <Input id="name" autoComplete="name" {...register("name")} />
      </Field>

      <Field
        label="Email"
        htmlFor="email"
        error={errors.email?.message}
        hint="Use your college email if you have one — it speeds up verification."
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@college.edu"
          {...register("email")}
        />
      </Field>

      <Field
        label="Password"
        htmlFor="password"
        error={errors.password?.message}
        hint="At least 10 characters, with an uppercase letter and a number."
      >
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
      </Field>

      <Field
        label="Confirm password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
      </Field>

      <div className="space-y-3 pt-1">
        <Controller
          control={control}
          name="isAdult"
          render={({ field }) => (
            <div className="flex items-start gap-3">
              <Checkbox
                id="isAdult"
                checked={field.value}
                onCheckedChange={field.onChange}
                className="mt-0.5"
              />
              <Label htmlFor="isAdult" className="text-[13px] font-normal leading-relaxed">
                I am 18 or older. Finding is only open to adult students.
              </Label>
            </div>
          )}
        />
        {errors.isAdult ? (
          <p className="text-[13px] text-destructive">{errors.isAdult.message}</p>
        ) : null}

        <Controller
          control={control}
          name="acceptedTerms"
          render={({ field }) => (
            <div className="flex items-start gap-3">
              <Checkbox
                id="acceptedTerms"
                checked={field.value}
                onCheckedChange={field.onChange}
                className="mt-0.5"
              />
              <Label
                htmlFor="acceptedTerms"
                className="text-[13px] font-normal leading-relaxed"
              >
                I agree to the{" "}
                <Link href="/terms" className="underline underline-offset-2">
                  terms
                </Link>
                ,{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  privacy policy
                </Link>{" "}
                and{" "}
                <Link href="/academic-integrity" className="underline underline-offset-2">
                  academic integrity policy
                </Link>
                .
              </Label>
            </div>
          )}
        />
        {errors.acceptedTerms ? (
          <p className="text-[13px] text-destructive">{errors.acceptedTerms.message}</p>
        ) : null}
      </div>

      {formError ? (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
          {formError}
        </p>
      ) : null}

      <Button type="submit" className="w-full rounded-xl" disabled={isSubmitting}>
        {isSubmitting ? "Creating your account…" : "Create account"}
      </Button>
    </form>
  );
}
