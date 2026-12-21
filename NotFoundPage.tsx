import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";

/** Shown for a URL that does not exist. It offers the two real pages instead of a dead end. */
export default function NotFoundPage() {
  usePageMeta("Page not found - SubMastery jobs demo", "That page does not exist.");

  return (
    <div className="wrap py-12">
      <h1 className="mb-2.5 text-[31px] font-extrabold leading-[1.15] tracking-[-.02em]">Page not found</h1>
      <p className="mb-4 max-w-[60ch] text-[16px] text-muted">
        That address does not exist on this site. The job list and the course pages are here:
      </p>
      <p className="text-[14px]">
        <Link to="/">All openings</Link> &middot; <Link to="/courses">All course pages</Link>
      </p>
    </div>
  );
}
