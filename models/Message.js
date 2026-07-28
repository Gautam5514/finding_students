import mongoose, { Schema } from "mongoose";

const MessageSchema = new Schema(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },

    body: { type: String, required: true, maxlength: 4000 },
    replyToId: { type: Schema.Types.ObjectId, ref: "Message" },
    attachments: {
      type: [{ url: String, publicId: String, type: String, name: String }],
      default: [],
    },

    readBy: {
      type: [
        {
          userId: { type: Schema.Types.ObjectId, ref: "User" },
          readAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },

    editedAt: { type: Date },
    deletedAt: { type: Date },

    // Set by the moderation filter; flagged messages stay visible to their
    // participants but surface in the admin queue.
    isFlagged: { type: Boolean, default: false, index: true },
    flagReason: { type: String },
  },
  { timestamps: true },
);

MessageSchema.index({ conversationId: 1, createdAt: -1 });

export default mongoose.models.Message || mongoose.model("Message", MessageSchema);
