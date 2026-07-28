import mongoose, { Schema } from "mongoose";

import { PROJECT_STATUS } from "@/lib/constants";

/**
 * The collaboration agreement every member accepts before work starts. Stored
 * as a snapshot: later edits create a new version rather than rewriting what
 * people agreed to.
 */
const AgreementSchema = new Schema(
  {
    version: { type: Number, default: 1 },
    objective: { type: String, maxlength: 1000 },
    communicationSchedule: { type: String, maxlength: 500 },
    weeklyCommitment: { type: Number, min: 1, max: 60 },
    ownership: { type: String, maxlength: 1000 },
    creditPolicy: { type: String, maxlength: 1000 },
    revenueSplit: { type: String, maxlength: 1000 },
    exitConditions: { type: String, maxlength: 1000 },
    acceptedBy: {
      type: [
        {
          userId: { type: Schema.Types.ObjectId, ref: "User" },
          acceptedAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },
  },
  { _id: false },
);

const ResourceSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 160 },
    type: {
      type: String,
      enum: ["file", "link", "github", "drive", "figma", "reference"],
      default: "link",
    },
    url: { type: String, required: true },
    publicId: { type: String },
    addedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { _id: true, timestamps: true },
);

const ProjectSchema = new Schema(
  {
    cardId: { type: Schema.Types.ObjectId, ref: "CollaborationCard", index: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },

    title: { type: String, required: true, maxlength: 120 },
    objective: { type: String, maxlength: 1000 },
    category: { type: String, index: true },

    status: { type: String, enum: PROJECT_STATUS, default: "active", index: true },
    startedAt: { type: Date, default: Date.now },
    deadline: { type: Date },
    completedAt: { type: Date },

    agreement: { type: AgreementSchema, default: () => ({}) },
    resources: { type: [ResourceSchema], default: [] },

    conversationId: { type: Schema.Types.ObjectId, ref: "Conversation" },

    progress: { type: Number, min: 0, max: 100, default: 0 },
    isPrivate: { type: Boolean, default: true },

    // Set when the project is closed and reviews are collected, which is what
    // unlocks reliability events for everyone involved.
    outcomeSummary: { type: String, maxlength: 2000 },
    isPubliclyShowcased: { type: Boolean, default: false },

    lastActivityAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
