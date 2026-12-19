# Repository Guidelines

## Project Structure & Module Organization

This is a framework-free static portfolio built with HTML, CSS, and vanilla JavaScript.

- `index.html` is the homepage; course certifications and online verification links are listed there.
- `styles.css` contains the responsive design system and page styles; `script.js` handles theme preference.
- `assets/` contains local fonts, profile images, and company logos.
- `resume/` contains the current downloadable PDF and its legacy archive.
- `.github/workflows/pages.yml` packages and deploys the static site to GitHub Pages from `master`.

## Build, Test, and Development Commands

- `python3 -m http.server 8000`: serve the static site locally at `http://localhost:8000`.
- No package installation or build step is required; the Pages workflow copies the publishable files into its artifact.

## Coding Style & Naming Conventions

Use semantic HTML, two-space indentation, double-quoted HTML attributes, and kebab-case class names. Keep scripts framework-free and narrowly scoped. Preserve accessibility attributes, visible focus states, responsive layouts, and `lang="zh-CN"` on Chinese copy. Keep local font license notices with the font files.

Display certification dates as `Mon D, YYYY` using the issuer's published award or completion date. If only a year is published, retain the year and do not infer a full date.

## Testing Guidelines

No automated test framework is configured. Manually verify homepage and course verification links, the resume PDF, theme toggle, keyboard interaction, and mobile/desktop layouts. Confirm the Pages artifact contains `index.html`, assets, resume PDFs, and `LICENSE`.

## Commit & Pull Request Guidelines

Recent commits use short, outcome-focused Chinese subjects (for example, `项目描述微调`) and scoped maintenance messages such as `chore: sync public resume`. Keep each commit focused and use the same concise style. Pull requests should explain the user-visible change, list validation performed, link related issues, and include before/after screenshots for visual changes. Call out new or replaced binary assets and verify the static Pages artifact.
