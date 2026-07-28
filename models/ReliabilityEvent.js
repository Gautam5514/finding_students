import mongoose, { Schema } from "mongoose";

import { RELIABILITY_EVENT_TYPES } from "@/lib/constants";

/**
 * Append-only ledger behind the reliability score. Every point a student gains
 * or loses traces to a row here with its source, which is what makes appeals
 * possible — a single unfair review can be voided without recalculating the
 * world by hand.
 */
const ReliabilityEventSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: RELIABILITY_EVENT_TYPES, required: true },
    weight: { type: Number, required: true },

    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    milestoneId: { type: Schema.Types.ObjectId, ref: "Milestone" },
    reviewId: { type: Schema.Types.ObjectId, ref: "Review" },
    meetingId: { type: Schema.Types.ObjectId, ref: "Meeting" },

    note: { type: String, maxlength: 500 },

    isVoided: { type: Boolean, default: false, index: true },
    voidedReason: { type: String, maxlength: 500 },
    voidedBy: { type: Schema.Types.ObjectId, ref: "User" },
    voidedAt: { type: Date },
  },
  { timestamps: true },
);

ReliabilityEventSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.ReliabilityEvent ||
  mongoose.model("ReliabilityEvent", ReliabilityEventSchema);
