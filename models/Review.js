import mongoose, { Schema } from "mongoose";

const rating = { type: Number, min: 1, max: 5, required: true };

/**
 * Double-blind: a review stays hidden until the counterpart submits theirs or
 * the reveal deadline passes. This is what stops retaliatory ratings.
 */
const ReviewSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    reviewerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    revieweeId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    communication: rating,
    reliability: rating,
    quality: rating,
    teamwork: rating,
    knowledge: rating,
    professionalism: rating,

    rolePerformed: { type: String, maxlength: 120 },
    contribution: { type: String, maxlength: 1500 },
    wouldCollaborateAgain: { type: Boolean, required: true },
    workIsPublic: { type: Boolean, default: false },

    isRevealed: { type: Boolean, default: false, index: true },
    revealedAt: { type: Date },
    revealAfter: {
      type: Date,
      default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },

    // Disputed reviews are excluded from the reliability recomputation until
    // a moderator resolves the appeal.
    isDisputed: { type: Boolean, default: false },
    disputeNote: { type: String, maxlength: 1000 },
    moderationStatus: {
      type: String,
      enum: ["clean", "under-review", "removed"],
      default: "clean",
    },
  },
  { timestamps: true },
);

ReviewSchema.index({ projectId: 1, reviewerId: 1, revieweeId: 1 }, { unique: true });

ReviewSchema.virtual("average").get(function average() {
  const scores = [
    this.communication,
    this.reliability,
    this.quality,
    this.teamwork,
    this.knowledge,
    this.professionalism,
  ];
  return scores.reduce((a, b) => a + b, 0) / scores.length;
});

export default mongoose.models.Review || mongoose.model("Review", ReviewSchema);
