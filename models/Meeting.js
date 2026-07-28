import mongoose, { Schema } from "mongoose";

/**
 * We link out to Google Meet / Zoom rather than building video. Attendance is
 * recorded here because it feeds the reliability score.
 */
const MeetingSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    title: { type: String, required: true, maxlength: 160 },
    scheduledFor: { type: Date, required: true, index: true },
    durationMinutes: { type: Number, default: 30 },
    joinUrl: { type: String },

    agenda: { type: String, maxlength: 2000 },
    notes: { type: String, maxlength: 5000 },
    decisions: { type: [String], default: [] },
    actionItems: {
      type: [
        {
          text: String,
          assigneeId: { type: Schema.Types.ObjectId, ref: "User" },
          taskId: { type: Schema.Types.ObjectId, ref: "Task" },
        },
      ],
      default: [],
    },

    attendance: {
      type: [
        {
          userId: { type: Schema.Types.ObjectId, ref: "User" },
          status: {
            type: String,
            enum: ["attended", "late", "excused", "no-show"],
            default: "attended",
          },
        },
      ],
      default: [],
    },

    createdById: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export default mongoose.models.Meeting || mongoose.model("Meeting", MeetingSchema);
