---
paths:
  - "src/**"
---

## Architecture

**`src/App.jsx`** — Orchestrates the full page sequence: 2.2s splash loader → Navigation → Hero → EventDetails → Story → Gallery → RSVP → Countdown → Footer + MusicToggle. The loader is intentionally kept; do not remove it without discussion.

**`src/components/useScrollAnimation.jsx`** — Shared animation primitives. All components use the `useScrollAnimation()` hook and predefined Framer Motion variants (`fadeUp`, `fadeIn`, `scaleIn`, `slideLeft`, `slideRight`, `staggerContainer`). Use these instead of defining new variants.

**`src/index.css`** — Global design tokens as CSS custom properties: `--ivory`, `--gold`, `--champagne`, `--charcoal`, `--warm-gray`, font families (Cormorant Garamond serif, Montserrat sans), and easing functions (`--ease-elegant`). Use these variables for all styling.

**`src/components/Hero.jsx`** — Most complex component. Contains a canvas-based particle system (25–50 floating particles) and a 3D envelope opening animation. Dynamically adjusts flap animation based on viewport height.

The Hero has a two-phase reveal:
1. Clicking the envelope opens the flap and slides the invitation card upward out of the envelope.
2. Once card content has staggered in (~600ms later), the envelope-scene fades away and the card springs to the center of the hero section (larger, readable) using Framer Motion's `layoutId` FLIP animation. The card stays permanently — no dismiss. Scroll unlocks after ~2.8s.

`CardContent` is a shared sub-component used by both the in-envelope card and the zoomed card so content isn't duplicated. The zoomed card is rendered as a direct child of `<section.hero>` with class `.zoomed-invitation`, which overrides typography and padding via CSS cascade (no inline style duplication).

**`src/components/RSVP.jsx`** — Multi-step form. Collects: attendance (yes/no), non-attending guest name, adult count (1–2), per-adult name + menu preference, optional children (dynamic list), and accommodation. Submits via `fetch` POST to Google Apps Script. `SCRIPT_URL` constant at top of file must be updated whenever the Apps Script is redeployed. On submit error, shows a Romanian fallback message and keeps the form open for retry.

`CardContent` in Hero accepts an `instant` prop — pass `instant={true}` on the zoomed card instance to skip the stagger-in animation (prevents content re-fading on zoom).

**Responsive breakpoints**: mobile-first, with tablet at 481px and desktop at 769px. Low-height viewports (< 650px) have special handling in Hero.
