import { badRequest, created, route } from "@/lib/api";
import { hashPassword } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { issueToken } from "@/lib/tokens";
import { parseBody, registerSchema } from "@/lib/validation";
import StudentProfile from "@/models/StudentProfile";
import User from "@/models/User";

export const POST = route(async (request) => {
  const { data, errors } = parseBody(registerSchema, await request.json());
  if (errors) throw badRequest("Check the highlighted fields", errors);

  await connectDB();

  const existing = await User.findOne({ email: data.email });
  if (existing) {
    // Deliberately vague: registration must not confirm which emails exist.
    throw badRequest("Check the highlighted fields", {
      email: "This email cannot be used to register",
    });
  }

  const user = await User.create({
    name: data.name,
    email: data.email,
    passwordHash: await hashPassword(data.password),
    isAdult: true,
  });

  await StudentProfile.create({ userId: user._id });

  const token = await issueToken({
    userId: user._id,
    purpose: "email-verification",
    email: user.email,
  });

  // TODO(email): send via Resend. Logged in development so the flow is testable.
  if (process.env.NODE_ENV !== "production") {
    console.info(`[dev] verify email: /verify-email?token=${token}`);
  }

  return created({ email: user.email });
});
