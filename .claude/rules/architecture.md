---
paths:
  - "src/**"
---

## Architecture

**`src/App.jsx`** — Orchestrates the full page sequence: 2.2s splash loader → Navigation → Hero → EventDetails → RSVP → Countdown → Footer + MusicToggle. Story and Gallery are commented out (preserved for future use).

**`src/components/useScrollAnimation.jsx`** — Shared animation primitives. All components use the `useScrollAnimation()` hook and predefined Framer Motion variants (`fadeUp`, `fadeIn`, `scaleIn`, `slideLeft`, `slideRight`, `staggerContainer`). Use these instead of defining new variants.

**`src/index.css`** — Global design tokens as CSS custom properties: `--ivory`, `--gold`, `--champagne`, `--charcoal`, `--warm-gray`, font families (Cormorant Garamond serif, Montserrat sans), and easing functions (`--ease-elegant`). Use these variables for all styling. Two theme palettes are stored as comments inside `:root` — gold (active) and navy (inactive). Switch by swapping the comment blocks and updating hardcoded hex values in Hero.jsx, Gallery.jsx, and RSVP.jsx.

**`src/components/Hero.jsx`** — Most complex component. Contains a canvas-based particle system (25–50 floating particles) and a 3D tri-fold paper opening animation. Clicking anywhere on the page (window click listener) triggers the open.

The Hero has a single reveal sequence:
1. Clicking anywhere opens the tri-fold paper: the top flap rotates up (~0.7s), sets `topUnfolded` via `onAnimationComplete`, which simultaneously triggers the bottom flap to rotate down and fades in the middle section content.
2. Scroll unlocks after `SCROLL_UNLOCK_DELAY_MS` (1600ms).

**Paper structure** (three sections stacked vertically, each 1/3 of the total height):
- `.paper-flap-top-pivot` — asymmetric triangular flap (clip-path on `.paper-flap-face` only). Contains the A&M monogram image. Has wax seal and V-hint SVG overlaid when folded.
- `.paper-middle` — always visible. Shows "Anca & Marius" (Alex Brush font) and date "11 | 07 | 26". Content fades in when `topUnfolded` is true.
- `.paper-flap-bottom-pivot` — contains date + "Detalii Eveniment" CTA button.

**Wax seal** — circular element with cream background and monogram image (`/monogram.webp`) rendered via `mixBlendMode: multiply`. Animates with a pulse loop and exits with scale+rotate on open.

**Text above paper** — "Avem plăcerea de a vă invita..." fades in with `isOpening`, positioned absolutely above the paper group.

State: `isOpening` → `topUnfolded` (via `onAnimationComplete` on top flap).

**`src/components/RSVP.jsx`** — Multi-step form. Collects: attendance (yes/no), non-attending guest name, adult count (1–2), per-adult name + menu preference, optional children (dynamic list), and accommodation. Submits via `fetch` POST to Google Apps Script. `SCRIPT_URL` constant at top of file must be updated whenever the Apps Script is redeployed. On submit shows a full-form overlay while loading, then scrolls to the success message via a callback ref. On error, shows a Romanian fallback message and keeps the form open for retry.

**`src/components/Countdown.jsx`** — Displays live countdown to July 11, 2026 15:00. Background is `/photos/1.webp` with dark overlay and ivory gradient fades at top/bottom edges for smooth section transitions.

**`src/components/EventDetails.jsx`** — Two cards: Cununia Religioasă (church icon, Google Maps link) and Petrecerea (champagne glasses SVG icon, Google Maps link). Both map links use `target="_blank" rel="noopener noreferrer"`.

**Fonts**: Cormorant Garamond (serif), Montserrat (sans), Alex Brush (script — used for names and wax seal). All loaded from Google Fonts with `display=swap`.

**Responsive breakpoints**: mobile-first, with tablet at 481px and desktop at 769px. Low-height viewports (< 650px) have special handling in Hero.
