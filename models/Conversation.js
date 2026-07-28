import mongoose, { Schema } from "mongoose";

import { CONVERSATION_TYPES } from "@/lib/constants";

const ParticipantSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    lastReadAt: { type: Date, default: null },
    isMuted: { type: Boolean, default: false },
    leftAt: { type: Date, default: null },
  },
  { _id: false },
);

const ConversationSchema = new Schema(
  {
    type: { type: String, enum: CONVERSATION_TYPES, required: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project", index: true },

    participants: { type: [ParticipantSchema], default: [] },
    // Sorted user ids, so a direct conversation can be looked up (and kept
    // unique) without caring who opened it.
    participantKey: { type: String, index: true },

    lastMessage: {
      body: { type: String, maxlength: 200 },
      senderId: { type: Schema.Types.ObjectId, ref: "User" },
      sentAt: { type: Date },
    },
    messageCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ConversationSchema.index(
  { participantKey: 1 },
  { unique: true, partialFilterExpression: { type: "direct" } },
);

ConversationSchema.statics.buildParticipantKey = function buildParticipantKey(ids) {
  return ids.map(String).sort().join(":");
};

export default mongoose.models.Conversation ||
  mongoose.model("Conversation", ConversationSchema);
