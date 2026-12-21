import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import Filters, { INITIAL_FILTERS, type FilterState } from "../components/Filters";
import JobCard from "../components/JobCard";
import MatchDialog from "../components/MatchDialog";
import { JOBS, LINKS_CHECKED, TOTAL_COMPANIES, TOTAL_JOBS } from "../data/jobs";
import { courseSkillNames, coursesByOpenings, homeCountLabel } from "../lib/catalog";
import { usePageMeta } from "../lib/usePageMeta";
import type { Job } from "../types";

/** Every city that has at least one opening, A to Z. */
const CITIES = Array.from(new Set(JOBS.map((job) => job.city).filter(Boolean))).sort((a, b) =>
  a.localeCompare(b),
);

/** Does the job fit the chosen experience band? */
function matchesExperience(job: Job, experience: string): boolean {
  if (experience === "All") return true;
  if (job.expLow === null) return false;
  const [low, high] = experience.split("-").map(Number);
  return job.expLow >= low && job.expLow < high;
}

/** Search + the three dropdowns + the sort order, in one place. */
function filterJobs(filters: FilterState): Job[] {
  const query = filters.query.trim().toLowerCase();

  const rows = JOBS.filter((job) => {
    if (filters.family !== "All" && job.family !== filters.family) return false;
    if (filters.city !== "All" && job.city !== filters.city) return false;
    if (!matchesExperience(job, filters.experience)) return false;
    if (query) {
      const haystack = `${job.title} ${job.company} ${job.city} ${job.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (filters.sort === "newest") {
    return [...rows].sort((a, b) => b.posted.localeCompare(a.posted));
  }
  if (filters.sort === "salary") {
    // Jobs that published a salary first; everything else keeps its order.
    return [...rows].sort((a, b) => Number(Boolean(b.salary)) - Number(Boolean(a.salary)));
  }
  return rows;
}

/** The home page: all 57 openings, the filters, and the way into the course pages. */
export default function JobsPage() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [matchJob, setMatchJob] = useState<Job | null>(null);

  usePageMeta(
    "Manufacturing jobs, one page - SubMastery demo",
    "Real manufacturing openings from company career pages, a resume match score, and the SubMastery course that closes each gap.",
  );

  const rows = useMemo(() => filterJobs(filters), [filters]);
  const courses = coursesByOpenings();

  const updateFilters = (patch: Partial<FilterState>) => {
    setFilters((current) => ({ ...current, ...patch }));
  };

  return (
    <div className="wrap">
      <header className="pb-2 pt-7 md:pb-2.5 md:pt-10">
        <h1 className="mb-2.5 text-[31px] font-extrabold leading-[1.15] tracking-[-.02em] md:text-[40px]">
          Manufacturing jobs, one page.
        </h1>
        <p className="mb-4 max-w-[62ch] text-[16px] text-muted">
          Production, quality, maintenance and supply-chain openings from company career pages, with a resume
          match score and the SubMastery course that closes each gap.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="stat">
            <b>{TOTAL_JOBS}</b> openings
          </span>
          <span className="stat">
            <b>{TOTAL_COMPANIES}</b> companies
          </span>
          <span className="stat">
            <b>{CITIES.length}</b> cities
          </span>
          <span className="stat">Links checked {LINKS_CHECKED}</span>
        </div>
      </header>

      <section className="my-5 rounded-card border border-line bg-white p-[18px]">
        <h2 className="mb-1 text-[17px] tracking-[-.01em]">How this works</h2>
        <p className="mb-3.5 text-[14px] text-muted">
          Four steps. No sign-in, nothing to install, nothing is stored.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-soft text-[13px] font-bold text-accent">
              1
            </div>
            <div>
              <h3 className="text-[14.5px]">Jobs come from the company itself</h3>
              <p className="mt-0.5 text-[13.5px] text-muted">
                Every opening here is copied from that company's own careers page. The Apply button opens
                the real posting, not a middleman.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-soft text-[13px] font-bold text-accent">
              2
            </div>
            <div>
              <h3 className="text-[14.5px]">Filter to what fits</h3>
              <p className="mt-0.5 text-[13.5px] text-muted">
                Pick a role type, a city and how many years you have. Fresher trainee roles and 5+ year roles
                sit on the same page.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-soft text-[13px] font-bold text-accent">
              3
            </div>
            <div>
              <h3 className="text-[14.5px]">Check your resume against the job</h3>
              <p className="mt-0.5 text-[13.5px] text-muted">
                Paste your resume and you get a match score, the keywords you already have, and the ones the
                job asks for that are missing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-soft text-[13px] font-bold text-accent">
              4
            </div>
            <div>
              <h3 className="text-[14.5px]">Every gap points to a course page</h3>
              <p className="mt-0.5 text-[13.5px] text-muted">
                The missing keywords are grouped into skills, and each skill has its own page: the openings
                that ask for it, and the SubMastery course that teaches it.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 rounded-[10px] bg-accent-soft px-3.5 py-3 text-[13.5px] text-[#12325f]">
          <b className="text-[#0b2450]">Why this is a traffic engine:</b> a job seeker who checks three jobs
          sees the same two gaps three times. Those gaps are two course pages, and each of those pages can also
          be found by someone searching for the skill itself. A resume check ends on a course page; a course
          search lands on a page full of jobs.
        </div>
      </section>

      <section className="my-5 rounded-card border border-line bg-white p-[18px]">
        <h2 className="mb-1 text-[17px] tracking-[-.01em]">Courses these jobs ask for</h2>
        <p className="mb-3.5 text-[14px] text-muted">
          Each course has its own page: what the skill is, the openings in this dataset that ask for it, and the
          SubMastery course link.
        </p>

        <div className="mt-3 grid gap-2.5 md:grid-cols-2">
          {courses.map(({ course, count }) => (
            <CourseCard
              key={course.key}
              to={`/courses/${course.slug}`}
              title={course.title}
              meta={courseSkillNames(course.key)}
              countLabel={homeCountLabel(count)}
              none={count === 0}
            />
          ))}
        </div>

        <p className="mt-3 text-[12px] text-muted">
          <Link to="/courses">See all course pages &rarr;</Link>
        </p>
      </section>

      <Filters state={filters} cities={CITIES} onChange={updateFilters} />

      <p className="mb-2.5 mt-3.5 text-[13px] text-muted">
        {rows.length} of {TOTAL_JOBS} openings
      </p>

      <div className="grid gap-3 pb-7 md:grid-cols-2">
        {rows.length === 0 ? (
          <div className="empty md:col-span-2">
            No jobs match those filters. Try &ldquo;All cities&rdquo; or &ldquo;Any experience&rdquo;.
          </div>
        ) : (
          rows.map((job) => <JobCard key={job.id} job={job} onCheckMatch={setMatchJob} />)
        )}
      </div>

      <MatchDialog job={matchJob} onClose={() => setMatchJob(null)} />
    </div>
  );
}
