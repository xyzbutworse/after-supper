# AFTER SUPPER

An interactive comfort-food landing page that reconstructs one family dinner backwards through time.

The project now ships in two forms:

1. **`dist/` — dependency-free production build.** This is the fastest way to view or deploy the finished experience. It contains all generated visual assets and native JavaScript interactions.
2. **React/Vite source — `src/` + `public/`.** Use this when you want to continue editing the component architecture or GSAP choreography.

## Run the finished build immediately

No install required:

```bash
node serve.mjs
```

Open `http://127.0.0.1:4173`.

You can also deploy the contents of `dist/` directly to Netlify, Cloudflare Pages, GitHub Pages, Vercel static hosting, or any ordinary web server.

## Run the React/Vite source

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Interaction model

- Scroll backwards through seven dinner states.
- Use the right-side timeline to jump through the evening.
- Arrow keys move between states.
- `R` restarts the dinner.
- In `SECONDS`, inspect the marked plate.
- In `RECIPE`, inspect the centre dish.
- At `19:14 — Everyone was still here`, six table objects become inspectable memories.
- `Esc` closes a memory.
- Reduced-motion preferences are respected.

## Generated visual system

`public/assets/` and `dist/assets/` contain the art-directed generated assets:

- after-dinner master table
- before/served master table
- second-helping plate
- tomato stew bowl
- water glass
- sauce-stained serving spoon
- linen napkin
- handwritten recipe card

The frontend combines master photographic states with individually controlled object layers so the reconstruction reads as physical time reversing rather than a slideshow.
