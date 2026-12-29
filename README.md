<p align="center">
  <img src="docs/assets/hero-banner.svg" alt="Tactile Atelier Portfolio — template by Sajitha Heshan (@heshansajitha)" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-0F3A4A?style=for-the-badge" alt="License: MIT"></a>
  <a href="https://github.com/devesaji7/web-portfolio-02"><img src="https://img.shields.io/badge/GitHub%20Pages-Ready-0F3A4A?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages ready"></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.9">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/three.js-0.180-111111?style=for-the-badge&logo=threedotjs&logoColor=white" alt="three.js">
</p>

<h1 align="center">Tactile Atelier Portfolio</h1>

<p align="center">
  <strong>An open-source portfolio template for product, UI/UX and brand designers.</strong><br>
  Editorial typography, tactile surfaces, live three.js stages — and a single static HTML file at the end.
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/devesaji7/web-portfolio-02"><img src="https://vercel.com/button" alt="Deploy with Vercel"></a>
  <a href="https://dash.cloudflare.com/?to=/:account/pages/new/provider/github"><img src="https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Deploy to Cloudflare Pages"></a>
  <a href="https://github.com/devesaji7/web-portfolio-02/fork"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-181717?style=for-the-badge&logo=github&logoColor=white" alt="Deploy to GitHub Pages"></a>
</p>

<img src="docs/assets/divider.svg" alt="" width="100%">

## ◆&ensp;See it in the wild

<sub>Real screenshots of the production build (`dist/index.html`, served locally and captured in headless Chromium). Demo identity on screen is the template's sample persona — `config/portfolio.config.ts` is intentionally untouched; swap in your own details and it is yours.</sub>

<table>
  <tr>
    <th width="72%">Desktop — Home</th>
    <th width="28%">Mobile — Home</th>
  </tr>
  <tr>
    <td><img src="docs/home-desktop.jpg" alt="Desktop home page — Elliot Marsh demo hero with phone screens"></td>
    <td><img src="docs/home-mobile.jpg" alt="Mobile home page — stacked hero, copy-email and discovery-call actions"></td>
  </tr>
</table>

<p align="center"><sub><strong>Case study spread</strong> — metrics strip, before/after slider, hotspots and process notes</sub></p>
<p align="center"><img src="docs/case-desktop.jpg" alt="Case study page — Harvest Supply Checkout with outcome metric" width="88%"></p>

<img src="docs/assets/divider.svg" alt="" width="100%">

## ◆&ensp;Highlights

| ◆ | Feature | What it means for you |
|---|---|---|
| ◈ | **Single-file output** | JS, CSS and imagery inlined into one `dist/index.html` (≈1.3 MB gzipped). Drop it on any static host — no server rules, no rewrites. |
| ◈ | **Hash routing** | `/`, `/#/work`, `/#/journal/…` — deep links work on GitHub Pages, Netlify, Vercel and plain static servers alike. |
| ◈ | **Markdown content** | Case studies in `content/work/`, essays in `content/journal/`. Frontmatter in, rendered page out. No CMS to run. |
| ◈ | **Four palettes × light/dark** | Deck Teal, Skyline Yellow, Gilded Metropolis, Corporate Pine — switchable at runtime, readable in `config/theme.config.ts`. |
| ◈ | **three.js stages** | The hero phone stage and system core are real WebGL scenes (`src/components/three/`), not videos. |
| ◈ | **⌘K command palette** | Jump anywhere without touching the mouse; plus a template credit modal in the footer. |
| ◈ | **Generated SEO** | One canonical URL in `config/seo.config.ts` generates sitemap, RSS, `llms.txt`, robots and social meta. |
| ◈ | **Inquiry routing built in** | Brief-builder contact page sends via mailto by default, or Web3Forms / Formspree / WhatsApp when configured. |
| ◈ | **Shipped-sites sync** | Optionally pull live-site metadata into case studies — with SSRF-safe fetching (see `scripts/sync-projects.ts`). |
| ◈ | **Verified attribution** | A build-time integrity check keeps the template credit intact in code, markup and output. Forks can re-encode their own credit in one command. |

<img src="docs/assets/feature-strip.svg" alt="Single-file build, Markdown content, generated SEO" width="100%">

<img src="docs/assets/divider.svg" alt="" width="100%">

## ◆&ensp;Stack

| Layer | Choice |
|---|---|
| App | React 19 + React DOM 19, strict TypeScript 5.9 |
| Build | Vite 7 with `vite-plugin-singlefile` → one self-contained HTML file |
| Styling | Tailwind CSS 4 (Vite plugin), Fontsource variable fonts |
| 3D | three.js 0.180 (hero phone stage, system core) |
| Content | unified · remark-parse · remark-gfm · rehype-stringify |
| Assets | sharp — `scripts/optimize-assets.ts` turns source JPGs into inlined WebP |
| Icons | Font Awesome 7 (SVG core + React component) |
| Deploy | GitHub Actions → GitHub Pages (workflow included) |

## ◆&ensp;Quick start

```bash
npm ci
npm run dev        # http://localhost:5173
```

```bash
npm run build      # → dist/index.html  (verify runs in CI around it)
npm run preview    # smoke-test the production file
```

## ◆&ensp;Deploy

**GitHub Pages (included).** Push or merge to `main`, then in the repo:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` syncs projects, generates SEO,
verifies the template credit, builds, verifies again, and publishes `dist/`.

**Vercel / Cloudflare Pages.** Use the buttons at the top — no build
configuration needed beyond the defaults (`npm run build`, output `dist`).

<details>
<summary><strong>▶&ensp;Make it yours — configuration map</strong></summary>

| File | Controls |
|---|---|
| `config/portfolio.config.ts` | Identity, socials, sections, experience, clients, archive, shipped URLs, inquiry routing |
| `config/theme.config.ts` | Four palettes, default mode, preset/mode switches, geometry |
| `config/seo.config.ts` | Canonical URL, title template, description, `llms.txt` lines |
| `index.html` | Document title, meta description, social image (set absolute URLs once deployed) |

Empty social strings hide their icon. Empty `experience`, `brandArchive` or
`testimonials` arrays hide those sections.

> ⚠️ Sample names, clients, quotes and metrics are fictional demo data.
> Replace them in the config and `content/` before presenting the site as your own portfolio.

</details>

<details>
<summary><strong>▶&ensp;Add a case study or journal essay</strong></summary>

Drop one `.md` file into `content/work/` (copy `content/work/harvest-supply.md`
as a starting point) or `content/journal/`. Frontmatter keys carry title,
metrics, imagery and hotspots; the body supports notes callouts, tables and
`` ```tokens `` blocks. Images: `![alt](media:studio)` resolves to
`src/assets/media/studio.webp`.

`desktop`, `mobile`, `beforeImage` and `afterImage` accept a built-in
`screen:name`, a file name in `src/assets/media/`, or a URL. Hotspot
coordinates are percentages of the screen.

</details>

<details>
<summary><strong>▶&ensp;Scripts &amp; project layout</strong></summary>

| Command | Purpose |
|---|---|
| `npm run dev` / `build` / `preview` | Vite development, production build, local preview |
| `npx tsx scripts/generate-seo.ts` | Regenerate sitemap / RSS / robots / `llms.txt` from `config/seo.config.ts` |
| `npx tsx scripts/sync-projects.ts` | Fetch metadata for `shippedSites` URLs into `generated/projects.json` |
| `npx tsx scripts/optimize-assets.ts` | Rebuild WebP derivatives in `src/assets/media/` from `raw/` |
| `npx tsx scripts/verify-atelier-core.ts pre\|post` | Fail the build if the template credit is missing or altered |
| `npx tsx scripts/encode-credit.ts "Name" "@handle" "Template" "studioUrl" "sourceUrl"` | Re-encode your own creator credit, then paste the output into `src/lib/core/atelier-tokens.ts`, the `index.html` banner and `LICENSE` |

```text
config/            portfolio · theme · seo configuration
content/work/      case studies (Markdown + frontmatter)
content/journal/   essays
src/app/           routes: home · work · archive · process · journal · about · resume · contact
src/components/    home sections · three.js stages · shell (header, footer, palette, credit modal)
src/lib/core/      atelier tokens + encoded creator credit
scripts/           seo generation · project sync · asset optimizer · credit verifier/encoder
public/            favicon · og image · generated crawler files
docs/              screenshots + animated SVG artwork used in this README
dist/              the single-file build output (git-ignored)
```

**Good to know:** because everything is inlined into one HTML file, keep
images in `src/assets/media/` lean — compress before you commit them, or run
the optimizer script.

</details>

<img src="docs/assets/divider.svg" alt="" width="100%">

## ◆&ensp;License

MIT — free to use, modify and publish, including commercially.
See [`LICENSE`](LICENSE). If you fork this template, re-encode the creator
credit with your own details (one command, above) so the footer modal and
build-time check point to you.

<img src="docs/assets/divider.svg" alt="" width="100%">

## ◆&ensp;Credit

<p align="center"><img src="docs/assets/credit-card.svg" alt="Credit card — Designed and engineered by Sajitha Heshan, @heshansajitha" width="100%"></p>

<table align="center">
  <tr><th align="left">Layer</th><th align="left">Detail</th></tr>
  <tr><td><strong>Creator</strong></td><td><strong>Sajitha Heshan</strong></td></tr>
  <tr><td><strong>Handle</strong></td><td><a href="https://github.com/heshansajitha"><strong>@heshansajitha</strong></a></td></tr>
  <tr><td><strong>Template</strong></td><td>Tactile Atelier Portfolio</td></tr>
  <tr><td><strong>Source</strong></td><td><a href="https://github.com/devesaji7/web-portfolio-02">github.com/devesaji7/web-portfolio-02</a></td></tr>
  <tr><td><strong>License</strong></td><td>MIT — see <a href="LICENSE"><code>LICENSE</code></a></td></tr>
  <tr><td><strong>Built with</strong></td><td>React 19 · Vite 7 · strict TypeScript · Tailwind CSS 4 · three.js</td></tr>
</table>

<p align="center">
  <sub>Credit is encoded in <code>src/lib/core/atelier-tokens.ts</code>, shown in the footer credit modal (<code>&lt;/&gt;</code>), bannered in <code>index.html</code>, and verified on every CI build.</sub>
</p>

<p align="center">
  <a href="https://github.com/heshansajitha"><img src="https://img.shields.io/badge/GitHub-@heshansajitha-0F3A4A?style=for-the-badge&logo=github&logoColor=white" alt="GitHub — @heshansajitha"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-FFB000?style=for-the-badge" alt="License — MIT"></a>
</p>

<p align="center"><em>Thank you for using this template — make it yours, and ship something beautiful. ◆</em></p>
