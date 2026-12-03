# AGENTS.md — PixelSlicer

Local rules for any agent working in this repository. The global constitution
(`~/AGENTS.md`) still applies; this file only adds what is specific here.

## Before you write code

1. Read [`ARCHITECTURE.md`](ARCHITECTURE.md) for layer boundaries and
   [`KNOWLEDGE.md`](KNOWLEDGE.md) for the invariants that bite.
2. Read [`DESIGN.md`](DESIGN.md) before touching anything visual. Tokens are
   the only colour/spacing source; no literal hex in a component.
3. Open `docs/KNOWLEDGE.md` when the task touches workers, history, atlas
   packing or accessibility — it holds the long-form rules.

## Non-negotiables

- **Layers:** `presentation → infrastructure → domain`. `domain` never imports
  DOM, React, or a browser API. New logic starts as a pure function in
  `src/domain/` with a test beside it.
- **Immutable frame arrays.** Every mutation returns a new array; identity is
  the cache key. Never `push` / `splice` a frame list in place.
- **Real `ImageData`.** `putImageData` brand-checks its argument.
- **No canvas or worker at import time.** Create on first use.
- **Token-guard async results.** A stale run must not overwrite a newer one.
- **History through the API.** `record()`, `batch()`, `beginGesture()` /
  `endGesture()` — never mutate the document directly.
- **Both themes.** Every new colour needs a dark and a light value; axe runs
  in the e2e suite over both palettes.
- **Accessible names** on every icon-only control; keyboard shortcuts accept
  Ctrl and Cmd and stay inert inside form fields.
- **Workers share the pipeline.** No copy of packing or export logic inside a
  worker file.

## Editing discipline

- Surgical edits over full rewrites. Do not delete unrelated comments,
  architecture notes, or tests.
- Files stay small and single-purpose (Core Docs standard: ≤200 lines). If a
  module grows past that, split by responsibility rather than by line count.
- No empty `catch`. Log or rethrow with context.
- `ARCHITECTURE_AUTO_GENERATED.md` is generated — run `npm run docs:arch`,
  never edit it.
- Version bumps touch `package.json` **and** `ATLAS_APP_VERSION` together.

## Verification

```
npm run lint      # tsc --noEmit
npm test          # vitest run
npm run test:e2e  # playwright, 4 profiles
npm run build     # tsc && vite build
```

Green on all four before a push. Performance claims require `npm run bench`
with numbers, not adjectives. UI changes require a look at the e2e screenshot,
not just a passing DOM assertion.

## Handoff

- Finished work leaves `ROADMAP.md` and lands in `CHANGELOG.md`.
- `TASKS.md` reflects only the current working set; do not let it drift into a
  second roadmap.
- Report facts: diff summary, test output, measured numbers. No promises about
  what will be done later.

## Hafıza
- Oturum başında .agents/memory/MEMORY.md indeksini oku.
