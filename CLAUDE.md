# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal academic website of Antonio Lara Gutiérrez (https://antoniolara.phd), a fully static Astro site deployed on Vercel.

## Commands

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # static output in dist/
npm run preview      # serve the built site
npx astro check      # type-check .astro/.ts files (no test suite or linter exists)
node scripts/og-image.mjs   # regenerate public/og.png (share image) from src/assets/profile.png
node scripts/build-cv.mjs   # rebuild the four CV PDFs from docs/cv*.tex (needs Tectonic or XeLaTeX)
```

`SITE_URL` and `BASE_PATH` env vars override the site URL and base path (see `astro.config.mjs`), e.g. for previews on another domain or a subpath.

## Deployment

Vercel builds from `main` (Astro preset, `npm run build`, output `dist`). Every push to `main` is a production deploy; other branches get preview URLs.

## Architecture

Content and data are separated from presentation; most edits are to content, not components.

- **Content collections** (`src/content.config.ts` defines Zod schemas, loaded with `glob` loaders):
  - `publications/*.md` — frontmatter only. Each has a `key` (`J1`, `J4`, `C1`… — the citation key used in the CV); `type` is `journal` or `conference`. Covers live in `src/assets/publications/` and are referenced by relative path (`../../assets/publications/x.png`).
  - `activities/*.md` — `date` is `YYYY-MM-DD` or `YYYY-MM` (month-only dates sort as end of month); optional `endDate`; `summary` is the one-liner on the home page, the body is the detail text on `/activities`. A `z.preprocess` keeps YAML dates as strings.
  - `projects/*.md` — summary, tags, repo, links.
- **Cross-references by publication key**: activities and projects list related publications via `publications: [C1, J4]`. `getPublicationLabels()` in `src/lib/publications.ts` maps keys to labels like "APIN 2026"; publication list items use the key as their HTML `id`, so `/publications#J4` anchors work.
- **Static data** in `src/data/`: `site.ts` (name, nav, socials), `cv.ts` (CV sections, research interests), `authors.ts` (ORCID iDs keyed by the author name *exactly* as written in publication `authors` arrays — `'Lara-Gutiérrez, A.'` is highlighted as self), `gallery.ts` (Flickr-hosted photos grouped by country; `src/lib/gallery.ts` derives thumb/full sizes from the Flickr URL suffix).
- **`src/lib/`**: sorting/formatting helpers per collection (`getPublications`, `getActivities`, `formatRange`, etc.). `url()` in `src/lib/url.ts` prefixes internal paths with the configured base — use it for internal links and `public/` assets rather than hardcoding `/`.
- **`BaseLayout.astro`** wraps every page: meta/OG tags, Google Fonts, Vercel Analytics, and `<ClientRouter />` (view transitions). Because of the client router, page scripts must initialize on `astro:page-load` (not `DOMContentLoaded`) and guard against double-binding. The page-change view transition is the site's only entrance animation (no scroll reveals).
- **Theming**: CSS variables in `src/styles/global.css`; dark mode is `:root[data-theme='dark']`, set from `localStorage` by an inline script in the layout and toggled in `SiteHeader.astro`. Light is the default. Spacing is on a 4px grid; motion uses `--ease` with `--dur-fast`/`--dur-menu`/`--dur-enter`. Navy is the one accent; the uppercase tracked style is reserved for section headings (as in the PDF CV), and activity category colours appear only as dots (`.cat-label`, `.cat-dot`) and in the activity calendar.
- **Languages**: en (root), es, fr, zh (Simplified) under `/es`, `/fr`, `/zh`. Pages live in `src/pages/[...lang]/` (`getStaticPaths = langStaticPaths`, `lang = langFromParam(Astro.params.lang)`); internal links go through `localUrl(path, lang)`. Interface texts are in `src/i18n/ui.ts` (typed against English), dates/numbers in `src/i18n/format.ts`, CV data in `src/data/cv.ts` (four languages per text). Activities and projects are translated in `src/content/translations/{activities,projects}/{es,fr,zh}/<same id>.md` (texts and body only). Spanish and French use gender-neutral wording; French strings use no-break spaces before `:` and inside « ». Any new content needs all four languages.
- The downloadable CVs are `public/cv-antonio-lara-gutierrez[-es|-fr|-zh].pdf`, built from `docs/cv.tex`, `cv-es.tex`, `cv-fr.tex`, `cv-zh.tex` (shared layout in `docs/cv-style.tex`) with `node scripts/build-cv.mjs` (Tectonic via `TECTONIC` or PATH, else latexmk -xelatex). A new publication also goes into the four CVs. `/news` redirects to `/activities`.
