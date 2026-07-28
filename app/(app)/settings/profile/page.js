import { redirect } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import StudentProfile from "@/models/StudentProfile";

import { OnboardingWizard } from "../../../onboarding/onboarding-wizard";

export const metadata = { title: "Edit profile" };

export default async function EditProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const profile = await StudentProfile.findOne({ userId: session.user.id }).lean();

  // Strip Mongo internals; the wizard's schemas only accept plain values.
  const initialValues = profile
    ? {
        headline: profile.headline ?? "",
        college: profile.college ?? "",
        course: profile.course ?? "",
        graduationYear: profile.graduationYear ?? new Date().getFullYear() + 1,
        city: profile.city ?? "",
        country: profile.country ?? "India",
        languages: profile.languages ?? ["English"],
        skills: (profile.skills ?? []).map((skill) => ({
          name: skill.name,
          level: skill.level,
        })),
        interests: profile.interests ?? [],
        experienceLevel: profile.experienceLevel ?? "beginner",
        goals: profile.goals ?? [],
        hoursPerWeek: profile.hoursPerWeek ?? 5,
        preferredMode: profile.preferredMode ?? "online",
        openToCollaborate: profile.openToCollaborate ?? true,
        github: profile.links?.github ?? "",
        linkedin: profile.links?.linkedin ?? "",
        portfolio: profile.links?.portfolio ?? "",
        publications: profile.links?.publications ?? [],
      }
    : undefined;

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader
        title="Edit profile"
        description="Same steps as setup. Changes apply the moment you finish."
      />
      <div className="mt-8">
        <OnboardingWizard
          defaultName={session.user.name}
          initialValues={initialValues}
          redirectTo="/profile"
          submitLabel="Save profile"
        />
      </div>
    </div>
  );
}
