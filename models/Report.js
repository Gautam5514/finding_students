import mongoose, { Schema } from "mongoose";

import { REPORT_REASONS, REPORT_STATUS } from "@/lib/constants";

const ReportSchema = new Schema(
  {
    reporterId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    targetType: {
      type: String,
      enum: ["user", "card", "project", "message", "resource"],
      required: true,
    },
    targetId: { type: Schema.Types.ObjectId, required: true, index: true },
    targetOwnerId: { type: Schema.Types.ObjectId, ref: "User", index: true },

    reason: { type: String, enum: REPORT_REASONS, required: true },
    details: { type: String, required: true, maxlength: 2000 },
    evidenceUrls: { type: [String], default: [] },

    status: { type: String, enum: REPORT_STATUS, default: "open", index: true },
    priority: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      default: "normal",
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    resolution: { type: String, maxlength: 2000 },
    resolvedAt: { type: Date },
    resolvedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

ReportSchema.index({ status: 1, priority: -1, createdAt: 1 });

export default mongoose.models.Report || mongoose.model("Report", ReportSchema);
