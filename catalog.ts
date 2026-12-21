import { COURSES, COURSE_ORDER, SKILLS } from "../data/courses";
import { JOBS } from "../data/jobs";
import type { Course, CourseKey, Job, SkillGroup } from "../types";

/**
 * Reads on top of the data: which jobs belong to a course page, what a course card says.
 * Nothing here is stored twice; it is all worked out from data/jobs.ts and data/courses.ts.
 */

/** The 7 courses, in the order the demo lists them. */
export const COURSE_LIST: Course[] = COURSE_ORDER.map((key) => COURSES[key]);

/** The skill groups that point at this course. */
export function skillsForCourse(key: CourseKey): SkillGroup[] {
  return SKILLS.filter((skill) => skill.courseKey === key);
}

/** Every keyword this course page matches on, in a stable order. */
export function keywordsForCourse(key: CourseKey): string[] {
  const seen = new Set<string>();
  const list: string[] = [];
  for (const skill of skillsForCourse(key)) {
    for (const keyword of skill.keywords) {
      if (!seen.has(keyword)) {
        seen.add(keyword);
        list.push(keyword);
      }
    }
  }
  return list;
}

/** The keywords of one job that this course page counts as a match. */
export function matchedKeywords(job: Job, courseKeywords: string[]): string[] {
  return job.keywords.filter((keyword) => courseKeywords.includes(keyword));
}

/**
 * The openings listed on a course page: every job that asks for at least one of the
 * course's keywords. The jobs that match more of them come first, then the newest.
 */
export function jobsForCourse(key: CourseKey): Job[] {
  const keywords = keywordsForCourse(key);
  return JOBS.filter((job) => matchedKeywords(job, keywords).length > 0).sort((a, b) => {
    const byMatch = matchedKeywords(b, keywords).length - matchedKeywords(a, keywords).length;
    if (byMatch !== 0) return byMatch;
    if (a.posted !== b.posted) return b.posted.localeCompare(a.posted);
    return a.company.localeCompare(b.company);
  });
}

/** The grey line under a course title on the jobs page: the skills it covers. */
export function courseSkillNames(key: CourseKey): string {
  return skillsForCourse(key)
    .map((skill) => skill.name)
    .join(" \u00b7 ");
}

/** The first six keywords, for the courses index card. */
export function courseKeywordLine(key: CourseKey): string {
  return keywordsForCourse(key).slice(0, 6).join(", ");
}

/** Jobs page card: "39 matching openings ->" or "none in this dataset ->". */
export function homeCountLabel(count: number): string {
  return count > 0 ? `${count} matching openings \u2192` : "none in this dataset \u2192";
}

/** Courses index card: "39 jobs ->" or "no openings yet ->". */
export function indexCountLabel(count: number): string {
  return count > 0 ? `${count} jobs \u2192` : "no openings yet \u2192";
}

/**
 * The courses grid, biggest first. A course with no openings sinks to the bottom
 * instead of being hidden: the page still has a job to do for someone searching the skill.
 */
export function coursesByOpenings(): { course: Course; count: number }[] {
  return COURSE_LIST.map((course) => ({ course, count: jobsForCourse(course.key).length })).sort(
    (a, b) => b.count - a.count,
  );
}

/** The course page that teaches this keyword, when one exists. */
export function courseForKeyword(keyword: string): Course | null {
  const skill = SKILLS.find((item) => item.courseKey !== null && item.keywords.includes(keyword));
  if (!skill || !skill.courseKey) return null;
  return COURSES[skill.courseKey];
}
