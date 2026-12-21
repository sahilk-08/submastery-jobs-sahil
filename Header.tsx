import { Link, NavLink } from "react-router-dom";

/** Top bar: brand, the two sections, and the way back to the main site. */
export default function Header() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "font-bold text-ink hover:no-underline" : "text-muted hover:no-underline";

  return (
    <header className="border-b border-line bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5 min-[681px]:h-14 min-[681px]:flex-nowrap min-[681px]:py-0">
        <Link
          to="/"
          className="flex items-center gap-2 text-[15px] font-bold tracking-[-.01em] text-ink hover:no-underline"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-accent" />
          SubMastery
          <span className="rounded-full bg-accent-soft px-2 py-[3px] text-[11px] font-bold uppercase tracking-[.08em] text-accent">
            Demo
          </span>
        </Link>

        <nav className="flex items-center gap-3 text-[13px] min-[681px]:gap-[14px] min-[681px]:text-[14px]">
          <NavLink to="/" end className={navClass}>
            Jobs
          </NavLink>
          <NavLink to="/courses" className={navClass}>
            Courses
          </NavLink>
          <a
            href="https://www.submastery.com"
            target="_blank"
            rel="noopener"
            className="hidden text-muted hover:no-underline min-[431px]:inline"
          >
            submastery.com {"\u2197"}
          </a>
        </nav>
      </div>
    </header>
  );
}
