import { Link } from "react-router-dom";

interface Props {
  to: string;
  title: string;
  /** The line under the title. Empty for a course with no skill group yet. */
  meta: string;
  /** "39 matching openings ->" or "none in this dataset ->". */
  countLabel: string;
  /** True when the count is zero, which greys the label out. */
  none: boolean;
}

/** One course in a grid of courses: title, what it covers, how many openings ask for it. */
export default function CourseCard({ to, title, meta, countLabel, none }: Props) {
  return (
    <Link to={to} className="ccard">
      <div>
        <div className="text-[14.5px] font-semibold leading-[1.3]">{title}</div>
        {meta ? <div className="mt-0.5 text-[12.5px] text-muted">{meta}</div> : null}
      </div>
      <div
        className={
          none
            ? "whitespace-nowrap text-[12.5px] text-muted"
            : "whitespace-nowrap text-[12.5px] font-semibold text-accent"
        }
      >
        {countLabel}
      </div>
    </Link>
  );
}
