import mongoose, { Schema } from "mongoose";

/**
 * Student ID documents are sensitive. `documentUrl` points at a Cloudinary
 * asset in a restricted folder and must only ever be served to moderators
 * through a signed, short-lived URL — never embedded in a public payload.
 */
const VerificationRequestSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    method: {
      type: String,
      enum: ["college-email", "student-id", "both"],
      required: true,
    },
    collegeEmail: { type: String, lowercase: true, trim: true },
    collegeEmailVerifiedAt: { type: Date, default: null },

    documentUrl: { type: String, select: false },
    documentPublicId: { type: String, select: false },
    note: { type: String, maxlength: 500 },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "more-info-needed"],
      default: "pending",
      index: true,
    },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User" },
    reviewedAt: { type: Date },
    rejectionReason: { type: String, maxlength: 500 },

    // Documents are purged after review; this records the intent.
    purgeAfter: { type: Date },
  },
  { timestamps: true },
);

VerificationRequestSchema.index({ status: 1, createdAt: 1 });

export default mongoose.models.VerificationRequest ||
  mongoose.model("VerificationRequest", VerificationRequestSchema);
