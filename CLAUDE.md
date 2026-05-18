# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
pnpm dev        # Start dev server (http://localhost:3000)
pnpm build      # Production build
pnpm lint       # Run ESLint
```

No test suite is configured.

## Stack

- **Next.js 16** with the App Router — check `node_modules/next/dist/docs/` for API details before writing code; this version has breaking changes from earlier releases
- **React 19**, **TypeScript 5**, **Tailwind CSS v4** (configured via `@import "tailwindcss"` in [app/globals.css](app/globals.css), not `tailwind.config.js`)
- **lucide-react** for icons; custom SVG inline only when an icon doesn't exist there

## Architecture

This is a single-page portfolio with no routing. All content lives on one page ([app/page.tsx](app/page.tsx)) composed of section components rendered in order: `Navbar → Hero → Skills → Experience → Projects → Contact → Footer`.

**Data layer** — all portfolio content (profile info, skills, experience, projects, education) is centralized in [lib/data.ts](lib/data.ts) as plain exported constants. Components import directly from there; there is no API or CMS.

**Styling** — Tailwind v4 utility classes only. Dark mode is CSS `prefers-color-scheme` via CSS variables (`--background`, `--foreground`) defined in [app/globals.css](app/globals.css). Use `dark:` variants in components to match.

**Path alias** — `@/` maps to the project root (e.g., `@/components/navbar`, `@/lib/data`).

## Key conventions

- To add or edit portfolio content (name, projects, skills, experience), edit [lib/data.ts](lib/data.ts) only — components read from it.
- Section components live in [components/](components/) and are named after their section. Each is a default export.
- No state management library; components are all server components (no `"use client"`) unless interaction requires it.
