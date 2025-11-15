# HackArts — Vite React Website

This is a starter Vite + React website scaffold for "HackArts" — a design hackathon with a Harry Potter-inspired magical theme.

Features included:

- **Majestic Loading Screen** with animated prophecy storytelling and magical particle effects
- Fixed top NavBar with magical hover effects and mobile hamburger
- Hero section with wand-typing animation, floating candles/sparkles
- About, Theme, Schedule, Venue, Registration, Sponsors, Contact, Footer components
- CSS variables and cinematic styling (dark, parchment, gold accents)
- Data-driven schedule & sponsors via `src/data`
- Placeholder SVG assets in `public/assets` (replace with high-quality artwork)
- Full Tailwind CSS integration with custom animations and magical utilities

Quick start
1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

3. Build

```powershell
npm run build
```

Customization
- Replace placeholder images in `public/assets/` with proper Hogwarts/Harry Potter-inspired imagery (ensure you have rights to use them).
- Update `src/data/scheduleData.js` and `src/data/sponsorsData.js` with real content.
- Change event dates/locations in `src/components/Hero.jsx` and `src/components/Footer.jsx`.
- Fonts: include desired fonts (e.g., Cinzel Decorative, IM Fell English) by adding `<link>` tags in `index.html` or via a font loader. These are not bundled by default.

Accessibility & notes
- The forms are currently frontend-only and show placeholder alerts. Connect them to a backend or serverless endpoint when ready.
- Alt text and semantic sections are included; test further with screen readers.

Next steps (suggested)
- Add more refined animations (canvas particle system for floating sparkles)
- Add real sponsor logos and tiers
- Hook registration and contact forms to an API
- Replace placeholder favicon with an actual crest `.ico`
