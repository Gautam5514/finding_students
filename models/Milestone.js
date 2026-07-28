import mongoose, { Schema } from "mongoose";

import { MILESTONE_STATUS } from "@/lib/constants";

/**
 * Milestones are the North Star metric's unit of measurement: a team that
 * approves one has done something real together. Approval is deliberately a
 * separate step from submission so completion is attested, not self-declared.
 */
const MilestoneSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    title: { type: String, required: true, maxlength: 160 },
    outcome: { type: String, required: true, maxlength: 1000 },

    dueDate: { type: Date, required: true, index: true },
    assigneeIds: [{ type: Schema.Types.ObjectId, ref: "User" }],

    status: { type: String, enum: MILESTONE_STATUS, default: "planned", index: true },
    submittedAt: { type: Date },
    submittedById: { type: Schema.Types.ObjectId, ref: "User" },
    approvedAt: { type: Date },
    approvedById: { type: Schema.Types.ObjectId, ref: "User" },

    evidence: {
      type: [{ url: String, publicId: String, note: String }],
      default: [],
    },

    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

MilestoneSchema.virtual("wasOnTime").get(function wasOnTime() {
  if (!this.approvedAt || !this.dueDate) return null;
  return this.approvedAt <= this.dueDate;
});

export default mongoose.models.Milestone ||
  mongoose.model("Milestone", MilestoneSchema);
