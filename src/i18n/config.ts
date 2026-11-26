/**
 * Site languages. English lives at the root (/cv); the others under a prefix (/es/cv).
 * Every page in src/pages/[...lang]/ is generated once per language.
 */
export const langs = ['en', 'es', 'fr', 'zh'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'en';

export const languages: Record<
  Lang,
  {
    /** Name in its own language, for the language menu. */
    name: string;
    /** Short code shown on the menu button. */
    short: string;
    /** BCP 47 tag for <html lang> and hreflang. */
    tag: string;
    /** Locale used for dates and numbers. */
    intl: string;
    ogLocale: string;
  }
> = {
  en: { name: 'English', short: 'EN', tag: 'en', intl: 'en-US', ogLocale: 'en_GB' },
  es: { name: 'Español', short: 'ES', tag: 'es', intl: 'es-ES', ogLocale: 'es_ES' },
  fr: { name: 'Français', short: 'FR', tag: 'fr', intl: 'fr-FR', ogLocale: 'fr_FR' },
  zh: { name: '中文', short: '中文', tag: 'zh-Hans', intl: 'zh-CN', ogLocale: 'zh_CN' },
};

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (langs as readonly string[]).includes(v);

/** `Astro.params.lang` → language (undefined means the default one). */
export const langFromParam = (param: string | undefined): Lang => (isLang(param) ? param : defaultLang);

/** getStaticPaths for pages under src/pages/[...lang]/. */
export const langStaticPaths = () =>
  langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang } }));

/** "/cv" → "/es/cv" (paths without the site base). */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

/** "/es/cv" → "/cv" (paths without the site base). */
export function stripLang(path: string): string {
  const m = path.match(/^\/(en|es|fr|zh)(?=\/|$)/);
  return m ? path.slice(m[0].length) || '/' : path;
}

/** Downloadable CV in each language (files in public/). */
export const cvFile = (lang: Lang) =>
  lang === defaultLang ? '/cv-antonio-lara-gutierrez.pdf' : `/cv-antonio-lara-gutierrez-${lang}.pdf`;
