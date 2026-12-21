/**
 * The shapes of the data. Keeping them in one file means the editor tells you when a
 * field is misspelled, instead of the page going quietly blank.
 */

/** The five role types the job list filters by. */
export type JobFamily = "Production" | "Quality" | "Maintenance" | "Supply chain";

/** One id per course page. */
export type CourseKey =
  | "iso9001ia"
  | "coretools"
  | "iatfia"
  | "lssyb"
  | "iso45001ia"
  | "iso14001ia"
  | "iso22000ia";

/** One opening, exactly as it sits on the company's own careers page. */
export interface Job {
  id: string;
  title: string;
  company: string;
  city: string;
  /** The company's own words, lightly normalised ("0 - 1", "Above 2 Years"). */
  experience: string;
  /** Lower bound of experience in years, for the filter. null when the ad did not say. */
  expLow: number | null;
  salary: string;
  family: JobFamily;
  /** The keywords this posting asks for. The resume match compares against this list. */
  keywords: string[];
  url: string;
  /** ISO date, "2026-12-15". */
  posted: string;
  description: string;
  /** Which course page the card links to under "Missing skills?". */
  courseKey: CourseKey | null;
}

/** One course page: everything that is printed on /courses/<slug>. */
export interface Course {
  key: CourseKey;
  /** URL segment: /courses/<slug>. */
  slug: string;
  /** Short label used in links and chips ("ISO 9001"). */
  shortName: string;
  /** The course's own title ("ISO 9001:2026 Internal Auditor"). */
  title: string;
  hours: string;
  note: string;
  /** The SubMastery course page on lp.submastery.com. */
  courseUrl: string;
  h1: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  /** Body paragraphs. **double stars** mark bold text. */
  intro: string[];
  /** The "Who it is for" sentence. */
  audience: string;
  jobsHeading: string;
  /** Only set for a course that no opening in the dataset asks for. */
  emptyTitle?: string;
  emptyText?: string;
  /** Only set for a course with no openings: the page that fits better. */
  nearer?: { label: string; slug: string };
}

/**
 * A skill group: the keywords that mean the same thing to an employer, bundled so the
 * match result can say "learn this" instead of listing eight loose keywords.
 */
export interface SkillGroup {
  name: string;
  keywords: string[];
  /** null = SubMastery has no course for this skill, and the page says so. */
  courseKey: CourseKey | null;
  why: string;
}

/** The result of checking one resume against one job. */
export interface MatchResult {
  percent: number;
  have: string[];
  missing: string[];
}

/** A skill group that showed up in the missing list. */
export interface SkillGap {
  skill: SkillGroup;
  hits: string[];
}
