## Language

All user-facing text is in **Romanian**. Keep it that way for any additions or modifications.

## Key Content Details

- **Wedding date**: July 11, 2026 at 15:00 (hardcoded in Countdown.jsx)
- **Couple**: Anca & Marius (monogram "A & M")
- **Photos**: `public/photos/1.webp`, `2.webp`, `3.webp`, `couple.webp` (converted from JPG with `sharp`; originals kept as fallback). Run `/optimize-images` to re-convert after adding new photos.
- **Music**: `public/music.mp3` (currently missing; MusicToggle handles this gracefully)
- **Deployed to**: Vercel

## RSVP Backend

- **Google Sheet ID**: `1tXecDgTIFRuWqIjazAI1DG7K7tgPnDqBqEqxyeDkDhk` (private, only accessible to owner)
- **Apps Script endpoint**: stored in `SCRIPT_URL` constant at the top of `src/components/RSVP.jsx`
- **Sheet columns**: Timestamp | Participă | Nume (nu participă) | Adulți | Adult 1 - Nume | Adult 1 - Meniu | Adult 2 - Nume | Adult 2 - Meniu | Copii | Cazare
- **Menu options**: `normal` / `vegetarian` / `copii`
- When redeploying the Apps Script (e.g. after schema changes), update `SCRIPT_URL` in `RSVP.jsx` with the new web app URL.
