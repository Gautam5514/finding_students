import { badRequest, created, forbidden, notFound, ok, route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { scoreMatch } from "@/lib/matching";
import { connectDB } from "@/lib/mongodb";
import { applicationSchema, parseBody } from "@/lib/validation";
import Application from "@/models/Application";
import CollaborationCard from "@/models/CollaborationCard";
import Notification from "@/models/Notification";
import StudentProfile from "@/models/StudentProfile";

export const runtime = "nodejs";

export const POST = route(async (request) => {
  const sessionUser = await requireUser({ verified: true });

  const { data, errors } = parseBody(applicationSchema, await request.json());
  if (errors) throw badRequest("Check the highlighted fields", errors);

  await connectDB();

  const card = await CollaborationCard.findById(data.cardId);
  if (!card || card.moderation?.isHidden) throw notFound("That card is no longer available");
  if (card.ownerId.toString() === sessionUser.id) {
    throw forbidden("You can't apply to your own card");
  }
  if (!card.isOpenForApplications()) {
    throw badRequest("This card isn't accepting applications right now");
  }
  if (!card.roles.some((role) => role.title === data.role)) {
    throw badRequest("Pick one of the roles on this card", { role: "Unknown role" });
  }

  const existing = await Application.findOne({
    cardId: card._id,
    applicantId: sessionUser.id,
  });
  if (existing) throw badRequest("You've already applied to this card");

  // Snapshot the score so the owner sees what the applicant saw.
  const profile = await StudentProfile.findOne({ userId: sessionUser.id }).lean();
  const match = profile ? scoreMatch(profile, card.toObject()) : null;

  const application = await Application.create({
    cardId: card._id,
    applicantId: sessionUser.id,
    ownerId: card.ownerId,
    role: data.role,
    pitch: data.pitch,
    answers: data.answers,
    samples: data.samples,
    hoursPerWeek: data.hoursPerWeek,
    matchScore: match?.score,
    matchBreakdown: match?.breakdown,
    matchReasons: match?.reasons ?? [],
    statusHistory: [{ status: "submitted", byId: sessionUser.id }],
  });

  await CollaborationCard.updateOne({ _id: card._id }, { $inc: { applicationCount: 1 } });

  await Notification.create({
    userId: card.ownerId,
    type: "application-received",
    title: "New application",
    body: `Someone applied for ${data.role} on "${card.title}".`,
    href: "/collaborations",
    actorId: sessionUser.id,
    entityType: "application",
    entityId: application._id,
  });

  return created({ id: application._id.toString() });
});

export const GET = route(async (request) => {
  const sessionUser = await requireUser();
  const { searchParams } = new URL(request.url);
  const cardId = searchParams.get("cardId");

  await connectDB();

  // Owners see applications to their card; everyone else sees only their own.
  const filter = cardId
    ? { cardId, ownerId: sessionUser.id }
    : { applicantId: sessionUser.id };

  const applications = await Application.find(filter).sort({ createdAt: -1 }).lean();
  return ok({ applications });
});
