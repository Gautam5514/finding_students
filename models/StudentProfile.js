import mongoose, { Schema } from "mongoose";

import {
  CATEGORY_SLUGS,
  COLLABORATION_MODES,
  EXPERIENCE_LEVELS,
  RELIABILITY_BASELINE,
} from "@/lib/constants";

const SkillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    level: { type: String, enum: EXPERIENCE_LEVELS, default: "beginner" },
    // Set only by evidence (endorsements, verified repos), never self-claimed.
    endorsements: { type: Number, default: 0 },
  },
  { _id: false },
);

const PortfolioItemSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 160 },
    description: { type: String, maxlength: 1000 },
    url: { type: String },
    imageUrl: { type: String },
    imagePublicId: { type: String },
    role: { type: String, maxlength: 120 },
    // Set when the item came from a completed platform project.
    verifiedProjectId: { type: Schema.Types.ObjectId, ref: "Project" },
  },
  { _id: true, timestamps: true },
);

const StudentProfileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    headline: { type: String, trim: true, maxlength: 120 },
    bio: { type: String, maxlength: 2000 },

    college: { type: String, trim: true, maxlength: 140, index: true },
    course: { type: String, trim: true, maxlength: 140 },
    graduationYear: { type: Number },

    city: { type: String, trim: true, maxlength: 80 },
    country: { type: String, trim: true, maxlength: 80, default: "India" },
    languages: { type: [String], default: ["English"] },

    skills: { type: [SkillSchema], default: [] },
    interests: { type: [String], default: [], index: true },
    experienceLevel: { type: String, enum: EXPERIENCE_LEVELS, default: "beginner" },

    goals: { type: [String], enum: CATEGORY_SLUGS, default: [] },
    hoursPerWeek: { type: Number, min: 0, max: 60, default: 5 },
    preferredMode: { type: String, enum: COLLABORATION_MODES, default: "online" },
    openToCollaborate: { type: Boolean, default: true, index: true },

    links: {
      github: String,
      linkedin: String,
      portfolio: String,
      publications: { type: [String], default: [] },
    },
    portfolio: { type: [PortfolioItemSchema], default: [] },
    certifications: {
      type: [
        {
          title: String,
          issuer: String,
          url: String,
          issuedAt: Date,
        },
      ],
      default: [],
    },

    // Denormalised reputation. Recomputed from ReliabilityEvent, never edited
    // by hand — see lib/reliability.js.
    reliabilityScore: { type: Number, default: RELIABILITY_BASELINE, index: true },
    stats: {
      projectsCompleted: { type: Number, default: 0 },
      projectsAbandoned: { type: Number, default: 0 },
      milestonesCompleted: { type: Number, default: 0 },
      milestonesOnTime: { type: Number, default: 0 },
      repeatCollaborators: { type: Number, default: 0 },
      reviewsReceived: { type: Number, default: 0 },
      averageRating: { type: Number, default: 0 },
    },
    profileCompleteness: { type: Number, default: 0 },
  },
  { timestamps: true },
);

StudentProfileSchema.index({ "skills.name": 1 });
StudentProfileSchema.index({ headline: "text", bio: "text", college: "text" });

/** Drives the "complete your profile" nudge and search ranking. */
StudentProfileSchema.methods.computeCompleteness = function computeCompleteness() {
  const checks = [
    Boolean(this.headline),
    Boolean(this.bio),
    Boolean(this.college && this.course && this.graduationYear),
    this.skills.length >= 3,
    this.interests.length >= 1,
    this.goals.length >= 1,
    Boolean(this.links?.github || this.links?.linkedin || this.links?.portfolio),
    this.portfolio.length >= 1,
    Boolean(this.hoursPerWeek),
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
};

export default mongoose.models.StudentProfile ||
  mongoose.model("StudentProfile", StudentProfileSchema);
