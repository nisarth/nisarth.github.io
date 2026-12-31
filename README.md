# nisarth.github.io

Portfolio site for Nisarth Patel, a freelance digital growth specialist (SEO,
AEO, GEO, AI automation, web development). Live at https://nisarth.github.io.

Built with Astro as a static site and deployed to GitHub Pages by GitHub
Actions on every push to `main`.

## Setup

```
npm install
git config core.hooksPath .githooks   # enable the em-dash pre-commit hook
npm run dev                            # http://localhost:4321
npm run build                          # em-dash check, build, sitemap, llms.txt
```

## Where things live

| Path | What it holds |
|---|---|
| `src/pages/` | Pages. URLs end in `.html` (`build.format: 'file'`) |
| `src/content/blog/` | Blog posts in Markdown, served at `/blog/<slug>.html` |
| `src/content/projects/` | Case studies, served at `/work/<slug>.html` |
| `src/data/` | Services, guides, glossary, checklists, confirmed facts |
| `src/components/`, `src/layouts/` | Shared Astro components and layouts |
| `src/styles/global.css` | Design tokens. See `DESIGN.md` |
| `public/` | Static files copied as is (fonts, icons, downloads, robots.txt) |
| `tools/` | Build helpers and checks |

## Scripts

| Command | What it does |
|---|---|
| `npm run build` | Full production build into `dist/` |
| `npm run check:dashes` | Fails if any em dash is found |
| `npm run verify` | Structured data, internal links, nav and form checks (the last two need a Playwright browser) |
| `npm run indexnow` | Dry run of an IndexNow ping. Add `-- --send` after a deploy is live |

## Site address

The address is set once, in `src/data/site.json`. The build, sitemaps,
robots.txt, llms.txt, IndexNow, PDFs, and tests all read it from there. After
changing it, run `npm run build`, `npm run verify:domain`, `npm run gen:pdfs`,
and `npm run gen:og`.

`npm run verify:mobile` opens every built page at phone width and reports
sideways scrolling and console errors.

## Blog posts

- New posts are Markdown files in `src/content/blog/`. The front matter schema
  is in `src/content.config.ts`.
- Set `noindex: true` to keep a post online but out of lists, hubs, related
  links, and the sitemap. Add `supersededBy: '<slug>'` to point readers at the
  post that replaces it. GitHub Pages cannot redirect, so posts are never
  deleted.
- When a post is edited, update `modified` to the real date of the edit.

## Rules

Project rules are in `CLAUDE.md`: no em dashes, plain words, no invented facts,
and never change or remove a published URL.
