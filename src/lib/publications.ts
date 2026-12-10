import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';
import { url } from './url';

export type Publication = CollectionEntry<'publications'>;

/** Display order of the publication groups (labels in src/i18n/ui.ts → publications.types). */
export const publicationTypes = ['journal', 'conference'] as const;

/** Newest year first; within a year, journals before conferences, then by key. */
export async function getPublications(): Promise<Publication[]> {
  const items = await getCollection('publications');
  return items.sort(
    (a, b) =>
      b.data.year - a.data.year ||
      publicationTypes.indexOf(a.data.type) - publicationTypes.indexOf(b.data.type) ||
      b.data.key.localeCompare(a.data.key, undefined, { numeric: true }),
  );
}

/**
 * `pdf` is a URL or a file in public/ ("/papers/x.pdf"); the latter gets the base path,
 * or the full site URL when `absolute` (citations are read outside the site).
 */
export function pdfUrl(pdf: string, absolute = false): string {
  if (!pdf.startsWith('/')) return pdf;
  return absolute ? new URL(url(pdf), import.meta.env.SITE).href : url(pdf);
}

/** Where the reader should land: DOI first, then open copies, then the venue. */
export const publicationLink = (pub: Publication['data'], absolute = false) =>
  pub.doi
    ? `https://doi.org/${pub.doi}`
    : (pub.url ?? (pub.pdf ? pdfUrl(pub.pdf, absolute) : undefined) ?? pub.venueUrl);

/**
 * Translation of a non-English title for readers of `lang`, or undefined when none is needed:
 * titles with `titleEn` are in Spanish, so Spanish readers get none.
 */
export function titleTranslation(pub: Publication['data'], lang: Lang): string | undefined {
  if (!pub.titleEn || lang === 'es') return undefined;
  if (lang === 'fr') return pub.titleFr ?? pub.titleEn;
  if (lang === 'zh') return pub.titleZh ?? pub.titleEn;
  return pub.titleEn;
}

/** Venue details (place, dates, pages) in `lang`. */
export const publicationDetails = (pub: Publication['data'], lang: Lang) =>
  (lang !== 'en' && pub.detailsI18n?.[lang]) || pub.details;

/** Short human label per publication key, e.g. "J4" → "APIN 2026", "C1" → "RECSI 2026". */
export async function getPublicationLabels(): Promise<Map<string, string>> {
  const items = await getCollection('publications');
  return new Map(
    items.map(({ data }) => {
      const abbr = data.abbr ?? data.key;
      return [data.key, /\d{4}/.test(abbr) ? abbr : `${abbr} ${data.year}`];
    }),
  );
}
