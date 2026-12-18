# Mischief & Miles — Harry Potter Birthday Gift Site

A lighthearted, comedy-filled, single-page Harry Potter-themed **Birthday Gift Website** built with React, Tailwind CSS v4, and Framer Motion.

## Quick Setup & Customization

### 1. Add Your Real Character Images
Drop these three images inside `public/images/` (already wired in code with `object-cover object-top`, plus illustrated SVG fallbacks until you add them):
- `public/images/harry.png`
- `public/images/hermione.png`
- `public/images/snape.png`

### 2. Drop In Your Real Names, Birthday Details & Inside Jokes
All personal placeholders live in **one file**:
- [`src/data/storyContent.ts`](src/data/storyContent.ts)

Edit the clearly labeled variables at the top:
- `PLACEHOLDER_HER_NAME`, `PLACEHOLDER_HER_NICKNAME`
- `PLACEHOLDER_BIRTHDAY_AGE`, `PLACEHOLDER_BIRTHDAY_DATE`
- `PLACEHOLDER_YOUR_NAME`, `PLACEHOLDER_HER_HOUSE`, `PLACEHOLDER_MILES_APART`
- `STORY_MILESTONES`, `POLAROID_MEMORIES`, `HER_MAGICAL_PROFILE`, and `CLOSING_LETTER`

*(Optional: drop Polaroid/profile photos in `public/images/` and set e.g. `"./images/mem-1.jpg"`.)*

## Running & Deploying

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Both [`vercel.json`](vercel.json) and [`netlify.toml`](netlify.toml) are preconfigured for `npm run build` -> `dist`.
