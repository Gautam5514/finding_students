import "server-only";

import { v2 as cloudinary } from "cloudinary";

/**
 * Upload presets, defined server-side so a client can never choose its own
 * folder or delivery type.
 *
 * `authenticated` delivery is the important one: student ID documents get a
 * URL that only works when signed, so a leaked link expires and a guessed one
 * never resolves. Avatars are ordinary public assets.
 */
export const UPLOAD_KINDS = {
  avatar: {
    folder: "finding/avatars",
    type: "upload",
    resourceType: "image",
    maxBytes: 5 * 1024 * 1024,
    formats: ["image/jpeg", "image/png", "image/webp"],
  },
  verification: {
    folder: "finding/verification",
    type: "authenticated",
    resourceType: "image",
    maxBytes: 10 * 1024 * 1024,
    formats: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
  },
  portfolio: {
    folder: "finding/portfolio",
    type: "upload",
    resourceType: "image",
    maxBytes: 8 * 1024 * 1024,
    formats: ["image/jpeg", "image/png", "image/webp"],
  },
};

let configured = false;

/**
 * Configures the SDK on first use. Deliberately lazy: importing this module
 * during a build without Cloudinary credentials shouldn't fail the build —
 * only the requests that actually upload should.
 */
function client() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Missing Cloudinary credentials in environment");
  }

  if (!configured) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    configured = true;
  }

  return { cloudinary, cloudName, apiKey, apiSecret };
}

export { cloudinary };

/**
 * Signs a direct browser -> Cloudinary upload. The secret never leaves the
 * server; the browser posts the file with exactly these params, and Cloudinary
 * rejects anything that doesn't match the signature.
 */
export function signUpload({ kind, userId }) {
  const preset = UPLOAD_KINDS[kind];
  if (!preset) throw new Error(`Unknown upload kind: ${kind}`);

  const { cloudName, apiKey, apiSecret } = client();
  const timestamp = Math.round(Date.now() / 1000);

  // Every signed param must also be sent by the client, byte for byte.
  const params = {
    folder: preset.folder,
    timestamp,
    type: preset.type,
    // Ties the asset back to the uploader without trusting client input.
    context: `userId=${userId}`,
  };

  const signature = cloudinary.utils.api_sign_request(params, apiSecret);

  return {
    ...params,
    signature,
    apiKey,
    cloudName,
    resourceType: preset.resourceType,
    maxBytes: preset.maxBytes,
    formats: preset.formats,
  };
}

/**
 * Time-limited URL for a private asset. Only ever hand these to moderators
 * reviewing a verification request.
 */
export function signedUrl(publicId, { expiresInSeconds = 300 } = {}) {
  client();
  return cloudinary.url(publicId, {
    type: "authenticated",
    sign_url: true,
    secure: true,
    expires_at: Math.round(Date.now() / 1000) + expiresInSeconds,
  });
}

export async function deleteAsset(publicId, { kind = "avatar" } = {}) {
  client();
  const preset = UPLOAD_KINDS[kind] ?? UPLOAD_KINDS.avatar;
  return cloudinary.uploader.destroy(publicId, {
    type: preset.type,
    resource_type: preset.resourceType,
  });
}
