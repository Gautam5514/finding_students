import mongoose, { Schema } from "mongoose";

import {
  MESSAGE_PERMISSION,
  PROFILE_VISIBILITY,
  USER_ROLES,
  VERIFICATION_STATUS,
} from "@/lib/constants";

const PrivacySchema = new Schema(
  {
    profileVisibility: {
      type: String,
      enum: PROFILE_VISIBILITY,
      default: "verified-students",
    },
    messagePermission: {
      type: String,
      enum: MESSAGE_PERMISSION,
      default: "verified-students",
    },
    showCollege: { type: Boolean, default: true },
    showLocation: { type: Boolean, default: true },
    appearInSearch: { type: Boolean, default: true },
    discoverableByRecruiters: { type: Boolean, default: false },
  },
  { _id: false },
);

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    // Never selected by default — a stray `.find()` must not return hashes.
    passwordHash: { type: String, select: false },
    image: { type: String },
    roles: { type: [String], enum: USER_ROLES, default: ["student"] },

    // Set when the account signed in through Firebase Auth. Sparse so the
    // unique index ignores password-only accounts.
    firebaseUid: { type: String, unique: true, sparse: true },

    emailVerifiedAt: { type: Date, default: null },
    isAdult: { type: Boolean, default: false },

    verificationStatus: {
      type: String,
      enum: VERIFICATION_STATUS,
      default: "unverified",
      index: true,
    },
    verifiedAt: { type: Date, default: null },

    onboardingStep: { type: Number, default: 0 },
    onboardingCompletedAt: { type: Date, default: null },

    privacy: { type: PrivacySchema, default: () => ({}) },

    // Moderation state lives on the user so every gate can check one field.
    status: {
      type: String,
      enum: ["active", "restricted", "suspended", "banned", "deleted"],
      default: "active",
      index: true,
    },
    restrictedUntil: { type: Date, default: null },
    blockedUserIds: [{ type: Schema.Types.ObjectId, ref: "User" }],

    // Invalidates every issued session when bumped ("log out of all devices").
    sessionEpoch: { type: Number, default: 1 },

    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

UserSchema.methods.isVerifiedStudent = function isVerifiedStudent() {
  return this.verificationStatus === "verified" && this.status === "active";
};

UserSchema.methods.canAct = function canAct() {
  if (this.status !== "active") return false;
  if (this.restrictedUntil && this.restrictedUntil > new Date()) return false;
  return true;
};

export default mongoose.models.User || mongoose.model("User", UserSchema);
