import crypto from "node:crypto";

import VerificationToken from "@/models/VerificationToken";

const TTL = {
  "email-verification": 24 * 60 * 60 * 1000,
  "password-reset": 60 * 60 * 1000,
  "college-email": 24 * 60 * 60 * 1000,
};

function hash(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/**
 * Returns the raw token exactly once — only its hash is persisted, so a
 * database dump cannot be used to take over accounts.
 */
export async function issueToken({ userId, purpose, email }) {
  const raw = crypto.randomBytes(32).toString("base64url");

  // One live token per purpose: issuing a new link invalidates the old one.
  await VerificationToken.deleteMany({ userId, purpose, usedAt: null });

  await VerificationToken.create({
    userId,
    purpose,
    email,
    tokenHash: hash(raw),
    expiresAt: new Date(Date.now() + TTL[purpose]),
  });

  return raw;
}

export async function consumeToken({ token, purpose }) {
  const record = await VerificationToken.findOne({
    tokenHash: hash(token),
    purpose,
    usedAt: null,
  });

  if (!record) return null;
  if (record.expiresAt < new Date()) return null;

  record.usedAt = new Date();
  await record.save();
  return record;
}
