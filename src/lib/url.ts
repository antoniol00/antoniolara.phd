import { localizePath, type Lang } from '../i18n/config';

const base = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the configured base (needed for GitHub Pages project sites). */
export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base()}${clean}` || '/';
}

/** Internal link to a page in a given language: localUrl('/cv', 'es') → "/es/cv". */
export const localUrl = (path: string, lang: Lang) => url(localizePath(path, lang));

/** Astro.url.pathname without the base, e.g. "/es/cv". */
export function withoutBase(pathname: string): string {
  const b = base();
  const p = b && pathname.startsWith(b) ? pathname.slice(b.length) : pathname;
  return (p.replace(/\/$/, '') || '/');
}
