# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build
npm run lint      # ESLint check
npm run preview   # Preview production build locally
```

No test framework is configured.

## Project Overview

A Romanian-language wedding invitation website for Anca & Marius (wedding: July 11, 2026). Built with React 19 + Vite, animated with Framer Motion. Fully static frontend — the RSVP form has no backend and simulates submission client-side only.

## Architecture

**`src/App.jsx`** — Orchestrates the full page sequence: 2.2s splash loader → Navigation → Hero → EventDetails → Story → Gallery → RSVP → Countdown → Footer + MusicToggle.

**`src/components/useScrollAnimation.jsx`** — Shared animation primitives. All components use the `useScrollAnimation()` hook and predefined Framer Motion variants (`fadeUp`, `fadeIn`, `scaleIn`, `slideLeft`, `slideRight`, `staggerContainer`). Use these instead of defining new variants.

**`src/index.css`** — Global design tokens as CSS custom properties: `--ivory`, `--gold`, `--champagne`, `--charcoal`, `--warm-gray`, font families (Cormorant Garamond serif, Montserrat sans), and easing functions (`--ease-elegant`). Use these variables for all styling.

**`src/components/Hero.jsx`** — Most complex component. Contains a canvas-based particle system (25–50 floating particles) and a 3D envelope opening animation. Dynamically adjusts flap animation based on viewport height.

The Hero has a two-phase reveal:
1. Clicking the envelope opens the flap and slides the invitation card upward out of the envelope.
2. Once card content has staggered in (~600ms later), the envelope-scene fades away and the card springs to the center of the hero section (larger, readable) using Framer Motion's `layoutId` FLIP animation. The card stays permanently — no dismiss. Scroll unlocks after ~2.8s.

`CardContent` is a shared sub-component used by both the in-envelope card and the zoomed card so content isn't duplicated. The zoomed card is rendered as a direct child of `<section.hero>` with class `.zoomed-invitation`, which overrides typography and padding via CSS cascade (no inline style duplication).

**Responsive breakpoints**: mobile-first, with tablet at 481px and desktop at 769px. Low-height viewports (< 650px) have special handling in Hero.

## Styling Approach

Components use inline styles (JS style objects) combined with CSS string injection via `<style>` tags inside components. There is no CSS modules or styled-components setup. Global variables from `index.css` are available everywhere.

## Language

All user-facing text is in **Romanian**. Keep it that way for any additions or modifications.

## Key Content Details

- **Wedding date**: July 11, 2026 at 15:00 (hardcoded in Countdown.jsx)
- **Couple**: Anca & Marius (monogram "A & M")
- **Photos**: `public/photos/1.jpg`, `2.jpg`, `3.jpg`, `couple.jpg`
- **Music**: `public/music.mp3` (currently missing; MusicToggle handles this gracefully)
- **Deployed to**: Vercel
