# SubMastery Jobs portal

A job board for manufacturing openings, with a resume match and one page per SubMastery course.
Built with React, Vite, TypeScript and Tailwind CSS.

## Pages

| URL | What it shows |
| --- | --- |
| `/` | all 57 openings, the filters, the resume match |
| `/courses` | the 7 course pages |
| `/courses/<slug>` | one course page (for example `/courses/iso-9001-internal-auditor-training`) |

Every page is a real URL, so each course page can be indexed by Google on its own.

## Run it on this PC

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make the production build:

```
npm run build
```

That writes a `dist` folder. `dist` is what gets uploaded to any static host.

## Put it online

- **Netlify**: connect the repo. Build command `npm run build`, publish folder `dist`. Both are
  detected automatically for a Vite project. `public/_redirects` is already there so deep links
  such as `/courses/iso-9001-internal-auditor-training` open correctly instead of 404ing.
- **Lovable**: import the repo. It is a standard Vite + React + Tailwind project, nothing custom.

## Where to change things

| What | File |
| --- | --- |
| A job (add, edit, remove) | `src/data/jobs.ts` |
| A course page (copy, link, keywords) | `src/data/courses.ts` |
| Colours, buttons, cards, spacing | `tailwind.config.js` and `src/index.css` |
| The pages themselves | `src/pages/` |
| The resume match logic | `src/lib/match.ts` |

## Things worth knowing

- There is no backend, no login and no database. The resume text stays in the browser and is never
  sent anywhere; closing the dialog throws it away.
- The job list is a fixed dataset in `src/data/jobs.ts`, collected from company career pages on
  21 Dec 2026. Automatic scraping is not built yet.
- Source files are plain ASCII on purpose (characters such as the arrow are written as `\u2197`),
  so the project can be created from a PowerShell script without any encoding problems on Windows.
