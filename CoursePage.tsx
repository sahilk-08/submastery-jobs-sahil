import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import JobMiniCard from "../components/JobMiniCard";
import MatchDialog from "../components/MatchDialog";
import RichText from "../components/RichText";
import { LINKS_CHECKED, TOTAL_JOBS } from "../data/jobs";
import { COURSE_LIST, jobsForCourse, keywordsForCourse, matchedKeywords } from "../lib/catalog";
import { usePageMeta } from "../lib/usePageMeta";
import type { Job } from "../types";
import NotFoundPage from "./NotFoundPage";

/**
 * One course page: /courses/<slug>.
 *
 * The page answers the skill question first (what it is, who it is for, the course link),
 * then shows the openings in the dataset that ask for it. A course with no openings says
 * so and points at the nearest page instead of padding the list.
 */
export default function CoursePage() {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSE_LIST.find((item) => item.slug === slug);
  const [matchJob, setMatchJob] = useState<Job | null>(null);
  const jobsRef = useRef<HTMLElement>(null);

  usePageMeta(course?.metaTitle ?? "", course?.metaDescription ?? "");

  if (!course) return <NotFoundPage />;

  const jobs = jobsForCourse(course.key);
  const keywords = keywordsForCourse(course.key);
  const count = jobs.length;

  const jobsSub =
    count > 0
      ? `${count} of the ${TOTAL_JOBS} openings collected on ${LINKS_CHECKED} match this skill's keywords. Each one opens the company's own posting.`
      : "Nothing to list here yet, and the page says so rather than padding it.";

  const ghostLabel = count > 0 ? `See the ${count} matching jobs` : "See all openings";

  return (
    <div className="wrap">
      <p className="crumbs">
        <Link to="/">Jobs</Link> / <Link to="/courses">Courses</Link> / {course.shortName}
      </p>

      <header className="pb-1.5 pt-3.5">
        <h1 className="mb-2.5 text-[28px] font-extrabold leading-[1.18] tracking-[-.02em]">{course.h1}</h1>
        <p className="mb-4 max-w-[64ch] text-[16px] text-muted">{course.lead}</p>
        <div className="flex flex-wrap gap-2">
          <span className="stat">
            <b>{count}</b> matching openings
          </span>
          <span className="stat">{course.title}</span>
          <span className="stat">Links checked {LINKS_CHECKED}</span>
        </div>
      </header>

      <section className="panel">
        <h2>What the skill is</h2>
        {course.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>
            <RichText text={paragraph} />
          </p>
        ))}
        <p className="fine">
          <b>Who it is for:</b> {course.audience}
        </p>
      </section>

      <div className="cta">
        <div className="text-[15px] font-bold">{course.title}</div>
        <div className="mt-0.5 text-[13px] text-[#12325f]">
          {course.hours} &middot; {course.note}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <a className="btn btn-primary" href={course.courseUrl} target="_blank" rel="noopener">
            See the course on SubMastery {"\u2197"}
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => jobsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            {ghostLabel}
          </button>
        </div>
      </div>

      <section id="jobs" ref={jobsRef} className="panel scroll-mt-4">
        <h2>{course.jobsHeading}</h2>
        <p>{jobsSub}</p>

        {count > 0 ? (
          <div className="joblist">
            {jobs.map((job) => (
              <JobMiniCard
                key={job.id}
                job={job}
                matchedOn={matchedKeywords(job, keywords)}
                onCheckMatch={setMatchJob}
              />
            ))}
          </div>
        ) : (
          <div className="emptybox">
            <b>{course.emptyTitle}</b>
            <br />
            {course.emptyText}
          </div>
        )}
      </section>

      <section className="panel">
        <h2>What the job ads ask for</h2>
        <div className="kwlinks">
          {keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
        {keywords.length === 0 ? (
          <div className="mt-2 text-[12px] text-muted">
            No keyword to list yet: no opening in this dataset asks for {course.shortName}.
          </div>
        ) : null}
        <p className="fine">
          These are the keywords this page matches on, taken from the postings themselves. A resume check on any
          job above shows which of them you already have.
        </p>
      </section>

      {course.nearer ? (
        <section className="panel">
          <h2>Nearer course page</h2>
          <p>
            The openings in this dataset are closer to{" "}
            <Link to={`/courses/${course.nearer.slug}`}>{course.nearer.label}</Link>. That page lists the jobs
            that do ask for it.
          </p>
        </section>
      ) : null}

      <p className="my-4 text-[12px] text-muted">
        <Link to="/courses">All course pages</Link> &middot; <Link to="/">All {TOTAL_JOBS} openings</Link>
      </p>

      <MatchDialog job={matchJob} onClose={() => setMatchJob(null)} />
    </div>
  );
}
