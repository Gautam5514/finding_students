import mongoose, { Schema } from "mongoose";

import { APPLICATION_STATUS } from "@/lib/constants";

const ApplicationSchema = new Schema(
  {
    cardId: {
      type: Schema.Types.ObjectId,
      ref: "CollaborationCard",
      required: true,
      index: true,
    },
    applicantId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },

    role: { type: String, required: true, maxlength: 80 },
    pitch: { type: String, required: true, maxlength: 1500 },
    answers: {
      type: [{ question: String, answer: String }],
      default: [],
    },
    samples: { type: [String], default: [] },
    hoursPerWeek: { type: Number, min: 1, max: 60 },

    status: {
      type: String,
      enum: APPLICATION_STATUS,
      default: "submitted",
      index: true,
    },
    statusHistory: {
      type: [
        {
          status: { type: String, enum: APPLICATION_STATUS },
          at: { type: Date, default: Date.now },
          byId: { type: Schema.Types.ObjectId, ref: "User" },
        },
      ],
      default: [],
    },
    viewedAt: { type: Date },
    decidedAt: { type: Date },
    rejectionNote: { type: String, maxlength: 500 },

    // Score at submission time, with its factor breakdown, so the owner sees
    // the same reasons the applicant did.
    matchScore: { type: Number, min: 0, max: 100 },
    matchBreakdown: { type: Map, of: Number },
    matchReasons: { type: [String], default: [] },
  },
  { timestamps: true },
);

// One live application per person per card.
ApplicationSchema.index({ cardId: 1, applicantId: 1 }, { unique: true });
ApplicationSchema.index({ ownerId: 1, status: 1, createdAt: -1 });

export default mongoose.models.Application ||
  mongoose.model("Application", ApplicationSchema);
