import { badRequest, created, ok, route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { parseBody, verificationRequestSchema } from "@/lib/validation";
import User from "@/models/User";
import VerificationRequest from "@/models/VerificationRequest";

export const runtime = "nodejs";

/** Current request status, so the settings page can show where things stand. */
export const GET = route(async () => {
  const sessionUser = await requireUser();
  await connectDB();

  const request = await VerificationRequest.findOne({ userId: sessionUser.id })
    .sort({ createdAt: -1 })
    .select("status method collegeEmail rejectionReason createdAt reviewedAt")
    .lean();

  return ok({ request: request ?? null });
});

export const POST = route(async (request) => {
  const sessionUser = await requireUser();
  const { data, errors } = parseBody(verificationRequestSchema, await request.json());
  if (errors) throw badRequest("Check the highlighted fields", errors);

  await connectDB();

  const pending = await VerificationRequest.findOne({
    userId: sessionUser.id,
    status: { $in: ["pending", "more-info-needed"] },
  });
  if (pending) {
    throw badRequest("You already have a verification request under review");
  }

  const method =
    data.collegeEmail && data.documentUrl
      ? "both"
      : data.collegeEmail
        ? "college-email"
        : "student-id";

  await VerificationRequest.create({
    userId: sessionUser.id,
    method,
    collegeEmail: data.collegeEmail || undefined,
    documentUrl: data.documentUrl || undefined,
    documentPublicId: data.documentPublicId || undefined,
    note: data.note || undefined,
    // Documents are only needed until a moderator has looked at them.
    purgeAfter: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  await User.updateOne(
    { _id: sessionUser.id },
    { $set: { verificationStatus: "pending" } },
  );

  return created({ status: "pending" });
});
