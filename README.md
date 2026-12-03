# PixelSlicer

[![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)](package.json)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)](package.json)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](package.json)

**A fast, browser-based sprite sheet slicer, animation previewer, and texture atlas packer for game developers and pixel artists.** Slice sprite sheets with grids or custom regions, preview animations in real time, and export ready-to-use packs for Phaser 3, Godot 4, and Unity.

🌐 **Live Demo:** [halilogia.github.io/PixelSlicer](https://halilogia.github.io/PixelSlicer/)

---

## ✨ Features

- **Zero-Install Browser Workflow**: Runs entirely client-side with drag-and-drop image upload, zoom, and pan.
- **Grid & Manual Slicing**: Split sheets evenly by rows/columns with fine-tuning offsets, or draw and resize custom bounding boxes for irregular sprites.
- **Live Animation Preview**: Inspect selected frames at adjustable FPS and exclude blank or unwanted frames with a single click.
- **Atlas Packer (Texture Packer)**: Pack trimmed sprites into power-of-two texture atlases with configurable padding, edge extrude, alpha trimming, and custom pivot/origin points.
- **Non-Blocking Web Workers**: Heavy atlas packing, background removal, and frame export run off the main thread via `OffscreenCanvas` Web Workers.
- **Multi-Engine Export**: Download individual frames as a ZIP or export engine-ready bundles:

| Engine | Exported Files | Usage |
| --- | --- | --- |
| **Phaser 3** | `atlas.png`, `phaser.json`, `phaser-array.json` | `this.load.atlas('atlas', 'atlas.png', 'phaser.json')` |
| **Godot 4** | `atlas.png`, `godot.json`, `godot/<sprite>.tres`, `godot/spriteframes.tres` | Import PNG as `Texture2D` and assign `spriteframes.tres` to `AnimatedSprite2D` |
| **Unity** | `atlas.png`, `unity.json`, `Unity/PixelSlicerAtlas.cs` | Copy into `Assets/`, select sprites, and run `Tools > PixelSlicer > Create SpriteAtlas From Selection` |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite 5, Framer Motion
- **Graphics & Export**: HTML5 Canvas / `OffscreenCanvas`, Web Workers, JSZip, `gifenc`, `omggif`
- **Testing & Quality**: Vitest, Testing Library, Happy DOM, Playwright, Axe-core

---

## 🚀 Installation & Quick Start

```bash
git clone https://github.com/halilogia/PixelSlicer.git
cd PixelSlicer
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm test` | Run Vitest unit tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run tests with V8 coverage report |
| `npm run test:e2e` | Run Playwright end-to-end & accessibility tests |
| `npm run bench` | Run Vitest benchmarks |

---

## 📂 Project Structure

```text
PixelSlicer/
├── src/
│   ├── domain/             # Pure domain logic (FrameLogic, atlas packer, video validation)
│   ├── infrastructure/     # Export pipeline, ZIP/GIF services, worker clients, background removal
│   ├── presentation/       # EditorViewModel, theme tokens & hooks
│   ├── components/         # React UI components (GallerySection, FrameThumbnail, etc.)
│   ├── workers/            # Web Workers (atlasWorker, backgroundWorker, frameExportWorker)
│   ├── hooks/              # Custom React hooks (drag-and-drop, thumbnails, storage)
│   └── i18n/               # Internationalization & translations
├── e2e/                    # Playwright E2E test suites
├── scripts/                # Architecture report generator
├── ARCHITECTURE.md         # Architecture documentation
└── DESIGN.md               # Visual design system & component spec
```

---

## 📄 License

Licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see [package.json](package.json) and [LICENSE](LICENSE) for details.
