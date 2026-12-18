# Happy Birthday, Kaviya! — 2,190 Days of Magic

A lighthearted, comedy-first Harry Potter-themed **Birthday Gift Website** celebrating **2,190 days of unspoken bond** (and 730 in-person days), built with React, Tailwind CSS v4, and Framer Motion.

## Assets & Customization
- **Images**: [`public/images/harry.png`](public/images/harry.png), [`public/images/hermione.png`](public/images/hermione.png), [`public/images/snape.png`](public/images/snape.png), and [`public/images/hogwarts.jpg`](public/images/hogwarts.jpg).
- **Story Copy & Placeholders**: [`src/data/storyContent.ts`](src/data/storyContent.ts).

## Running & Deploying

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Both [`vercel.json`](vercel.json) and [`netlify.toml`](netlify.toml) are configured (`npm run build` -> `dist`). If `node_modules/` was previously tracked in Git, untrack it once before pushing:

```bash
git rm -r --cached --ignore-unmatch node_modules dist tsconfig.tsbuildinfo
git add .
git commit -m "Update Kaviya birthday edition with real images"
git push
```
