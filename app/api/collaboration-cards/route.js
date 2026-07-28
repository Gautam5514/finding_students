import { badRequest, created, ok, route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import {
  collaborationCardSchema,
  exploreQuerySchema,
  parseBody,
} from "@/lib/validation";
import CollaborationCard from "@/models/CollaborationCard";
import StudentProfile from "@/models/StudentProfile";

export const runtime = "nodejs";

export const POST = route(async (request) => {
  // Posting is gated on verification: unverified accounts can look, not recruit.
  const sessionUser = await requireUser({ verified: true });

  const body = await request.json();
  const { data, errors } = parseBody(collaborationCardSchema, body);
  if (errors) throw badRequest("Check the highlighted fields", errors);

  await connectDB();

  const profile = await StudentProfile.findOne({ userId: sessionUser.id })
    .select("college")
    .lean();

  const card = await CollaborationCard.create({
    ...data,
    ownerId: sessionUser.id,
    ownerCollege: profile?.college,
    status: body.publish === false ? "draft" : "published",
    publishedAt: body.publish === false ? undefined : new Date(),
  });

  return created({ id: card._id.toString(), status: card.status });
});

export const GET = route(async (request) => {
  const { searchParams } = new URL(request.url);
  const { data: query, errors } = parseBody(
    exploreQuerySchema,
    Object.fromEntries(searchParams),
  );
  if (errors) throw badRequest("Invalid filters", errors);

  await connectDB();

  const filter = {
    status: { $in: ["published", "recruiting"] },
    isPrivate: false,
    "moderation.isHidden": false,
  };

  if (query.category) filter.category = query.category;
  if (query.mode) filter.mode = query.mode;
  if (query.experienceLevel) filter.experienceLevel = query.experienceLevel;
  if (query.compensation) filter.compensation = query.compensation;
  if (query.language) filter.language = query.language;
  if (query.college) filter.ownerCollege = query.college;
  if (query.maxHoursPerWeek) filter.hoursPerWeek = { $lte: query.maxHoursPerWeek };
  if (query.skill) filter["roles.requiredSkills"] = new RegExp(`^${query.skill}$`, "i");
  if (query.q) filter.$text = { $search: query.q };

  const sort =
    query.sort === "deadline" ? { deadline: 1 } : { publishedAt: -1, createdAt: -1 };

  const cards = await CollaborationCard.find(filter)
    .sort(sort)
    .skip((query.page - 1) * query.limit)
    .limit(query.limit)
    .lean();

  return ok({ cards, page: query.page });
});
