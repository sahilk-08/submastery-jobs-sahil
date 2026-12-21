import { Link } from "react-router-dom";
import { COURSES } from "../data/courses";
import { familyClass, formatPosted } from "../lib/format";
import type { Job } from "../types";

interface Props {
  job: Job;
  onCheckMatch: (job: Job) => void;
}

/**
 * One opening in the main list: who is hiring, what it pays, the three-line snippet,
 * the course page for the skills it wants, and the two actions.
 */
export default function JobCard({ job, onCheckMatch }: Props) {
  const course = job.courseKey ? COURSES[job.courseKey] : null;

  return (
    <article className="job">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className={`fam ${familyClass(job.family)}`}>{job.family}</span>
        {job.posted ? <span className="text-[11.5px] text-muted">Posted {formatPosted(job.posted)}</span> : null}
      </div>

      <h3 className="mb-[3px] text-[16.5px] leading-[1.3] tracking-[-.01em]">{job.title}</h3>

      <p className="mb-2 text-[13.5px] text-muted">
        <b className="font-semibold text-ink">{job.company}</b>
        {job.city ? <> &middot; {job.city}</> : null}
      </p>

      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {job.experience ? <span className="tag">{job.experience}</span> : null}
        {job.salary ? <span className="tag tag-sal">{job.salary}</span> : <span className="tag">Salary not published</span>}
        <span className="tag">{job.keywords.length} skill keywords</span>
      </div>

      <p className="snip">{job.description}</p>

      {course ? (
        <Link to={`/courses/${course.slug}`} className="mt-[9px] inline-block text-[13px] font-semibold">
          Missing skills? See the {course.shortName} course page &rarr;
        </Link>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <a className="btn btn-apply" href={job.url} target="_blank" rel="noopener">
          Apply on company site {"\u2197"}
        </a>
        <button type="button" className="btn btn-match" onClick={() => onCheckMatch(job)}>
          Check my match
        </button>
      </div>
    </article>
  );
}
