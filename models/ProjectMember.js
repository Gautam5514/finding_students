import mongoose, { Schema } from "mongoose";

import { MEMBER_STATUS, PROJECT_MEMBER_ROLES } from "@/lib/constants";

const ProjectMemberSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },

    role: { type: String, enum: PROJECT_MEMBER_ROLES, default: "member" },
    roleTitle: { type: String, maxlength: 80 },
    responsibilities: { type: [String], default: [] },
    weeklyCommitment: { type: Number, min: 1, max: 60 },

    permissions: {
      canManageMembers: { type: Boolean, default: false },
      canManageTasks: { type: Boolean, default: true },
      canApproveMilestones: { type: Boolean, default: false },
      canEditProject: { type: Boolean, default: false },
    },

    status: { type: String, enum: MEMBER_STATUS, default: "active", index: true },
    joinedAt: { type: Date, default: Date.now },
    leftAt: { type: Date },
    leftReason: { type: String, maxlength: 500 },

    contribution: {
      tasksCompleted: { type: Number, default: 0 },
      milestonesCompleted: { type: Number, default: 0 },
      meetingsAttended: { type: Number, default: 0 },
      meetingsMissed: { type: Number, default: 0 },
    },

    agreementAcceptedAt: { type: Date },
  },
  { timestamps: true },
);

ProjectMemberSchema.index({ projectId: 1, userId: 1 }, { unique: true });

export default mongoose.models.ProjectMember ||
  mongoose.model("ProjectMember", ProjectMemberSchema);
