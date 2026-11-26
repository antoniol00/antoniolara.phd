# antoniolara.phd

Personal academic website of Antonio Lara Gutiérrez, built with [Astro](https://astro.build).

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Content

The site is in English, Spanish, French and Simplified Chinese. English pages live at the root
(`/cv`), the others under a prefix (`/es/cv`, `/fr/cv`, `/zh/cv`); every page in
`src/pages/[...lang]/` is generated once per language, and the language menu in the header links to
the same page in the other languages. Spanish and French texts use gender-neutral wording.

- `src/i18n/config.ts` — the languages; `ui.ts` — every interface text per language (English is
  the reference, the type makes the others complete); `format.ts` — dates and numbers per language.
- `src/data/site.ts` — name, email, social links, navigation.
- `src/data/cv.ts` — CV sections (education, experience, awards…), each text in the four languages.
- `src/content/publications/*.md` — one file per publication (schema in `src/content.config.ts`).
  Covers/logos live in `src/assets/publications/`. Titles stay in their original language; Spanish
  titles carry `titleEn` (and `titleFr`, `titleZh`), and `detailsI18n` translates conference details.
- `src/content/activities/*.md` — one file per activity (talk, award, conference…): `date` (`YYYY-MM-DD`, or `YYYY-MM` if the day
  doesn't matter), optional `endDate` for multi-day events, `category`, `summary` (one line for the
  home page), `location`, `links`, related `publications`, optional `image`; the body is the detailed text.
- `src/content/projects/*.md` — one file per project (summary, tags, repo, links, related publications).
- `src/content/translations/{activities,projects}/{es,fr,zh}/<id>.md` — the translated texts of the
  activity or project with the same file name (title, summary, location or tags, and the body). Dates,
  links and related publications stay in the original. A missing translation falls back to English
  and is reported during the build (`[i18n] … has no es translation`).
- `src/data/authors.ts` — ORCID iDs of co-authors, linked from author names.
- `src/data/gallery.ts` — gallery photos hosted on Flickr, grouped by country (from each photo's
  Flickr embed code: page URL, image URL and size). Countries without photos show a placeholder.
  Country names in other languages come from their ISO code.
- Downloadable CVs — one per language, built from `docs/cv.tex` (English), `cv-es.tex`, `cv-fr.tex`
  and `cv-zh.tex`, which share their layout in `docs/cv-style.tex`. `node scripts/build-cv.mjs`
  compiles them with [Tectonic](https://tectonic-typesetting.github.io/) (or `latexmk -xelatex`)
  into `public/cv-antonio-lara-gutierrez[-es|-fr|-zh].pdf` (and `docs/cv.pdf`); Overleaf works too
  with the XeLaTeX compiler. The download buttons offer the CV in the page's language. When adding a
  publication or changing the CV, update every language here and in `src/data/cv.ts`.

## Deployment

The site is deployed on [Vercel](https://vercel.com) from the `main` branch (framework preset
**Astro**, build command `npm run build`, output directory `dist`) and served at
<https://antoniolara.phd>. The domain is registered with Cloudflare Registrar; DNS records point to
Vercel.

Every push to `main` triggers a production deploy; pushes to other branches get preview URLs.

The share image `public/og.png` is generated with `node scripts/og-image.mjs`.
