interface Props {
  state: FilterState;
  cities: string[];
  onChange: (patch: Partial<FilterState>) => void;
}

/** What the job list is filtered and sorted by. */
export interface FilterState {
  query: string;
  family: string;
  city: string;
  experience: string;
  sort: SortKey;
}

export type SortKey = "family" | "newest" | "salary";

export const INITIAL_FILTERS: FilterState = {
  query: "",
  family: "All",
  city: "All",
  experience: "All",
  sort: "family",
};

export const FAMILIES = ["All", "Production", "Quality", "Maintenance", "Supply chain"];

/** The experience bands, in years. "5-99" means five years and up. */
export const EXPERIENCE_OPTIONS = [
  { value: "All", label: "Any experience" },
  { value: "0-1", label: "Fresher (0-1 yr)" },
  { value: "1-3", label: "1-3 years" },
  { value: "3-5", label: "3-5 years" },
  { value: "5-99", label: "5+ years" },
];

/**
 * The sticky filter bar: search, role type chips, city, experience and sort.
 * It stays on screen while the list scrolls, which is what makes 57 jobs usable on a phone.
 */
export default function Filters({ state, cities, onChange }: Props) {
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-[rgba(245,247,251,.96)] py-3 backdrop-blur-[8px]">
      <div className="mb-2.5">
        <input
          type="search"
          value={state.query}
          onChange={(event) => onChange({ query: event.target.value })}
          placeholder="Search title, company or city"
          aria-label="Search jobs"
          className="w-full rounded-[10px] border border-line bg-white px-3 py-[11px] text-[15px]"
        />
      </div>

      <div
        className="mb-2 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Role type"
      >
        {FAMILIES.map((family) => (
          <button
            key={family}
            type="button"
            className="chip"
            aria-pressed={state.family === family}
            onClick={() => onChange({ family })}
          >
            {family}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          aria-label="City"
          value={state.city}
          onChange={(event) => onChange({ city: event.target.value })}
          className="max-w-full rounded-[10px] border border-line bg-white px-2.5 py-[9px] text-[13.5px]"
        >
          <option value="All">All cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        <select
          aria-label="Experience"
          value={state.experience}
          onChange={(event) => onChange({ experience: event.target.value })}
          className="max-w-full rounded-[10px] border border-line bg-white px-2.5 py-[9px] text-[13.5px]"
        >
          {EXPERIENCE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort"
          value={state.sort}
          onChange={(event) => onChange({ sort: event.target.value as SortKey })}
          className="max-w-full rounded-[10px] border border-line bg-white px-2.5 py-[9px] text-[13.5px]"
        >
          <option value="family">Sort: role type</option>
          <option value="newest">Sort: newest first</option>
          <option value="salary">Sort: highest salary</option>
        </select>
      </div>
    </div>
  );
}
