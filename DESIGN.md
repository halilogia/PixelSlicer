---
name: PixelSlicer Design Specification
version: 1.0.0
theme:
  mode: dark
  palette:
    canvas: "#16161E"        # app background, behind everything
    surface: "#1F2335"       # sidebar, cards, floating toolbars
    surfaceSunken: "#12131B" # inputs, slider tracks, thumbnail beds
    borderSubtle: "#414868"  # 1px hairlines, inactive outlines
    hairline: "rgba(255,255,255,0.06)"
    primaryAccent: "#7AA2F7" # primary action, focus ring, selection
    textMain: "#C0CAF5"      # body and labels
    textMuted: "#7A84A8"     # hints, units, secondary metadata
    success: "#9ECE6A"       # saved, packed, export ready
    danger: "#F43F5E"        # destructive action, validation error
  typography:
    family: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    mono: "'SF Mono', 'Fira Code', monospace"
    sizes:
      xs: 10px
      sm: 12px
      md: 14px
      lg: 16px
      xl: 20px
      xxl: 24px
    numbers: tabular-nums
  spacing:
    unit: 4px
    scale: [4, 8, 12, 16, 24, 32]
  radii:
    sm: 4px
    md: 8px
    lg: 12px
    full: 9999px
---

# Design Specification — PixelSlicer

Single source of truth for every visual decision. Tokens live in
`src/presentation/tokens.ts` and `src/styles/main.css`; if this file and the
code disagree, the code is the bug.

## 1. Visual Atmosphere & Philosophy

PixelSlicer is a workshop, not a showcase. The user arrives with one sprite
sheet and one deadline: cut it, check the animation, export the atlas. The
interface must disappear behind that loop.

- **Dark by default, light by parity.** The dark palette is the reference.
  `[data-theme='light']` mirrors every token; both palettes clear WCAG AA,
  and the axe run in the e2e suite guards both.
- **The canvas owns the room.** The sheet is the only saturated, high-contrast
  element on screen. Chrome stays quiet: low-chroma surfaces, one accent, no
  gradients on panels.
- **Stage light, not spotlight.** Depth comes from surface steps
  (`#16161E → #1F2335 → #292E42`) and a single hairline border, never from
  heavy shadows or glows. Glow is reserved for the active focus ring.
- **Numbers are engineering data.** Grid columns, offsets, FPS, dimensions and
  packing density are read and compared constantly, so every numeric readout
  uses the mono stack with `tabular-nums`. Digits must not shift while a
  value is being dragged.
- **Motion explains, never decorates.** 100–200 ms ease-out for state change,
  spring only for the frame tile selection lift, nothing looping in the
  background.
- **Pixel integrity is a design rule.** Preview surfaces render with
  `image-rendering: pixelated`; no smoothing, no fractional scaling of a
  sprite preview.

## 2. Component Guidelines

**App shell / panels.** Sidebar and toolbar sit on `surface`, separated from
the canvas by a `borderSubtle` hairline, not by a shadow. Panel padding uses
the 16px step; inner groups use 8px. Section titles are 10px uppercase
`textSecondary` with `letter-spacing: 0.16em`, their icon carries the only
saturated colour in the card. Sections are a 12px-radius card on the sidebar
with a 1px hairline and a top sheen; a group nested inside a section becomes a
sunken well instead of a second card.

**Header.** 64px tall, surface gradient, one accent-lit hairline along the
bottom. The brand is a 42px logo tile plus a name/subtitle lockup. Actions are
one filled primary (upload), one accent wash (GIF), then a single sunken pill
holding the icon-only theme, settings and video controls. No second filled
button in the header.

**Buttons.** Primary: `primaryAccent` text on a 12%-alpha accent fill, 1px
accent border, `md` radius, 34px height. Secondary: transparent fill with a
`borderSubtle` outline. Destructive: `danger` only for the label and icon,
never a full red fill unless the action is irreversible and confirmed.
Hover shifts the fill, focus adds a 2px accent ring with 2px offset, disabled
drops to 40% opacity and keeps the cursor default. Success and purple are
washes (accent text on 10-16% alpha), never a second filled block.

**Inputs and numeric fields.** 32px height, `surface` fill, `borderSubtle`
outline, 8px horizontal padding, `tabular-nums`, mono for pixel values. Focus
is the same accent ring as buttons. Labels sit above the field at 12px
`textMuted`; units are appended inline, never as placeholder text.

**Canvas viewport.** Checkerboard `#101014` / `#2B2D42` at 8px cells. Selection
rectangles use `primaryAccent` at 100% with a 1px dashed inner line so the
shape stays readable over both bright and dark sprites. Excluded frames
dim to 35% instead of turning grey.

**Frame gallery.** 152px tall strip, 80px thumbnails, 12px gap, horizontal
scroll. Each tile is a `surface` card with `lg` radius. Active tile gets a 1px
accent ring plus a 2px lift; the frame index is mono, 10px, `textMuted`. With
no frames the strip collapses to a 64px hint bar — an empty editor never pays
160px for a void.

**Modals.** Centered card on a `rgba(0,0,0,0.7)` scrim, `lg` radius, maximum
width 560px, 24px padding. The atlas preview inside is the only element
allowed to exceed the surface palette. Escape and scrim click both close.

**Phone.** A 272px rail and a 500px-minimum canvas cannot share a 390px
viewport: the header wraps to two rows (secondary upload goes icon-only) and
the workspace stacks — full-width sidebar, canvas below, zoom pill pinned
inside the canvas area.

**Status and feedback.** Toasts: 12px text, 8px radius, left 3px bar in
`success` or `danger`; auto-dismiss after 4s, never stacking more than three.
Hover, focus and error states are never signalled by colour alone — pair the
change with an icon or text.

## 3. Do's & Don'ts

**Do**
- Read colour, spacing, radius and font values from the tokens; add a token
  before inventing a literal.
- Keep one accent per screen region. Selection and primary action may share it.
- Use the 4px scale for every gap, padding and offset — including canvas
  overlay coordinates.
- Pair every icon-only control with an `aria-label` and a tooltip.
- Keep the light palette in lockstep: a new surface needs both values.
- Verify contrast before shipping a new text or state colour.

**Don't**
- Don't hardcode a hex value in a component; a literal breaks the light theme.
- Don't add a second accent hue to signal "packed" or "trimmed" — use
  `success` with a label.
- Don't apply `box-shadow` to panel chrome; the hairline is the separator.
- Don't animate anything that runs while the user is dragging a frame.
- Don't round or resample sprite pixels in preview surfaces.
- Don't use `radii` beyond the scale: `lg` (12px) is the ceiling for cards.

> **Convergence note:** `tokens.ts` still carries `md: 6px` and `lg: 8px`
> (with `xl: 12px`) while `main.css` follows the 4 / 8 / 12 scale; the legacy
> aliases are migrated incrementally rather than renamed in one sweep.
