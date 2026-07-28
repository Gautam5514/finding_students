import mongoose, { Schema } from "mongoose";

import { TASK_PRIORITY, TASK_STATUS } from "@/lib/constants";

const TaskSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    milestoneId: { type: Schema.Types.ObjectId, ref: "Milestone", index: true },

    title: { type: String, required: true, maxlength: 160 },
    description: { type: String, maxlength: 2000 },

    status: { type: String, enum: TASK_STATUS, default: "todo", index: true },
    priority: { type: String, enum: TASK_PRIORITY, default: "medium" },

    assigneeId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    createdById: { type: Schema.Types.ObjectId, ref: "User", required: true },

    dueDate: { type: Date },
    completedAt: { type: Date },

    attachments: {
      type: [{ url: String, publicId: String, name: String, type: String }],
      default: [],
    },
    comments: {
      type: [
        {
          authorId: { type: Schema.Types.ObjectId, ref: "User" },
          body: { type: String, maxlength: 2000 },
          createdAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },

    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

TaskSchema.index({ projectId: 1, status: 1, order: 1 });

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);
