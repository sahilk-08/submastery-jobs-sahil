import { Link } from "react-router-dom";

/**
 * Where the data comes from. This footer is the honesty note of the whole site, so the
 * wording matters: nothing is scraped from a job board, and no course or price is invented.
 */
export default function Footer() {
  return (
    <footer className="mt-2.5 border-t border-line bg-white pb-10 pt-[22px]">
      <div className="wrap space-y-1.5">
        <p className="text-[12.5px] text-muted">
          <b className="text-ink">Where the data comes from:</b> public career pages of the companies listed
          (their own applicant-tracking pages, plus Konecranes and Alstom careers). Nothing is taken from
          LinkedIn, Naukri or Indeed.
        </p>
        <p className="text-[12.5px] text-muted">
          Salary appears only where the company published one; it is shown as published. Experience bands are
          the company's own words, normalised.
        </p>
        <p className="text-[12.5px] text-muted">
          Course links go to lp.submastery.com, SubMastery's own course pages. Every job link was opened
          and checked on 21 Dec 2026.
        </p>
        <p className="text-[12.5px] text-muted">
          Demo built for SubMastery, 21 Dec 2026. It does not submit applications and it stores nothing you
          type. <Link to="/courses">All course pages</Link> &middot; <Link to="/">All openings</Link>
        </p>
      </div>
    </footer>
  );
}
