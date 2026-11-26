import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/config';

export type ProjectEntry = CollectionEntry<'projects'>;

/** A project with its texts in one language. Render `source` for the body. */
export interface Project {
  id: string;
  data: ProjectEntry['data'];
  source: ProjectEntry | CollectionEntry<'projectTranslations'>;
}

/** Featured first, then newest, then by title; texts in `lang` (English when untranslated). */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const items = await getCollection('projects');
  const translations =
    lang === defaultLang ? [] : await getCollection('projectTranslations', (t) => t.id.startsWith(`${lang}/`));
  const byId = new Map(translations.map((t) => [t.id.slice(lang.length + 1), t]));

  return items
    .sort(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        b.data.year - a.data.year ||
        a.data.title.localeCompare(b.data.title),
    )
    .map((entry) => {
      const tr = byId.get(entry.id);
      if (lang !== defaultLang && !tr) console.warn(`[i18n] project "${entry.id}" has no ${lang} translation`);
      return {
        id: entry.id,
        data: tr
          ? {
              ...entry.data,
              title: tr.data.title ?? entry.data.title,
              summary: tr.data.summary,
              tags: tr.data.tags ?? entry.data.tags,
            }
          : entry.data,
        source: tr ?? entry,
      };
    });
}
