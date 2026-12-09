# Shweta Danej · personal site

Built with **Astro** and **Claude Code**. Static, fast, no trackers.

## Edit the content

Almost everything is in **`src/data/site.ts`**: your text, services, case studies, tools, experience, FAQ and links. Lines marked `TODO` need your input.

| What | Where |
| --- | --- |
| All page text (bio, services, results, tools, FAQ) | `src/data/site.ts` |
| Your photo | `src/assets/shweta.jpg` (replace the file, keep the name) |
| Blog posts | `src/content/blog/*.md` (one Markdown file per post) |
| Colours (day and night garden) | `src/styles/global.css` (top of the file) |
| Pages | `src/pages/` — Home, About, Services, Work, Blog, Contact |
| Logo | `src/components/Logo.astro` (favicon: `public/favicon.svg`) |

**Add a blog post:** copy an existing `.md` file in `src/content/blog/`, change the title, description and date at the top, and write below. Set `draft: true` to hide it.

## Contact form (sends to your email)

1. Go to <https://web3forms.com>, enter your email address, and they email you an **access key**.
2. Use shwetadanej@gmail.com, then paste the key into `web3formsKey` in `src/data/site.ts`.

Until a key is set, the form opens the visitor's email app instead, so nothing is lost.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev      # opens http://localhost:4321
npm run build    # builds the final site into dist/
```

## Put it on GitHub

1. Create a new **public** repository on GitHub, e.g. `shweta-site`.
2. In this folder:

```bash
git init
git add .
git commit -m "First version of my site"
git branch -M main
git remote add origin https://github.com/shwetadanej/shweta-site.git
git push -u origin main
```

## Hosting: pick one

### Option A: Airpanel (Seahawk's panel, recommended)
Share the GitHub repo link with your office manager. Build settings:

- Build command: `npm run build`
- Output folder: `dist`
- Node version: 22
- Environment variable: `SITE_URL` = the final address, e.g. `https://shweta.seahawkmedia.com`

### Option B: GitHub Pages (free public link)
1. On GitHub, open the repo → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push any change (or open **Actions → Deploy to GitHub Pages → Run workflow**).
4. The site appears at `https://shwetadanej.github.io/shweta-site/` in about a minute.

The included workflow (`.github/workflows/deploy.yml`) handles the build and the sub-folder path automatically.

Every later `git push` updates the live site.
