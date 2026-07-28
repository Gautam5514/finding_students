import mongoose, { Schema } from "mongoose";

import { NOTIFICATION_TYPES } from "@/lib/constants";

const NotificationSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: NOTIFICATION_TYPES, required: true },

    title: { type: String, required: true, maxlength: 160 },
    body: { type: String, maxlength: 500 },
    href: { type: String, maxlength: 300 },

    actorId: { type: Schema.Types.ObjectId, ref: "User" },
    entityType: { type: String },
    entityId: { type: Schema.Types.ObjectId },

    readAt: { type: Date, default: null },
    emailSentAt: { type: Date, default: null },
  },
  { timestamps: true },
);

NotificationSchema.index({ userId: 1, readAt: 1, createdAt: -1 });

export default mongoose.models.Notification ||
  mongoose.model("Notification", NotificationSchema);
