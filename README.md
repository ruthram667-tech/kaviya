# Happy Birthday, Kaviya! — Multi-Page Hogwarts Spellbook Edition

A multi-page, animated Harry Potter-themed **Birthday Gift Website** featuring continuous background music (`./audio/theme.mp3`), an interactive **Harry Potter Birthday Spellbook** with page-by-page 3D turning spreads, an interactive **Birthday Cake Wish Spell**, a personal **Final Voice Wish** player (`./audio/last-wish.mp4`), and a **Mischief Managed** starlit ending.

## Structure
- **Entrance**: Headphones & Private Viewing disclaimer + Crimson Wax Seal + `"Alohomora"` camera-zoom warp.
- **Page 1 — Welcome**: `"Happy Birthday, Kaviya!"` banner, Hogwarts Express / Forest / Flapping Snowy Owl flight scene.
- **Page 2 — The Hogwarts Birthday Spellbook**: Interactive 3D turning book (`I. Harry`, `II. Hermione`, `III. Snape (Page 394)`, `IV. The Hogwarts Birthday Decree`).
- **Page 3 — Cake Spell**: `"Light the Candles"` ignition glow and birthday toast.
- **Page 4 — Final Voice Wish & Finale**: Plays `./audio/last-wish.mp4` (pausing background music cleanly) + Night-sky fireworks + `"Mischief Managed"`.

## Running & Building

```bash
npm install
npm run dev
npm run build
```

Configured for both [`vercel.json`](vercel.json) and [`netlify.toml`](netlify.toml).
