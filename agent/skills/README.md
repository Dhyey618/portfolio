# AI Usage Framework & Skills

This folder defines how AI assistants should work in this repository: cleanly, accurately, and with minimal wasted context or unnecessary edits.

> **Status:** Starter framework — add focused skill files here as workflows repeat (see [`_template.md`](./_template.md)).

## How to Use This Folder

- Read `agent/info/README.md` first for repo and owner context.
- Only load the specific skill file(s) relevant to the current task — do not read every file in `agent/` by default.
- Keep each skill short, concrete, and scoped to one repeatable task.

## Core Principles

### 1. Context Efficiency

- Read only the files needed for the task; avoid broad scans of `node_modules/`, `dist/`, or unrelated folders.
- Put durable facts in `agent/info/` and repeatable rules in `agent/skills/` so instructions do not have to be repeated in every prompt.
- Keep generated files and documentation concise and scannable.

### 2. Minimal, Scoped Changes

- Change only what the task asks for — no unrequested refactors, rewrites, or extra dependencies.
- Reuse existing components, utilities, and Tailwind tokens before creating new abstractions.
- Remove template boilerplate only when requested or directly replaced by the feature being built.

### 3. Content Accuracy (Zero Fabrication)

- Never invent personal facts, job titles, dates, metrics, education details, or URLs.
- Pull biographical and CV facts strictly from `agent/info/` or the user's explicit input.
- If required information is missing, ask the user or leave a clearly marked `TODO` placeholder.

### 4. Code & Repo Conventions

- **TypeScript:** keep types strict and explicit; avoid `any`.
- **React:** use small, focused function components with clear prop interfaces.
- **Structure:**
  - Reusable UI primitives → `src/components/`
  - Top-level portfolio sections → `src/sections/`
  - Static media / downloadable files → `src/assets/` or `public/`
- **Styling:** prefer Tailwind CSS utility classes and clean theme variables in `src/index.css`; ensure mobile responsiveness, dark/light consistency, and accessible contrast.
- **Accessibility:** use semantic HTML, meaningful `alt` text, keyboard-friendly controls, and clear heading hierarchy.

### 5. Verification Before Finishing

- After code changes, run `npm run lint`, `npm run format:check`, and `npm run build` (and fix any errors introduced).
- Pre-commit hooks enforce ESLint (`--max-warnings=0`), Prettier checks on staged files, and TypeScript type-checking (`npm run typecheck`). Do not bypass hooks with `--no-verify`.
- For docs-only changes, verify file paths, links, and formatting match the actual repo structure.
- Summarize what changed and note any open items or assumptions briefly.

### 6. Git & Branch Hygiene

- Work on the current feature branch; keep commits focused and logically grouped.
- Do not commit secrets, `.env` files, or build artifacts (`dist/`).

## Adding a New Skill

1. Copy [`_template.md`](./_template.md) to a descriptive kebab-case filename (e.g., `add-project-card.md`, `ui-section.md`, `cleanup-repo.md`).
2. Fill in only the sections that add real guidance for this repo.
3. Add a one-line entry to the index below.

## Skill Index

| Skill                            | Purpose                                                 |
| -------------------------------- | ------------------------------------------------------- |
| [`_template.md`](./_template.md) | Reusable template for creating new repo-specific skills |
