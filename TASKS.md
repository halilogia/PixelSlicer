# 📋 TASKS — PixelSlicer

Shipped work is recorded in [CHANGELOG.md](CHANGELOG.md); the forward plan is
[ROADMAP.md](ROADMAP.md). This file tracks the current working set only.

**State:** v3.0.0 — 420 unit/component tests, 46 browser scenarios, 71.9% line
coverage, no axe violations on either palette (Chromium).

## Now

- [ ] Extract the sidebar out of `App.tsx` (~1500 lines) and give it its own
      selector subscriptions, so a canvas drag does not re-render 200 controls.
      Component tests exist and are the safety net.
- [ ] Single-frame and sprite-sheet export inside the worker: the code path is
      duplicated between `ExportService` and the worker pipeline today.
- [ ] Move remaining module-scope service instantiation in `App.tsx` behind a
      lazy factory.
- [ ] Test id registry: ~18 `data-testid` selectors are still added ad hoc.

## Next

- [ ] Animation groups assigned from the gallery instead of a
      "frames per animation" number.
- [ ] Per-frame inspector: name, pivot, trimmed bounds.
- [ ] Sprite viewer with 8x zoom and a pixel grid for precise pivot placement.
- [ ] Gallery virtualization so a 1000-frame sheet scrolls smoothly.
- [ ] Diff-based repack: keep the previous layout and only re-pack changes.
- [ ] Godot rotation support (`AtlasTexture` cannot rotate a region).

## Backlog

- [ ] Cross-engine axe run (Firefox / WebKit) once modal backdrops compare.
- [ ] Touch drag for manual frame tools on a real device.
- [ ] Golden atlas PNG through an e2e snapshot.
- [ ] Additional UI languages — the i18n layer is ready, strings are missing.
- [ ] Texture compression hints (BC3 / ETC2) per target engine.
- [ ] Command palette over the ViewModel methods.

## Rules for closing a task

1. Move the line to `CHANGELOG.md` with the version it shipped in.
2. Remove it from `ROADMAP.md`.
3. `npm run lint && npm test && npm run test:e2e && npm run build` green.
4. Perf-sensitive change: attach `npm run bench` numbers.

## 📋 Ek Görevler (Önceki Notlardan)

- [ ] OffscreenCanvas Web Worker processing for large sprite sheet splitting.
- [ ] Texture atlas JSON export (Godot / Phaser 3 compatible).

## ✅ Tamamlanan Arşiv Maddeleri

- [x] React 18 + Vite migration.
- [x] GIF & video frame extraction.
- [x] ZIP package export with JSZip.
- [x] GPL-3.0 License setup.
- [x] Implement Grid-based Stitching in `handleImageUpload`
- [x] Add `isEyedropperActive` state and "Eyedropper" button in `App.tsx`
- [x] Implement Eyedropper logic in `handleCanvasClick`
- [x] Replace numeric RGB inputs with Color Picker `<input type="color">`
- [x] Update `translations.ts` with new tool names
- [x] Verify functionality
