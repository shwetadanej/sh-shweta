# Shweta: personal site

Static Astro site. No UI framework, about 4 KB of JavaScript in total, and Lighthouse 100/100/100/100.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds to dist/
npm run preview
```

## Editing content

All copy is stored in `src/content/`. Components contain no hard-coded text.

| What | File |
|---|---|
| Name, roles, email, socials, availability, nav, small UI labels | `src/content/site.json` |
| Home hero lede, CTA, section titles | `src/content/pages/home.md` |
| Work page intro | `src/content/pages/work.md` |
| About bio (Markdown body), tools, "playing with" | `src/content/pages/about.md` |
| Contact page copy | `src/content/pages/contact.md` |
| Services ("What I do") | `src/content/services.json` |
| Experience timeline | `src/content/experience.json` |
| Projects (one Markdown file each, body = case study) | `src/content/projects/*.md` |

Schemas are defined in `src/content.config.ts`. If a field is wrong or missing, the build fails and the error names the file.

### Projects

```yaml
---
title: Project name
client: Who it was for
year: 2026
role: What you did
stack: [Astro, WordPress]
summary: One or two sentences (max 220 chars).
outcome: Optional headline result, shown big on the case study
url: https://live-site.example   # optional
repo: https://github.com/...      # optional
cover: ./images/cover.jpg         # optional, relative to the .md file; optimised automatically
coverAlt: Describe the image
featured: true                    # show on the home page (first 3)
order: 1                          # lower = earlier
draft: false                      # true = hidden in production
---
```

**All five projects are placeholders.** Replace or delete them before launch.

An optional portrait for the About page goes in `about.md` as `portrait: ./me.jpg` plus `portraitAlt`. Without one, a monogram is shown.

## Before deploying

1. Set your real domain in `astro.config.mjs` (`SITE_URL`) and in `public/robots.txt`.
2. Replace `hello@example.com` and the `your-handle` social links in `site.json`.
3. Optional: regenerate `public/og-default.png`, the 1200×630 social share image.

The repo includes a `netlify.toml` (long-lived caching for hashed assets, plus security headers). The output is plain static files, so Cloudflare Pages, Vercel and GitHub Pages also work with build command `npm run build` and output directory `dist`.

## Design system

- **Type:** Fraunces (variable: `wght`, `opsz`, `SOFT`, `WONK`) for headlines and body text, JetBrains Mono for labels. Both are self-hosted through Astro's Fonts API, with metric-matched fallbacks (no layout shift).
- **Colour:** three tokens only: `--ink`, `--paper`, `--signal`. Dark mode swaps ink and paper. All tokens are in `src/styles/tokens.css`.
- **Signature detail:** `src/components/LivingHeadline.astro` and `src/scripts/living-headline.ts`. Letters in the hero gain weight, softness and colour as the cursor approaches. A wave runs through them on load, and on tap for touch devices. The effect is disabled for `prefers-reduced-motion`. The Work list echoes it with CSS only: titles "inflate" on hover or focus and the project details unfold.
- **Theme toggle:** follows the OS setting by default. A manual choice is saved in `localStorage`. Without JavaScript the toggle is hidden and the OS setting still applies.
- **Page transitions:** cross-document `@view-transition` (CSS only).

## Checked

- `astro check`: 0 errors.
- axe (WCAG 2.2 AA + best practices): 0 violations on every page, in light and dark.
- Lighthouse (mobile): 100 in all four categories. LCP 0.8 s, CLS 0.
