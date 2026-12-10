# Gary Saunders Website

Personal portfolio site built with [Angular](https://angular.dev) 22 and Angular Material.

## Development server

Run `npm start` (or `ng serve`) and open `http://localhost:4200/`. The app reloads automatically when source files change.

## Build

Run `npm run build`. The production build is written to `dist/my-site/browser/` — deploy the contents of that folder.

## Running unit tests

Run `npm test` to execute the unit tests with [Vitest](https://vitest.dev).

## Project notes

- Section data lives in `src/app/jobsData.ts`, `src/app/projectsData.ts` and `src/app/praisesData.ts`.
- Scroll-triggered entrance animations use the local `appAnimate` directive (`src/app/animate/animate.directive.ts`), e.g. `<section appAnimate="fadeIn" speed="fast" aos="0.2" once>`. `aos` is the fraction of the element that must be visible before it animates (a bare `aos` means 50%); without `once`, the animation replays each time the element scrolls back into view.
- Static assets are served from `src/assets/`.

## Resume

The resume lives in `resume/` as HTML/CSS (`index.html`, paginated by `resume.js`). After editing it, run `./resume/export-pdf.sh` (requires Google Chrome) to regenerate `resume/gary-saunders-resume-web.pdf`. The site build copies that PDF to `pdf/`, where both Download Resume buttons point. Keep `resume/job-descriptions.md` and the site data files (`src/app/*Data.ts`) in sync with `resume/index.html`.
