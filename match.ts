import { COURSES, KEYWORD_PATTERNS, SKILLS } from "../data/courses";
import type { Job, MatchResult, SkillGap } from "../types";

/**
 * The resume match. It runs in the browser: the resume text never leaves the page,
 * there is no server call and nothing is stored.
 *
 * It is deliberately simple. A keyword either appears in the resume or it does not;
 * there is no scoring model, no seniority judgement and no guessing.
 */

/** Below this many words the score is noise, so the dialog asks for more text. */
export const MIN_RESUME_WORDS = 25;

/** Does this keyword appear in the resume text? */
export function hasKeyword(keyword: string, resume: string): boolean {
  const pattern = KEYWORD_PATTERNS[keyword];
  if (!pattern) {
    return resume.toLowerCase().includes(keyword.toLowerCase());
  }
  try {
    return new RegExp(pattern, "i").test(resume);
  } catch {
    // A broken pattern should never break the page: fall back to plain text.
    return resume.toLowerCase().includes(keyword.toLowerCase());
  }
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Check one resume against one job. */
export function matchResume(job: Job, resume: string): MatchResult {
  const have: string[] = [];
  const missing: string[] = [];
  for (const keyword of job.keywords) {
    if (hasKeyword(keyword, resume)) {
      have.push(keyword);
    } else {
      missing.push(keyword);
    }
  }
  const percent = Math.round((have.length / job.keywords.length) * 100);
  return { percent, have, missing };
}

/** Ring colours: green from 70%, amber from 40%, red below that. */
export function scoreTone(percent: number): { background: string; color: string } {
  if (percent >= 70) return { background: "#e9f7ef", color: "#15803d" };
  if (percent >= 40) return { background: "#fdf3e3", color: "#b45309" };
  return { background: "#fdeceb", color: "#b42318" };
}

/** One sentence under the score. */
export function scoreMessage(percent: number): string {
  if (percent >= 70) return "Strong fit for this job on paper.";
  if (percent >= 40) return "Halfway there. The gaps below are the ones to close.";
  return "Early fit. The gaps below are where to start.";
}

/**
 * Group the missing keywords into skills. Only skills that have a SubMastery course are
 * returned: a gap we cannot teach is not a gap we should sell against.
 */
export function skillGaps(missing: string[]): SkillGap[] {
  return SKILLS.map((skill) => ({
    skill,
    hits: skill.keywords.filter((keyword) => missing.includes(keyword)),
  }))
    .filter((gap) => gap.hits.length > 0 && gap.skill.courseKey !== null && COURSES[gap.skill.courseKey])
    .sort((a, b) => b.hits.length - a.hits.length);
}

/** The two biggest gaps, plus any gap with three or more hits, capped at three. */
export function topGaps(gaps: SkillGap[]): SkillGap[] {
  return gaps.filter((gap, index) => index < 2 || gap.hits.length >= 3).slice(0, 3);
}
