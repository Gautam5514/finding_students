import { z } from "zod";

import {
  CATEGORY_SLUGS,
  COLLABORATION_MODES,
  COMPENSATION_TYPES,
  EXPERIENCE_LEVELS,
  LANGUAGES,
  MESSAGE_PERMISSION,
  PROFILE_VISIBILITY,
  REPORT_REASONS,
  SERIOUSNESS_LEVELS,
} from "@/lib/constants";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

const url = z.string().url("Enter a valid URL").max(300);

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address");

export const passwordSchema = z
  .string()
  .min(10, "Use at least 10 characters")
  .max(200)
  .regex(/[a-z]/, "Include a lowercase letter")
  .regex(/[A-Z]/, "Include an uppercase letter")
  .regex(/\d/, "Include a number");

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Tell us your name").max(80),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    isAdult: z.literal(true, {
      errorMap: () => ({ message: "You must be 18 or older to join" }),
    }),
    acceptedTerms: z.literal(true, {
      errorMap: () => ({ message: "Accept the terms to continue" }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password"),
});

const skillSchema = z.object({
  name: z.string().trim().min(1).max(50),
  level: z.enum(EXPERIENCE_LEVELS),
});

/** One step of onboarding = one schema, so partial saves stay validated. */
export const onboardingSchemas = {
  identity: z.object({
    name: z.string().trim().min(2).max(80),
    headline: z.string().trim().max(120).optional().or(z.literal("")),
    avatarUrl: url.optional().or(z.literal("")),
    isAdult: z.literal(true),
  }),
  education: z.object({
    college: z.string().trim().min(2, "Enter your college").max(140),
    course: z.string().trim().min(2, "Enter your course").max(140),
    graduationYear: z
      .number()
      .int()
      .min(new Date().getFullYear() - 10)
      .max(new Date().getFullYear() + 10),
    city: z.string().trim().max(80).optional().or(z.literal("")),
    country: z.string().trim().max(80).default("India"),
    languages: z.array(z.string().min(1).max(40)).min(1, "Pick at least one language"),
  }),
  skills: z.object({
    skills: z.array(skillSchema).min(1, "Add at least one skill").max(20),
    interests: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
    experienceLevel: z.enum(EXPERIENCE_LEVELS),
  }),
  goals: z.object({
    goals: z.array(z.enum(CATEGORY_SLUGS)).min(1, "Pick at least one goal").max(6),
    hoursPerWeek: z.number().int().min(1).max(60),
    preferredMode: z.enum(COLLABORATION_MODES),
    openToCollaborate: z.boolean().default(true),
  }),
  links: z.object({
    github: url.optional().or(z.literal("")),
    linkedin: url.optional().or(z.literal("")),
    portfolio: url.optional().or(z.literal("")),
    publications: z.array(url).max(10).default([]),
  }),
};

export const onboardingSchema = onboardingSchemas.identity
  .merge(onboardingSchemas.education)
  .merge(onboardingSchemas.skills)
  .merge(onboardingSchemas.goals)
  .merge(onboardingSchemas.links);

export const verificationRequestSchema = z
  .object({
    // A college email OR an uploaded ID — one of the two must be present.
    collegeEmail: emailSchema.optional().or(z.literal("")),
    documentUrl: z.string().url().optional().or(z.literal("")),
    documentPublicId: z.string().optional().or(z.literal("")),
    note: z.string().trim().max(500).optional().or(z.literal("")),
  })
  .refine((data) => Boolean(data.collegeEmail) || Boolean(data.documentUrl), {
    message: "Add your college email or upload your student ID",
    path: ["collegeEmail"],
  });

const roleSchema = z.object({
  title: z.string().trim().min(2, "Name the role").max(80),
  count: z.number().int().min(1).max(10).default(1),
  requiredSkills: z.array(z.string().trim().min(1).max(50)).max(15).default([]),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).default("beginner"),
});

export const collaborationCardSchema = z
  .object({
    title: z.string().trim().min(8, "Give it a clear title").max(120),
    summary: z.string().trim().min(30, "Describe it in a sentence or two").max(300),
    description: z.string().trim().min(50, "Explain the goal properly").max(5000),
    category: z.enum(CATEGORY_SLUGS),
    outcome: z.string().trim().min(10, "What will exist at the end?").max(500),
    roles: z.array(roleSchema).min(1, "Add at least one role").max(8),
    teamSize: z.number().int().min(2).max(20),
    experienceLevel: z.enum(EXPERIENCE_LEVELS),
    hoursPerWeek: z.number().int().min(1).max(60),
    startDate: z.coerce.date().optional(),
    deadline: z.coerce.date().optional(),
    durationWeeks: z.number().int().min(1).max(104).optional(),
    mode: z.enum(COLLABORATION_MODES),
    language: z.enum(LANGUAGES).default("English"),
    location: z.string().trim().max(120).optional().or(z.literal("")),
    isPrivate: z.boolean().default(false),
    compensation: z.enum(COMPENSATION_TYPES).default("unpaid"),
    seriousness: z.enum(SERIOUSNESS_LEVELS).default("committed"),
    applicationQuestions: z
      .array(z.string().trim().min(5).max(200))
      .max(5)
      .default([]),
    links: z.array(url).max(10).default([]),
    ipPreference: z.string().trim().max(500).optional().or(z.literal("")),
  })
  .refine(
    (data) => !data.startDate || !data.deadline || data.deadline > data.startDate,
    { message: "Deadline must be after the start date", path: ["deadline"] },
  )
  .refine((data) => data.mode === "online" || Boolean(data.location), {
    message: "Add a location for offline or hybrid work",
    path: ["location"],
  });

export const applicationSchema = z.object({
  cardId: objectId,
  role: z.string().trim().min(1, "Pick a role").max(80),
  pitch: z.string().trim().min(40, "Write a short pitch").max(1500),
  answers: z
    .array(
      z.object({
        question: z.string().max(200),
        answer: z.string().trim().min(1).max(1000),
      }),
    )
    .max(5)
    .default([]),
  samples: z.array(url).max(5).default([]),
  hoursPerWeek: z.number().int().min(1).max(60),
});

export const invitationSchema = z.object({
  cardId: objectId,
  userId: objectId,
  role: z.string().trim().min(1).max(80),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const taskSchema = z.object({
  projectId: objectId,
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  assigneeId: objectId.optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.coerce.date().optional(),
  milestoneId: objectId.optional(),
});

export const milestoneSchema = z.object({
  projectId: objectId,
  title: z.string().trim().min(3).max(160),
  outcome: z.string().trim().min(5, "What proves this is done?").max(1000),
  dueDate: z.coerce.date(),
  assigneeIds: z.array(objectId).max(20).default([]),
});

export const messageSchema = z.object({
  conversationId: objectId,
  body: z.string().trim().min(1).max(4000),
  replyToId: objectId.optional(),
  attachments: z
    .array(
      z.object({
        url: z.string().url(),
        publicId: z.string(),
        type: z.string().max(60),
        name: z.string().max(200),
      }),
    )
    .max(5)
    .default([]),
});

const ratingScale = z.number().int().min(1).max(5);

export const reviewSchema = z.object({
  projectId: objectId,
  revieweeId: objectId,
  communication: ratingScale,
  reliability: ratingScale,
  quality: ratingScale,
  teamwork: ratingScale,
  knowledge: ratingScale,
  professionalism: ratingScale,
  rolePerformed: z.string().trim().min(2).max(120),
  contribution: z.string().trim().min(20, "Describe what they did").max(1500),
  wouldCollaborateAgain: z.boolean(),
  workIsPublic: z.boolean().default(false),
});

export const reportSchema = z.object({
  reason: z.enum(REPORT_REASONS),
  details: z.string().trim().min(20, "Tell us what happened").max(2000),
  targetType: z.enum(["user", "card", "project", "message", "resource"]),
  targetId: objectId,
  evidenceUrls: z.array(url).max(5).default([]),
});

export const privacySettingsSchema = z.object({
  profileVisibility: z.enum(PROFILE_VISIBILITY).default("verified-students"),
  messagePermission: z.enum(MESSAGE_PERMISSION).default("verified-students"),
  showCollege: z.boolean().default(true),
  showLocation: z.boolean().default(true),
  appearInSearch: z.boolean().default(true),
  discoverableByRecruiters: z.boolean().default(false),
});

export const exploreQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.enum(CATEGORY_SLUGS).optional(),
  skill: z.string().trim().max(50).optional(),
  college: z.string().trim().max(140).optional(),
  mode: z.enum(COLLABORATION_MODES).optional(),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).optional(),
  compensation: z.enum(COMPENSATION_TYPES).optional(),
  language: z.string().trim().max(40).optional(),
  maxHoursPerWeek: z.coerce.number().int().min(1).max(60).optional(),
  sort: z.enum(["match", "recent", "deadline"]).default("match"),
  page: z.coerce.number().int().min(1).max(500).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

/**
 * Parses a request body and returns a uniform result, so route handlers never
 * leak raw Zod errors to the client.
 */
export function parseBody(schema, data) {
  const result = schema.safeParse(data);
  if (result.success) return { data: result.data, errors: null };

  const errors = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}
