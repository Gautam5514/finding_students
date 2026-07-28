import mongoose, { Schema } from "mongoose";

import {
  CARD_STATUS,
  CATEGORY_SLUGS,
  COLLABORATION_MODES,
  COMPENSATION_TYPES,
  EXPERIENCE_LEVELS,
  SERIOUSNESS_LEVELS,
} from "@/lib/constants";

const CardRoleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    count: { type: Number, default: 1, min: 1, max: 10 },
    filled: { type: Number, default: 0, min: 0 },
    requiredSkills: { type: [String], default: [] },
    experienceLevel: { type: String, enum: EXPERIENCE_LEVELS, default: "beginner" },
  },
  { _id: true },
);

const CollaborationCardSchema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },

    title: { type: String, required: true, trim: true, maxlength: 120 },
    summary: { type: String, required: true, maxlength: 300 },
    description: { type: String, required: true, maxlength: 5000 },
    category: { type: String, enum: CATEGORY_SLUGS, required: true, index: true },
    outcome: { type: String, required: true, maxlength: 500 },

    roles: { type: [CardRoleSchema], default: [] },
    teamSize: { type: Number, min: 2, max: 20, default: 2 },

    experienceLevel: { type: String, enum: EXPERIENCE_LEVELS, default: "beginner" },
    hoursPerWeek: { type: Number, min: 1, max: 60, default: 5 },
    startDate: { type: Date },
    deadline: { type: Date, index: true },
    durationWeeks: { type: Number, min: 1, max: 104 },

    mode: { type: String, enum: COLLABORATION_MODES, default: "online", index: true },
    language: { type: String, default: "English" },
    location: { type: String, maxlength: 120 },

    isPrivate: { type: Boolean, default: false },
    compensation: { type: String, enum: COMPENSATION_TYPES, default: "unpaid" },
    seriousness: { type: String, enum: SERIOUSNESS_LEVELS, default: "committed" },

    applicationQuestions: { type: [String], default: [] },
    links: { type: [String], default: [] },
    ipPreference: { type: String, maxlength: 500 },

    status: { type: String, enum: CARD_STATUS, default: "draft", index: true },
    publishedAt: { type: Date },
    closedAt: { type: Date },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },

    // Denormalised counters for list views; kept in sync by the service layer.
    applicationCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },

    // Snapshot of the owner's college so Explore can filter without a join.
    ownerCollege: { type: String, index: true },

    moderation: {
      isHidden: { type: Boolean, default: false },
      hiddenReason: { type: String },
      reviewedBy: { type: Schema.Types.ObjectId, ref: "User" },
    },
  },
  { timestamps: true },
);

CollaborationCardSchema.index({ status: 1, category: 1, createdAt: -1 });
CollaborationCardSchema.index({ "roles.requiredSkills": 1 });
CollaborationCardSchema.index({ title: "text", summary: "text", description: "text" });

CollaborationCardSchema.virtual("openSeats").get(function openSeats() {
  return this.roles.reduce((sum, role) => sum + (role.count - role.filled), 0);
});

CollaborationCardSchema.methods.isOpenForApplications = function isOpen() {
  return (
    ["published", "recruiting"].includes(this.status) &&
    !this.moderation.isHidden &&
    this.openSeats > 0
  );
};

export default mongoose.models.CollaborationCard ||
  mongoose.model("CollaborationCard", CollaborationCardSchema);
