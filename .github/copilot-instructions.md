<!-- Copilot / AI agent instructions for contributors and automated agents -->

# Copilot guidance for this repository

Purpose

- Provide concise, actionable instructions for AI coding agents working on this Next.js app.

Quick start (how humans/agents run the project)

- Development: `npm run dev` (the project's `dev` script calls `bun --bun next dev`).
- Build: `npm run build` → runs `bun --bun next build`.
- Start production server: `npm run start`.
- Lint: `npm run lint` (uses the repo's ESLint setup).
- App runs at `http://localhost:3000` by default.

Big picture

- This is a Next.js (App Router) project with source under `src/app`.
- UI primitives/components live under `src/components/ui` (examples: `button.tsx`, `card.tsx`, `input.tsx`).
- Small shared helpers live under `src/lib` (example: `src/lib/utils.ts`).
- Global styles are in `src/app/globals.css`; Tailwind + PostCSS are enabled via `postcss.config.mjs` and `tailwindcss` dev dependency.

Patterns & conventions (explicit, discoverable)

- App router: treat files under `src/app` as Next.js App Router entries — server components by default. Use `"use client"` at the top of a component file to make it a client component.
- UI components: add new, generic, reusable UI pieces to `src/components/ui`. Follow existing filenames and named exports (e.g., `button.tsx`, `label.tsx`).
- Styling: prefer utility classes + the existing Tailwind setup. Global fonts and CSS variables are defined in `src/app/layout.tsx` and `globals.css`.
- Dependencies: UI uses packages like `shadcn`, `radix-ui`, `@base-ui/react`, and `lucide-react`. Check `package.json` before adding overlapping UI libs.
- TypeScript: repo is TypeScript-first (`tsconfig.json`, `@types/*` deps). Prefer typed props and avoid `any` unless necessary.

Integration & tooling notes

- Scripts in `package.json` invoke `bun` wrappers; CI or dev environments without Bun can still run `npm run dev`, which executes the script. Verify environment availability if CI errors occur.
- Linting uses `eslint` + `eslint-config-next`. Run `npm run lint` to reproduce local lint errors.
- There's no explicit test runner configured in the repository. Do not add tests without coordinating on a runner and strategy.

How to modify code safely (agent checklist)

- Run `npm run dev` locally and confirm the change in the browser at `/` or the affected route.
- Keep UI primitives backward-compatible: prefer adding props with sensible defaults instead of changing existing prop signatures.
- When touching server/client boundaries, ensure any browser-only code (DOM, window) is inside a `"use client"` component.

Files to inspect for context (examples)

- Root: `package.json`, `next.config.ts`, `README.md`.
- App shell: `src/app/layout.tsx`, `src/app/page.tsx`.
- UI components: `src/components/ui/*` (many small primitives are defined here).
- Helpers: `src/lib/utils.ts`.

If you are unsure

- Leave a short TODO comment in the code and create a draft PR describing the runtime observation (dev output, browser behavior). Ask maintainers to run CI or provide environment details when needed.

Feedback

- If parts of the codebase are unclear or you need more workflow details (CI commands, preferred commit/hooks, or local environment setup), request clarification in the PR description.
