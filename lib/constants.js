/**
 * Shared domain vocabulary. Models, validation and UI all read from here so a
 * status string can never drift between the database and the interface.
 */

export const USER_ROLES = ["student", "mentor", "recruiter", "admin", "moderator"];

export const VERIFICATION_STATUS = [
  "unverified",
  "pending",
  "verified",
  "rejected",
  "expired",
];

export const EXPERIENCE_LEVELS = ["beginner", "intermediate", "advanced"];

export const COLLABORATION_MODES = ["online", "offline", "hybrid"];

export const COMPENSATION_TYPES = ["unpaid", "paid", "prize-sharing", "volunteer"];

export const SERIOUSNESS_LEVELS = ["casual", "committed", "intense"];

export const CATEGORIES = [
  { slug: "research", label: "Research", description: "Papers, lab work, literature reviews" },
  { slug: "hackathon", label: "Hackathons", description: "Short-format competitive builds" },
  { slug: "exam-prep", label: "Exam preparation", description: "GATE, CAT, UPSC, semesters" },
  { slug: "portfolio-project", label: "Portfolio projects", description: "Ship something real together" },
  { slug: "startup", label: "Startups", description: "Early ideas looking for founders" },
  { slug: "coding", label: "Coding projects", description: "Open source and side projects" },
  { slug: "design", label: "Design projects", description: "UI/UX, branding, illustration" },
  { slug: "writing", label: "Writing & blogging", description: "Books, blogs, technical writing" },
  { slug: "competitions", label: "Debate & competitions", description: "Case comps, MUNs, debates" },
  { slug: "language", label: "Language learning", description: "Practice partners and exchanges" },
  { slug: "accountability", label: "Accountability partners", description: "Daily check-ins and streaks" },
  { slug: "esports", label: "Gaming & esports", description: "Teams for college tournaments" },
];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

export const CARD_STATUS = [
  "draft",
  "published",
  "recruiting",
  "team-formed",
  "in-progress",
  "paused",
  "completed",
  "cancelled",
];

export const APPLICATION_STATUS = [
  "submitted",
  "viewed",
  "shortlisted",
  "interview-requested",
  "accepted",
  "rejected",
  "withdrawn",
];

export const INVITATION_STATUS = ["sent", "viewed", "accepted", "declined", "expired"];

export const PROJECT_STATUS = ["active", "paused", "completed", "abandoned", "cancelled"];

export const PROJECT_MEMBER_ROLES = ["owner", "co-owner", "member", "mentor"];

export const MEMBER_STATUS = ["active", "left", "removed", "replaced"];

export const TASK_STATUS = ["todo", "in-progress", "in-review", "done"];

export const TASK_PRIORITY = ["low", "medium", "high"];

export const MILESTONE_STATUS = [
  "planned",
  "in-progress",
  "submitted",
  "approved",
  "missed",
];

export const CONVERSATION_TYPES = ["direct", "project"];

/**
 * Reliability is event-sourced: the score is recomputed from these, never
 * incremented in place, so it can always be explained and appealed.
 */
export const RELIABILITY_EVENTS = {
  "milestone-completed-on-time": 6,
  "milestone-completed-late": 2,
  "milestone-missed": -6,
  "project-completed": 12,
  "project-abandoned": -15,
  "meeting-attended": 2,
  "meeting-no-show": -5,
  "positive-review": 5,
  "negative-review": -5,
  "repeat-collaboration": 4,
  "moderation-warning": -10,
  "moderation-suspension": -25,
};

export const RELIABILITY_EVENT_TYPES = Object.keys(RELIABILITY_EVENTS);

export const RELIABILITY_BASELINE = 60;

export const REPORT_REASONS = [
  "harassment",
  "spam",
  "scam",
  "academic-dishonesty",
  "impersonation",
  "inappropriate-content",
  "no-show",
  "copyright",
  "other",
];

export const REPORT_STATUS = ["open", "investigating", "resolved", "dismissed"];

export const MODERATION_ACTIONS = [
  "warn",
  "restrict-messaging",
  "suspend",
  "ban",
  "remove-content",
  "reject-verification",
  "approve-verification",
  "resolve-report",
  "dismiss-report",
  "restore-content",
];

export const NOTIFICATION_TYPES = [
  "application-received",
  "application-status",
  "invitation-received",
  "message",
  "meeting-upcoming",
  "task-assigned",
  "milestone-due",
  "milestone-missed",
  "review-request",
  "verification-update",
  "report-update",
  "recommendation",
];

export const PROFILE_VISIBILITY = ["public", "verified-students", "private"];

export const MESSAGE_PERMISSION = ["everyone", "verified-students", "collaborators-only"];

/** Weighted factors behind the match score. Must sum to 1. */
export const MATCH_WEIGHTS = {
  skills: 0.3,
  interests: 0.15,
  availability: 0.15,
  experience: 0.1,
  languageLocation: 0.1,
  reliability: 0.15,
  history: 0.05,
};

export const LANGUAGES = [
  "English",
  "Hindi",
  "Bengali",
  "Marathi",
  "Telugu",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Urdu",
  "Assamese",
];

/** Seed list for the skills picker; users may add their own. */
export const SUGGESTED_SKILLS = [
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "Machine Learning",
  "Deep Learning",
  "Data Analysis",
  "Statistics",
  "Research Methodology",
  "Academic Writing",
  "LaTeX",
  "UI Design",
  "UX Research",
  "Figma",
  "Illustration",
  "Video Editing",
  "Content Writing",
  "Technical Writing",
  "Public Speaking",
  "Product Management",
  "Business Strategy",
  "Finance",
  "Marketing",
  "Android",
  "iOS",
  "DevOps",
  "Databases",
  "Embedded Systems",
  "Robotics",
  "Biotechnology",
  "Chemistry",
  "Physics",
];

export const SUGGESTED_INTERESTS = [
  "AI in healthcare",
  "Climate tech",
  "Fintech",
  "EdTech",
  "Open source",
  "Space & astronomy",
  "Renewable energy",
  "Cybersecurity",
  "Game development",
  "Social impact",
  "Consumer apps",
  "Hardware",
];
