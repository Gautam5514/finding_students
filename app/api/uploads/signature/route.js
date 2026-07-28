import { badRequest, ok, route } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { signUpload, UPLOAD_KINDS } from "@/lib/cloudinary";

export const runtime = "nodejs";

/**
 * Hands the browser a short-lived signature so it can upload straight to
 * Cloudinary. Files never pass through this server, but the destination,
 * delivery type and size limits are still ours to decide.
 */
export const POST = route(async (request) => {
  const sessionUser = await requireUser();

  const { kind } = await request.json();
  if (!UPLOAD_KINDS[kind]) throw badRequest("Unknown upload kind");

  return ok(signUpload({ kind, userId: sessionUser.id }));
});
