# Personal Website — Hank Chou (周書漢)

Minimalist personal website structured around Swiss Grid typography and Dieter Rams functional principles.

## Stack

- Framework: Astro + TypeScript
- Interactive UI: React Aria Components wrapped with Tailwind CSS and CVA (Shadcn pattern)
- Package Manager: pnpm
- Quality Gates: ESLint, Astro Check, Husky, Commitlint (English conventional commits)
- Verification: Playwright E2E tests against the built Astro preview server

## Information Architecture

- `/` and `/zh-tw`: Overview, Profile Spec, Selected Works, Capabilities, Contact
- `/works` and `/zh-tw/works`: Filterable project archive (`All`, `Engineering`, `Design`, `Creative Code`)
- `/works/[slug]` and `/zh-tw/works/[slug]`: Project specification sheet with context, architecture, outcome, and parameters
- `/about` and `/zh-tw/about`: Profile statement, design and engineering principles, chronology, and toolchain matrix

## Commands

```bash
pnpm install
pnpm dev
pnpm check
pnpm lint
pnpm build
pnpm test:e2e
```

## Commit Convention

Commits must use English ASCII text in the format `<type>: <subject>`, for example:

```text
feat: add dark mode toggle
```
