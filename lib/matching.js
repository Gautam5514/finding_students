import { EXPERIENCE_LEVELS, MATCH_WEIGHTS, RELIABILITY_BASELINE } from "@/lib/constants";

const LEVEL_INDEX = Object.fromEntries(
  EXPERIENCE_LEVELS.map((level, index) => [level, index]),
);

function normalise(value) {
  return String(value ?? "").trim().toLowerCase();
}

function overlap(a = [], b = []) {
  const set = new Set(a.map(normalise));
  return b.filter((item) => set.has(normalise(item)));
}

/**
 * Scores how well a student fits a Collaboration Card.
 *
 * Every factor returns 0–1 and is combined with the weights in constants.js.
 * The reasons are the point: a student should see "you have 4 of 5 required
 * skills", never an unexplained percentage.
 */
export function scoreMatch(profile, card) {
  if (!profile || !card) return { score: 0, breakdown: {}, reasons: [] };

  const reasons = [];
  const breakdown = {};

  // --- Skills: how much of what the card asks for the student actually has.
  const required = [...new Set((card.roles ?? []).flatMap((role) => role.requiredSkills ?? []))];
  const owned = (profile.skills ?? []).map((skill) => skill.name);
  const matchedSkills = overlap(owned, required);

  breakdown.skills = required.length ? matchedSkills.length / required.length : 0.5;
  if (required.length && matchedSkills.length) {
    reasons.push(
      `You have ${matchedSkills.length} of ${required.length} required skills (${matchedSkills.slice(0, 3).join(", ")}).`,
    );
  }

  // --- Interests and goals.
  const sharedInterests = overlap(profile.interests ?? [], card.interests ?? []);
  const goalMatch = (profile.goals ?? []).includes(card.category);
  breakdown.interests = Math.min(
    1,
    (goalMatch ? 0.7 : 0) + Math.min(sharedInterests.length, 3) * 0.1,
  );
  if (goalMatch) reasons.push(`You're looking for ${card.category} work.`);
  if (sharedInterests.length) {
    reasons.push(`Shared interest in ${sharedInterests.slice(0, 2).join(" and ")}.`);
  }

  // --- Availability: can the student give the hours the card needs?
  const have = profile.hoursPerWeek ?? 0;
  const need = card.hoursPerWeek ?? 0;
  if (!need) {
    breakdown.availability = 0.5;
  } else if (have >= need) {
    breakdown.availability = 1;
    reasons.push(`Your ${have} hrs/week covers the ${need} hrs this needs.`);
  } else {
    breakdown.availability = Math.max(0, have / need);
    reasons.push(`This needs ${need} hrs/week; you've listed ${have}.`);
  }

  // --- Experience: one level either side is fine, further apart is not.
  const studentLevel = LEVEL_INDEX[profile.experienceLevel] ?? 0;
  const cardLevel = LEVEL_INDEX[card.experienceLevel] ?? 0;
  const gap = Math.abs(studentLevel - cardLevel);
  breakdown.experience = gap === 0 ? 1 : gap === 1 ? 0.6 : 0.2;

  // --- Language and location.
  const languageMatch = (profile.languages ?? []).some(
    (language) => normalise(language) === normalise(card.language),
  );
  const remote = card.mode === "online";
  const sameCity =
    Boolean(card.location) && normalise(profile.city) === normalise(card.location);
  breakdown.languageLocation = Math.min(
    1,
    (languageMatch ? 0.6 : 0.2) + (remote || sameCity ? 0.4 : 0),
  );
  if (!remote && sameCity) reasons.push(`Both of you are in ${profile.city}.`);

  // --- Reliability, relative to the starting score everyone gets.
  const reliability = profile.reliabilityScore ?? RELIABILITY_BASELINE;
  breakdown.reliability = Math.max(0, Math.min(1, reliability / 100));

  // --- Prior collaboration relevance.
  breakdown.history = Math.min(1, (profile.stats?.projectsCompleted ?? 0) / 3);
  if ((profile.stats?.projectsCompleted ?? 0) > 0) {
    reasons.push(
      `You've finished ${profile.stats.projectsCompleted} project(s) on Finding.`,
    );
  }

  const score = Object.entries(MATCH_WEIGHTS).reduce(
    (total, [factor, weight]) => total + (breakdown[factor] ?? 0) * weight,
    0,
  );

  return {
    score: Math.round(score * 100),
    breakdown: Object.fromEntries(
      Object.entries(breakdown).map(([key, value]) => [key, Math.round(value * 100)]),
    ),
    reasons: reasons.slice(0, 4),
  };
}

/** Sorts cards by fit, keeping the reasons alongside each one. */
export function rankCards(profile, cards) {
  return cards
    .map((card) => ({ card, ...scoreMatch(profile, card) }))
    .sort((a, b) => b.score - a.score);
}
