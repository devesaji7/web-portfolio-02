# Tactile Atelier Portfolio

An open-source portfolio for product, UI/UX and brand designers. Vite, React, strict TypeScript, Tailwind CSS and three.js, built to a static `dist/` folder.

| Home | Case study | Mobile |
| --- | --- | --- |
| `docs/home.png` | `docs/case.png` | `docs/mobile.png` |

**Config Studio:** [Open the external configurator](https://github.com/atelier-author/config-studio)

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/atelier-author/atelier-portfolio)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)
[![Deploy to GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-181717?style=for-the-badge&logo=github)](https://github.com/atelier-author/atelier-portfolio/fork)

## Quick start

```bash
npm ci
npm run dev
```

## Make it yours

| File | Controls |
| --- | --- |
| `config/portfolio.config.ts` | Identity, socials, sections, experience, clients, archive, shipped URLs, inquiry routing |
| `config/theme.config.ts` | Four palettes, default mode, switches, geometry |
| `config/seo.config.ts` | Canonical URL, titles, `llms.txt` |

Empty social strings hide their icon. Empty `experience`, `brandArchive` or `testimonials` arrays hide their sections.

Sample names, clients, quotes and metrics are fictional. Replace them before publishing.

## Add a journal essay

Drop one `.md` file into `content/journal/`:

```md
---
title: My essay
thesis: One line summary.
date: 2026-01-20
topic: Process
featured: false
cover: studio
---
Body text. Use `> [!NOTE]`, tables, and ```tokens blocks. Images: ![alt](media:studio)
```

## Add a case study

Drop one `.md` file into `content/work/`. Copy `harvest-supply.md` as a starting point. `desktop`, `mobile`, `beforeImage` and `afterImage` accept either a built-in `screen:name`, the file name of an image in `src/assets/media/`, or a URL. Hotspots are percentages of the screen.

## Images

Put your own files in `src/assets/media/` and refer to them by name without the extension. They are inlined into the single HTML file, so compress them first.

## Licence

MIT. See `LICENSE`.
