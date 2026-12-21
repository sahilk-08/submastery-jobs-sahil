import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import { LINKS_CHECKED, TOTAL_JOBS } from "../data/jobs";
import { courseKeywordLine, coursesByOpenings, indexCountLabel } from "../lib/catalog";
import { usePageMeta } from "../lib/usePageMeta";

/** The grey line under a course title on this page: its keywords, plus a note when it has no jobs. */
function cardMeta(key: Parameters<typeof courseKeywordLine>[0], count: number): string {
  const line = courseKeywordLine(key);
  if (count > 0) return line;
  const note = "No opening in this dataset asks for it yet";
  // A course with no keyword list would otherwise show a stray separator in front of the note.
  return line ? `${line}  \u00b7  ${note}` : note;
}

/** /courses - the index of the 7 course pages. */
export default function CoursesIndexPage() {
  usePageMeta(
    "SubMastery course pages, matched to real manufacturing jobs",
    "One page per SubMastery course topic, each listing the manufacturing openings in the dataset that ask for that skill.",
  );

  const courses = coursesByOpenings();

  return (
    <div className="wrap">
      <p className="crumbs">
        <Link to="/">Jobs</Link> / Courses
      </p>

      <header className="pb-1.5 pt-3.5">
        <h1 className="mb-2.5 text-[31px] font-extrabold leading-[1.15] tracking-[-.02em] md:text-[40px]">
          SubMastery courses, matched to real job openings
        </h1>
        <p className="mb-4 max-w-[64ch] text-[16px] text-muted">
          One page per course topic. Each page says what the skill is in plain words, lists the openings in this
          dataset that ask for it, and links to the SubMastery course. No course, price or link here is
          invented: the course links are SubMastery's own pages.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="stat">
            <b>{courses.length}</b> course pages
          </span>
          <span className="stat">
            <b>{TOTAL_JOBS}</b> openings
          </span>
          <span className="stat">Links checked {LINKS_CHECKED}</span>
        </div>
      </header>

      <section className="panel">
        <h2>How a course page is built</h2>
        <p>
          A job seeker searches a skill ("ISO 9001 training", "IATF 16949 course"). The
          page they land on answers the skill question and also shows live openings that ask for it, so the same
          page serves both kinds of visitor: the one looking for a job and the one looking for training.
        </p>
        <p>
          Where a course has no matching opening in this dataset, the page says so instead of padding the list.
        </p>
      </section>

      <div className="cgrid md:grid-cols-2">
        {courses.map(({ course, count }) => (
          <CourseCard
            key={course.key}
            to={`/courses/${course.slug}`}
            title={course.title}
            meta={cardMeta(course.key, count)}
            countLabel={indexCountLabel(count)}
            none={count === 0}
          />
        ))}
      </div>

      <p className="my-4 text-[12px] text-muted">
        <Link to="/">Back to all {TOTAL_JOBS} openings &rarr;</Link>
      </p>
    </div>
  );
}
