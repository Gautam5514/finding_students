import mongoose, { Schema } from "mongoose";

import { MODERATION_ACTIONS } from "@/lib/constants";

/** Every moderator action is logged. Never updated, never deleted. */
const AuditLogSchema = new Schema(
  {
    actorId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    action: { type: String, enum: MODERATION_ACTIONS, required: true, index: true },

    targetType: { type: String, required: true },
    targetId: { type: Schema.Types.ObjectId, required: true, index: true },

    reason: { type: String, maxlength: 1000 },
    internalNote: { type: String, maxlength: 2000 },
    metadata: { type: Map, of: String },

    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export default mongoose.models.AuditLog || mongoose.model("AuditLog", AuditLogSchema);
