import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/config';
import { parseDate, type ParsedDate } from '../i18n/format';

export { formatRange, parseDate, type ParsedDate } from '../i18n/format';

export type ActivityEntry = CollectionEntry<'activities'>;
export type Category = ActivityEntry['data']['category'];

/** Display order of the category filters. */
export const categories: Category[] = [
  'award',
  'talk',
  'conference',
  'publication',
  'research-stay',
  'competition',
  'training',
  'event',
  'teaching',
  'other',
];

/** An activity with its texts in one language. Render `source` for the body. */
export interface Activity {
  id: string;
  data: ActivityEntry['data'];
  source: ActivityEntry | CollectionEntry<'activityTranslations'>;
}

/** Sortable key; month-only dates sort as the end of the month. */
const sortKey = (d: ParsedDate) => d.year * 10000 + d.month * 100 + (d.day ?? 32);

export const monthKey = (d: ParsedDate) => `${d.year}-${String(d.month).padStart(2, '0')}`;

/** Newest first, with title, summary, location and body in `lang` (English when untranslated). */
export async function getActivities(lang: Lang): Promise<Activity[]> {
  const items = await getCollection('activities');
  const translations =
    lang === defaultLang ? [] : await getCollection('activityTranslations', (t) => t.id.startsWith(`${lang}/`));
  const byId = new Map(translations.map((t) => [t.id.slice(lang.length + 1), t]));

  return items
    .sort((a, b) => sortKey(parseDate(b.data.date)) - sortKey(parseDate(a.data.date)))
    .map((entry) => {
      const tr = byId.get(entry.id);
      if (lang !== defaultLang && !tr) console.warn(`[i18n] activity "${entry.id}" has no ${lang} translation`);
      return {
        id: entry.id,
        data: tr
          ? { ...entry.data, title: tr.data.title, summary: tr.data.summary, location: tr.data.location ?? entry.data.location }
          : entry.data,
        source: tr ?? entry,
      };
    });
}
