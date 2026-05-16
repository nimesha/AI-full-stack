# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Vite + React + TypeScript, Tailwind CSS v3, dark mode. No backend — the data lives in a markdown file read at build time.

## Commands

```bash
npm run dev      # start dev server (HMR — editing roadmap.md refreshes instantly)
npm run build    # type-check + production build
npm run preview  # serve the production build locally
```

## Architecture

**Data flow**: `src/roadmap.md` (edited by hand) → `parseRoadmap.ts` (parser) → React components.

The markdown file is imported as a raw string via Vite's `?raw` suffix (`import raw from './roadmap.md?raw'`). Vite HMR reloads the page automatically when the file is saved during `npm run dev`.

**Key files:**
- [src/roadmap.md](src/roadmap.md) — the only file the user edits to track progress
- [src/lib/parseRoadmap.ts](src/lib/parseRoadmap.ts) — line-by-line state machine that turns markdown into typed data
- [src/App.tsx](src/App.tsx) — root: parses roadmap, holds filter state, renders sections
- [src/components/TopicCard.tsx](src/components/TopicCard.tsx) — collapsible card, shows skills grouped by priority
- [src/components/SkillPill.tsx](src/components/SkillPill.tsx) — individual skill with status icon

## Markdown format

The roadmap markdown uses standard GFM with a specific structure the parser relies on:

```markdown
## Section Name          ← creates a section (category inferred from name)

### NN. Topic Name       ← creates a topic card
category: cl             ← optional: override category (fe/be/ai/db/cl/dv/soft/pl)

> Context note text      ← optional italicised note shown in card

**P1 — label text**      ← starts a priority group (P1/P2/P3)
- [ ] not started skill
- [~] learning skill
- [x] done skill
```

**Status characters**: `[ ]` = not started · `[~]` = learning · `[x]` = done

**Section → category mapping**: Frontend→fe, Backend→be, Database→db, AI Engineering→ai, DevOps & Tooling→dv, Cloud→cl, Platforms→pl, Career & Portfolio→soft. A card can override with `category: XX` on the line immediately after the `### heading`.

Multiple `**P1**` blocks within one card are valid (e.g. card 03 Tailwind/shadcn) — all their skills merge into a single P1 group in the UI.

## Adding a new topic

Copy an existing `.card` block in `roadmap.md`, update the number and name, set the skills, and all statuses start as `- [ ]`. The parser and UI need no changes.
