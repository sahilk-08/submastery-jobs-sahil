import type { Job } from "../types";

interface Props {
  job: Job;
  /** The keywords of this job that the course page matches on. */
  matchedOn: string[];
  onCheckMatch: (job: Job) => void;
}

/** A compact job row, used on course pages where the job list is secondary to the course. */
export default function JobMiniCard({ job, matchedOn, onCheckMatch }: Props) {
  return (
    <article className="jobmini">
      <h3>
        <a href={job.url} target="_blank" rel="noopener">
          {job.title}
        </a>
      </h3>

      <p className="co">
        <b className="font-semibold text-ink">{job.company}</b>
        {job.city ? <> &middot; {job.city}</> : null}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {job.experience ? <span className="tag">{job.experience}</span> : null}
        {job.salary ? <span className="tag tag-sal">{job.salary}</span> : <span className="tag">Salary not published</span>}
        <span className="tag">{job.family}</span>
      </div>

      <div className="mkw">Matched on: {matchedOn.join(", ")}</div>

      <div className="mt-[9px] flex flex-wrap gap-2">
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
