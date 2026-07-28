import mongoose, { Schema } from "mongoose";

import { INVITATION_STATUS } from "@/lib/constants";

const InvitationSchema = new Schema(
  {
    cardId: {
      type: Schema.Types.ObjectId,
      ref: "CollaborationCard",
      required: true,
      index: true,
    },
    inviterId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    inviteeId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    role: { type: String, required: true, maxlength: 80 },
    message: { type: String, maxlength: 1000 },

    status: { type: String, enum: INVITATION_STATUS, default: "sent", index: true },
    respondedAt: { type: Date },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },

    matchScore: { type: Number, min: 0, max: 100 },
  },
  { timestamps: true },
);

InvitationSchema.index({ cardId: 1, inviteeId: 1 }, { unique: true });

export default mongoose.models.Invitation ||
  mongoose.model("Invitation", InvitationSchema);
