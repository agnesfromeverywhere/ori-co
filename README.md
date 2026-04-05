# ORI & CO. — Agency Website

Premium React marketing agency website. Built with React + Vite + CSS Modules.

## Stack
- React 18
- Vite 5
- Plain CSS (design tokens via CSS variables)
- Google Fonts: Cormorant Garamond, DM Sans, Geist Mono

## Project Structure

```
src/
├── components/
│   ├── Nav.jsx / Nav.css          — Sticky nav with scroll-aware active links
│   ├── Hero.jsx / Hero.css        — Full-height hero with stats bar
│   ├── Marquee.jsx / Marquee.css  — Scrolling service ticker
│   ├── Services.jsx / Services.css — Service rows with hover interactions
│   ├── Process.jsx / Process.css  — Dark 4-step process section
│   ├── Pricing.jsx / Pricing.css  — 3-tier pricing cards
│   └── CtaFooter.jsx / CtaFooter.css — CTA strip + footer
├── hooks/
│   └── useReveal.js               — IntersectionObserver scroll reveal
├── styles/
│   └── global.css                 — Design tokens + reset + shared styles
└── App.jsx                        — Root component, global reveal observer
```

## To add a new section
1. Create `src/components/NewSection.jsx`
2. Create `src/components/NewSection.css`
3. Import and add `<NewSection />` in `App.jsx`

## To update services
Edit the `services` array in `Services.jsx` — no other files need changing.

## To update pricing
Edit the `plans` array in `Pricing.jsx` — no other files need changing.

## Local development
```bash
npm install
npm run dev
```

## Deploy to Vercel
```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: GitHub
# Push to GitHub → import repo in vercel.com → auto-deploys on every push
```

## Design tokens
All colours, fonts, and timing values are in `src/styles/global.css` under `:root`.
Change them once — they update everywhere.

## Colour palette
- Background: #f7f5f1
- Surface: #f0ede7
- Dark: #141210
- Gold accent: #b8955a
- Warm brown: #7c5c3a
- Text: #141210
- Secondary: #6b6558
