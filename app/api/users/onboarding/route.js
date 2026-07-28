import { badRequest, ok, route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { onboardingSchema, parseBody } from "@/lib/validation";
import StudentProfile from "@/models/StudentProfile";
import User from "@/models/User";

export const runtime = "nodejs";

export const POST = route(async (request) => {
  const sessionUser = await requireUser();
  const { data, errors } = parseBody(onboardingSchema, await request.json());
  if (errors) throw badRequest("Check the highlighted fields", errors);

  await connectDB();

  const profile = await StudentProfile.findOneAndUpdate(
    { userId: sessionUser.id },
    {
      $set: {
        headline: data.headline || undefined,
        college: data.college,
        course: data.course,
        graduationYear: data.graduationYear,
        city: data.city || undefined,
        country: data.country,
        languages: data.languages,
        skills: data.skills,
        interests: data.interests,
        experienceLevel: data.experienceLevel,
        goals: data.goals,
        hoursPerWeek: data.hoursPerWeek,
        preferredMode: data.preferredMode,
        openToCollaborate: data.openToCollaborate,
        links: {
          github: data.github || undefined,
          linkedin: data.linkedin || undefined,
          portfolio: data.portfolio || undefined,
          publications: data.publications,
        },
      },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );

  profile.profileCompleteness = profile.computeCompleteness();
  await profile.save();

  await User.updateOne(
    { _id: sessionUser.id },
    {
      $set: {
        name: data.name,
        image: data.avatarUrl || undefined,
        isAdult: true,
        onboardingStep: 5,
        onboardingCompletedAt: new Date(),
      },
    },
  );

  return ok({ profileCompleteness: profile.profileCompleteness });
});
