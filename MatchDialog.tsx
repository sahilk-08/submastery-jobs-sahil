import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { COURSES } from "../data/courses";
import { SAMPLE_FRESHER, SAMPLE_THREE_YEARS } from "../data/samples";
import { courseForKeyword } from "../lib/catalog";
import {
  countWords,
  MIN_RESUME_WORDS,
  matchResume,
  scoreMessage,
  scoreTone,
  skillGaps,
  topGaps,
} from "../lib/match";
import type { Job, MatchResult } from "../types";

interface Props {
  /** The job being checked. null keeps the dialog closed. */
  job: Job | null;
  onClose: () => void;
}

/**
 * The "Check my match" dialog.
 *
 * Everything happens in the browser: the resume is only held in this component's state,
 * it is never sent anywhere and it disappears when the dialog closes.
 */
export default function MatchDialog({ job, onClose }: Props) {
  const [resume, setResume] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);
  const [tooShort, setTooShort] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Every new job starts with an empty box.
  useEffect(() => {
    if (!job) return;
    setResume("");
    setResult(null);
    setTooShort(false);
    const focusTimer = window.setTimeout(() => textareaRef.current?.focus(), 50);
    return () => window.clearTimeout(focusTimer);
  }, [job]);

  // Escape closes it, and the page behind it does not scroll while it is open.
  useEffect(() => {
    if (!job) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [job, onClose]);

  if (!job) return null;

  const runMatch = () => {
    if (countWords(resume.trim()) < MIN_RESUME_WORDS) {
      setTooShort(true);
      setResult(null);
      return;
    }
    setTooShort(false);
    setResult(matchResume(job, resume));
  };

  const tone = result ? scoreTone(result.percent) : null;
  const gaps = result ? skillGaps(result.missing) : [];
  const shownGaps = topGaps(gaps);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(10,18,32,.5)] md:items-center md:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-[640px] overflow-auto rounded-t-2xl bg-white px-4 pb-[26px] pt-[18px] md:rounded-2xl md:p-[22px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="float-right h-8 w-8 rounded-full border-0 bg-[#f1f3f8] text-[18px] leading-none text-muted"
        >
          &times;
        </button>

        <h3 id="match-title" className="mb-0.5 pr-10 text-[19px] tracking-[-.01em]">
          {job.title}
        </h3>
        <p className="mb-3.5 text-[13.5px] text-muted">
          {job.company}
          {job.city ? ` \u00b7 ${job.city}` : ""}
          {job.experience ? ` \u00b7 ${job.experience}` : ""}
        </p>

        <textarea
          ref={textareaRef}
          value={resume}
          onChange={(event) => setResume(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) runMatch();
          }}
          placeholder="Paste your resume text here (education, skills, internships, projects). Two or three sentences is enough to start."
          className="min-h-[130px] w-full resize-y rounded-[10px] border border-line p-[11px] text-[14px] leading-normal"
        />

        <div className="mt-2.5 flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary min-w-[140px] flex-1" onClick={runMatch}>
            Show my match
          </button>
          <button
            type="button"
            className="btn btn-ghost min-w-[140px] flex-1"
            onClick={() => setResume(SAMPLE_FRESHER)}
          >
            Use sample: fresher
          </button>
          <button
            type="button"
            className="btn btn-ghost min-w-[140px] flex-1"
            onClick={() => setResume(SAMPLE_THREE_YEARS)}
          >
            Use sample: 3 years
          </button>
        </div>

        <p className="mt-2.5 text-[12.5px] text-muted">This job looks for: {job.keywords.join(", ")}.</p>

        {tooShort ? (
          <p className="mt-2.5 text-[12.5px] text-muted">
            Paste a bit more &mdash; at least {MIN_RESUME_WORDS} words &mdash; so the score means something.
          </p>
        ) : null}

        {result && tone ? (
          <div>
            <div className="score">
              <div className="ring" style={{ background: tone.background, color: tone.color }}>
                {result.percent}%<span>match</span>
              </div>
              <div className="text-[13.5px] text-muted">
                <b className="mb-0.5 block text-[14.5px] text-ink">
                  {result.have.length} of {job.keywords.length} keywords found
                </b>
                {scoreMessage(result.percent)}
              </div>
            </div>

            {result.have.length > 0 ? (
              <div className="mt-3">
                <h4 className="mb-1.5 text-[12px] uppercase tracking-[.06em] text-muted">You already have</h4>
                <div className="kws">
                  {result.have.map((keyword) => (
                    <span key={keyword} className="kw kw-have">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {result.missing.length > 0 ? (
              <div className="mt-3">
                <h4 className="mb-1.5 text-[12px] uppercase tracking-[.06em] text-muted">Missing for this job</h4>
                <div className="kws">
                  {result.missing.map((keyword) => {
                    const course = courseForKeyword(keyword);
                    return course ? (
                      <Link
                        key={keyword}
                        to={`/courses/${course.slug}`}
                        title="Open the course page for this skill"
                        className="kw kw-miss border-b border-dotted border-current"
                      >
                        {keyword}
                      </Link>
                    ) : (
                      <span key={keyword} className="kw kw-miss">
                        {keyword}
                      </span>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {shownGaps.length > 0 ? (
              <div className="mt-4 border-t border-line pt-3.5">
                <h4 className="mb-1 text-[15px]">Close the gap with a SubMastery course</h4>
                <p className="mb-2.5 text-[13px] text-muted">
                  Grouped from the missing keywords above. Each skill has its own page with the jobs that ask
                  for it.
                </p>

                {shownGaps.map((gap) => {
                  const course = gap.skill.courseKey ? COURSES[gap.skill.courseKey] : null;
                  if (!course) return null;
                  return (
                    <div key={gap.skill.name} className="course-gap">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-[.05em] text-accent">
                          {gap.skill.name}
                        </div>
                        <div className="text-[14px] font-semibold leading-[1.3]">{course.title}</div>
                        <div className="mt-0.5 text-[12.5px] text-muted">
                          {course.hours} &middot; {course.note}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 whitespace-nowrap">
                        <Link to={`/courses/${course.slug}`} className="text-[13px] font-bold">
                          Course page &rarr;
                        </Link>
                        <a
                          href={course.courseUrl}
                          target="_blank"
                          rel="noopener"
                          className="text-[13px] font-bold"
                        >
                          View course {"\u2197"}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : result.missing.length > 0 ? (
              <p className="mt-3 text-[12px] text-muted">
                SubMastery has no course for {result.missing.join(", ")} &mdash; these are hands-on skills
                learnt on the shop floor, so the course block stays empty for this job.
              </p>
            ) : (
              <p className="mt-3 text-[12px] text-muted">
                Your resume covers every keyword this posting asks for.
              </p>
            )}

            <p className="mt-3 text-[12px] text-muted">
              Score is a keyword overlap against this one job posting. It does not judge your experience level
              or your interview chances.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
