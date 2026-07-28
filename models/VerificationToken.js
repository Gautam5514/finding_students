import mongoose, { Schema } from "mongoose";

/**
 * Email verification and password resets. Only the SHA-256 hash of the token
 * is stored, so a database leak cannot be replayed against live links.
 */
const VerificationTokenSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    purpose: {
      type: String,
      enum: ["email-verification", "password-reset", "college-email"],
      required: true,
    },
    email: { type: String, lowercase: true, trim: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

// Mongo drops expired documents automatically.
VerificationTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.VerificationToken ||
  mongoose.model("VerificationToken", VerificationTokenSchema);
