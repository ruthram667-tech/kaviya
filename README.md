# Mischief & Miles — Interactive Harry Potter Friendship Gift Site

A whimsical, witty, single-page React + Tailwind CSS + Framer Motion gift experience celebrating a long-distance friendship with Hogwarts atmosphere, interactive 3D cards, a scroll-animated Marauder's Map, Polaroid inside jokes, and synthesized ambient magic audio.

## Quick Customization (Drop In Your Real Details!)

All personal details, inside jokes, character roasts, milestones, and image paths live in **one clearly labeled file**:

- [`src/data/storyContent.ts`](src/data/storyContent.ts)

### What to Edit in `src/data/storyContent.ts`
1. **Core Variables** at the top of the file:
   - `PLACEHOLDER_HER_NAME`
   - `PLACEHOLDER_HER_NICKNAME`
   - `PLACEHOLDER_YOUR_NAME`
   - `PLACEHOLDER_HER_HOUSE` (`'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin'`)
   - `PLACEHOLDER_MILES_APART`
   - `PLACEHOLDER_FRIENDSHIP_YEARS`
2. **Real Photos & Portraits**:
   - Place your real photos in `public/photos/` (create the folder if needed).
   - Update `portraitUrl` on `TRIO_CHARACTERS` and `HER_MAGICAL_PROFILE`, and `photoUrl` on `POLAROID_MEMORIES` (e.g. `"/photos/memory-1.jpg"`).
   - Leaving any `portraitUrl` or `photoUrl` empty (`""`) automatically renders custom-illustrated SVG artwork!
3. **Story Milestones & Inside Jokes**:
   - Edit `STORY_MILESTONES` (`How We Met`, `The Funniest Incident`, `Biggest Chaos Moment`, `The Long-Distance Era`, `What's Next`) and `POLAROID_MEMORIES`.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```
