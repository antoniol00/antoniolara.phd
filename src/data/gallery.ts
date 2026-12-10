import type { Lang } from '../i18n/config';

/**
 * Gallery. The photos themselves are in src/data/photos.json, written by
 * `node scripts/gallery.mjs <folder>` (which also converts them into public/gallery/).
 * This file holds what the script cannot know: the countries (in display order), place
 * names and optional captions.
 */

export interface Country {
  slug: string;
  /** English name; the other languages come from Intl.DisplayNames. */
  name: string;
  /** ISO 3166 code: the photos' `country` in photos.json and the SVG in public/flags/. */
  code: string;
}

/** Countries with photos get a section; the rest are listed as "soon". */
export const countries: Country[] = [
  { slug: 'spain', name: 'Spain', code: 'es' },
  { slug: 'united-kingdom', name: 'United Kingdom', code: 'gb' },
  { slug: 'denmark', name: 'Denmark', code: 'dk' },
  { slug: 'germany', name: 'Germany', code: 'de' },
  { slug: 'austria', name: 'Austria', code: 'at' },
  { slug: 'czech-republic', name: 'Czech Republic', code: 'cz' },
  { slug: 'hungary', name: 'Hungary', code: 'hu' },
  { slug: 'china', name: 'China', code: 'cn' },
  { slug: 'south-korea', name: 'South Korea', code: 'kr' },
  { slug: 'singapore', name: 'Singapore', code: 'sg' },
  { slug: 'australia', name: 'Australia', code: 'au' },
  { slug: 'new-zealand', name: 'New Zealand', code: 'nz' },
];

export interface Place {
  /** Centre and radius in km: photos taken inside get this name (the closest one wins). */
  lat: number;
  lon: number;
  km: number;
  name: Record<Lang, string>;
}

export const places: Place[] = [
  { lat: 39.904, lon: 116.407, km: 40, name: { en: 'Beijing', es: 'Pekín', fr: 'Pékin', zh: '北京' } },
  { lat: 37.5665, lon: 126.978, km: 30, name: { en: 'Seoul', es: 'Seúl', fr: 'Séoul', zh: '首尔' } },
  { lat: 1.2847, lon: 103.8597, km: 2.5, name: { en: 'Marina Bay', es: 'Marina Bay', fr: 'Marina Bay', zh: '滨海湾' } },
  {
    lat: 1.3592,
    lon: 103.9894,
    km: 4,
    name: { en: 'Changi Airport', es: 'Aeropuerto de Changi', fr: 'Aéroport de Changi', zh: '樟宜机场' },
  },
  { lat: -33.8688, lon: 151.2093, km: 30, name: { en: 'Sydney', es: 'Sídney', fr: 'Sydney', zh: '悉尼' } },
  {
    lat: -33.7125,
    lon: 150.3119,
    km: 25,
    name: { en: 'Blue Mountains', es: 'Montañas Azules', fr: 'Montagnes Bleues', zh: '蓝山' },
  },
];

/** Optional captions, by photo id (see photos.json), in the four languages. */
export const captions: Record<string, Record<Lang, string>> = {};
