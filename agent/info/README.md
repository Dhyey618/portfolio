# Portfolio Agent Info

This folder is the single source of truth for context about **Dhyey Ghetia**, the CV/portfolio content, and project direction. AI assistants should check this folder before writing copy, designing sections, or making architectural decisions.

> **Status:** Starter stub — expand or split into focused files as you add your details.

## Repository Overview

- **Purpose:** Personal portfolio website showcasing CV, background, skills, and projects.
- **Branch:** `set-up` (repository cleanup and initial setup).
- **Stack:**
  - React 19 + TypeScript 6
  - Vite 8
  - Tailwind CSS v4 (`@tailwindcss/vite`)
  - ESLint 10 (`typescript-eslint`, React Hooks, React Refresh)
- **Brand Colors:**
  - Green: `#112f2c` (`--brand-green` / `bg-brand-green` / `text-brand-green`)
  - Pink: `#fdd4bd` (`--brand-pink` / `bg-brand-pink` / `text-brand-pink`)
- **Current Layout:**
  - `src/components/` — reusable UI components (`Header.tsx` + tests)
  - `src/sections/` — page sections such as hero, about, experience, projects, contact (currently empty)
  - `src/assets/` — local images and static media
  - `public/` — static public assets (favicon, icons, downloadable CV later)
  - `agent/info/` — personal context, CV data, and design notes
  - `agent/skills/` — reusable workflows and rules for clean, efficient AI usage
- **Scripts:**
  - `npm run dev` — start local dev server
  - `npm run build` — type-check (`tsc -b`) and build for production
  - `npm run typecheck` — type-check without emitting files (`tsc -b --noEmit`)
  - `npm run lint` — run ESLint across the repo (`lint:fix` to auto-fix)
  - `npm run format:check` — check formatting with Prettier (`format` to write)
  - `npm run test` — run unit tests once with Vitest (`test:watch` for watch mode)
  - `npm run preview` — preview the production build
- **Pre-commit Checks:** Husky runs `lint-staged` (ESLint with `--max-warnings=0` on `*.{ts,tsx}` and `prettier --check` on staged source, config, style, and markdown files) plus `npm run typecheck`.

## Owner Profile (TODO)

- **Name:** Dhyey Ghetia
- **Title / Focus:** _Add your current role, degree, or focus area_
- **Location:** _Optional_
- **Bio / Summary:** _Short 2–4 sentence intro_
- **Links:**
  - GitHub: _URL_
  - LinkedIn: _URL_
  - Email / Contact: _Email or form link_
  - Resume / CV PDF: _Path or URL_

## Planned Content Files

As this grows, keep files short and topic-specific so AI tools only load what they need:

- `cv.md` — education, work experience, certifications, achievements
- `projects.md` — featured projects (problem, stack, role, outcomes, links)
- `skills.md` — technical and domain skills grouped cleanly
- `design.md` — visual style, colors, typography, layout, and tone of voice

## Guidelines for Maintaining `agent/info/`

- Prefer structured bullet points and factual details over long raw text dumps.
- Keep sensitive/private information out of this folder since it is tracked in git.
- Update the relevant file whenever portfolio facts change instead of scattering edits across components.
