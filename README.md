# 3D Landing Pages Portfolio

10 unique, interactive 3D landing pages built with HTML, CSS, JavaScript, and Three.js. Each page has its own layout, design system, and live 3D hero animation.

## Live Pages

| # | Page | Industry |
|---|------|----------|
| 1 | [NexusAI](pages/01-tech-saas.html) | Tech / SaaS |
| 2 | [Skyline Estates](pages/02-real-estate.html) | Real Estate |
| 3 | [Savoré](pages/03-restaurant.html) | Restaurant |
| 4 | [PowerFit Pro](pages/04-fitness.html) | Fitness |
| 5 | [LUXÉ Mode](pages/05-fashion.html) | Fashion |
| 6 | [VaultX Finance](pages/06-finance.html) | Finance |
| 7 | [Wanderlust](pages/07-travel.html) | Travel |
| 8 | [MediCore](pages/08-medical.html) | Medical |
| 9 | [SoundWave](pages/09-music.html) | Music |
| 10 | [EduVerse](pages/10-education.html) | Education |

## Features

- Interactive 3D hero scenes (mouse + drag)
- Working navigation, mobile menus, modals
- Scroll animations and counters
- Fully responsive
- Vercel-ready static deployment

## Local Preview

Open `index.html` in your browser, or run a local server:

```bash
npx serve .
```

## Deploy to Vercel

```bash
npx vercel
```

Or connect this repo to [Vercel](https://vercel.com) — zero config needed.

## Structure

```
├── index.html          # Portfolio gallery
├── pages/              # 10 landing pages
├── css/site.css        # Shared UI (nav, modals, 3D stage)
├── js/live3d.js        # Interactive 3D engine
├── js/site.js          # Navigation & interactions
└── vercel.json         # Vercel config
```

## Tech Stack

- HTML5 / CSS3
- Vanilla JavaScript
- [Three.js r128](https://threejs.org/)
