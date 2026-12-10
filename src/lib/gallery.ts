import { captions, countries, places, type Country } from '../data/gallery';
import photoRecords from '../data/photos.json';
import { defaultLang, languages, type Lang } from '../i18n/config';
import { decimal, formatRange, parseDate } from '../i18n/format';
import { ui } from '../i18n/ui';
import { url } from './url';

/** One entry of src/data/photos.json (written by scripts/gallery.mjs). */
export interface PhotoRecord {
  id: string;
  source: string;
  country: string;
  /** Capture time as the camera recorded it, with its UTC offset: "2026-04-02T09:09:24+11:00". */
  taken?: string;
  /** IANA time zone of the GPS position (the camera's offset may still be the one from home). */
  zone?: string;
  width: number;
  height: number;
  large: number[];
  thumb: number[];
  bytes: { full: number; large: number; thumb: number };
  gps?: { lat: number; lon: number; alt?: number; dir?: number };
  camera: {
    make?: string;
    model?: string;
    lens?: string;
    focal?: number;
    focal35?: number;
    aperture?: number;
    exposure?: number;
    iso?: number;
    bias?: number;
    flash?: boolean;
  };
  format: { type: string; profile?: string; bytes: number; software?: string };
}

/** A label and its value in the details panel. */
export type Detail = [label: string, value: string];

/** What the viewer needs for one photo, with every text already in the page's language. */
export interface ViewerPhoto {
  id: string;
  country: string;
  title?: string;
  /** "Sydney, Australia". */
  place: string;
  date?: string;
  large: string;
  full: string;
  thumb: string;
  width: number;
  height: number;
  /** "6.7 MB", for the download button. */
  fullSize: string;
  gps?: { lat: number; lon: number; dir?: number };
  capture: Detail[];
  location: Detail[];
  file: Detail[];
}

export interface GalleryPhoto extends ViewerPhoto {
  thumbWidth: number;
  thumbHeight: number;
}

export interface GalleryCountry extends Country {
  /** Name in the page's language. */
  label: string;
  photos: GalleryPhoto[];
}

const records = photoRecords as PhotoRecord[];

const files = (p: PhotoRecord) => {
  const dir = `/gallery/${p.country}/${p.id}`;
  return { full: url(`${dir}.avif`), large: url(`${dir}-2560.avif`), thumb: url(`${dir}-960.avif`) };
};

/** Great-circle distance in km. */
function distance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/** Closest named place whose radius contains the photo. */
function placeName(p: PhotoRecord, lang: Lang): string | undefined {
  if (!p.gps) return undefined;
  const { lat, lon } = p.gps;
  const near = places
    .map((pl) => ({ pl, d: distance(lat, lon, pl.lat, pl.lon) }))
    .filter(({ pl, d }) => d <= pl.km)
    .sort((a, b) => a.d / a.pl.km - b.d / b.pl.km)[0];
  return near?.pl.name[lang];
}

/* ---------- formatting ---------- */

const number = (n: number, lang: Lang, digits = 0) =>
  new Intl.NumberFormat(languages[lang].intl, { maximumFractionDigits: digits }).format(n);

const megabytes = (bytes: number, lang: Lang) => `${decimal(bytes / 1e6, lang)} MB`;

/**
 * Local date and time where the photo was taken: the recorded instant in the zone of its GPS
 * position, or the camera's own clock when there is no offset or position.
 */
function localTime(p: PhotoRecord): { date: string; time: string; offset?: string } | undefined {
  const taken = p.taken;
  if (!taken) return undefined;
  if (p.zone && /[+-]\d{2}:\d{2}$/.test(taken)) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: p.zone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZoneName: 'shortOffset',
      })
        .formatToParts(new Date(taken))
        .map((x) => [x.type, x.value]),
    );
    const offset = parts.timeZoneName.replace(/^GMT/, 'UTC').replace(/^UTC$/, 'UTC±0');
    return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}`, offset };
  }
  const offset = taken.slice(19);
  return {
    date: taken.slice(0, 10),
    time: taken.slice(11, 16),
    offset: offset ? `UTC${offset.replace(/^([+-])0?(\d+):00$/, '$1$2')}` : undefined,
  };
}

/** "2 Apr 2026" in the site's date style. */
const day = (date: string, lang: Lang) => formatRange(parseDate(date), undefined, lang);

/** "2 Apr 2026, 09:09 (UTC+11)". */
function dateTime(p: PhotoRecord, lang: Lang): string | undefined {
  const t = localTime(p);
  if (!t) return undefined;
  const zone = t.offset ? (lang === 'zh' ? `（${t.offset}）` : ` (${t.offset})`) : '';
  return `${day(t.date, lang)}${lang === 'zh' ? ' ' : ', '}${t.time}${zone}`;
}

/** 1/1792 s, 0.5 s, 2 s. */
function shutter(seconds: number, lang: Lang): string {
  if (seconds >= 0.3) return `${number(seconds, lang, 1)} s`;
  return `1/${Math.round(1 / seconds)} s`;
}

/** "Rear camera · 6.765 mm f/1.78" from Apple's "iPhone 17 Pro Max back triple camera 6.765mm f/1.78". */
function lens(p: PhotoRecord, lang: Lang): string | undefined {
  const raw = p.camera.lens;
  if (!raw) return undefined;
  const t = ui[lang].gallery;
  const m = raw.match(/\b(back|front)\b.*?camera\s+([\d.]+)\s*mm\s+f\/([\d.]+)/i);
  if (!m) return raw;
  const side = m[1].toLowerCase() === 'back' ? t.rearCamera : t.frontCamera;
  return `${side} · ${number(Number(m[2]), lang, 3)} mm f/${number(Number(m[3]), lang, 2)}`;
}

function device(p: PhotoRecord): string | undefined {
  const { make, model } = p.camera;
  if (!model) return make;
  return make && !model.toLowerCase().startsWith(make.toLowerCase()) ? `${make} ${model}` : model;
}

function software(p: PhotoRecord): string | undefined {
  const v = p.format.software;
  if (!v) return undefined;
  if (p.camera.make === 'Apple' && /^\d+(\.\d+)*$/.test(v)) return `${p.camera.model?.startsWith('iPad') ? 'iPadOS' : 'iOS'} ${v}`;
  return v;
}

const signed = (n: number, lang: Lang) => `${n > 0 ? '+' : n < 0 ? '−' : '±'}${number(Math.abs(n), lang, 1)}`;

function details(p: PhotoRecord, lang: Lang, place: string) {
  const t = ui[lang].gallery;
  const c = p.camera;
  const exposure = [
    c.aperture && `f/${number(c.aperture, lang, 2)}`,
    c.exposure && shutter(c.exposure, lang),
    c.iso && `ISO ${c.iso}`,
  ].filter(Boolean);
  const focal = c.focal35 ? t.equiv(c.focal35) : c.focal ? `${number(c.focal, lang, 2)} mm` : undefined;

  const capture: (Detail | false | undefined)[] = [
    p.taken ? [t.taken, dateTime(p, lang)!] : undefined,
    device(p) ? [t.device, device(p)!] : undefined,
    lens(p, lang) ? [t.lens, lens(p, lang)!] : undefined,
    exposure.length > 0 && [t.exposure, exposure.join(' · ')],
    focal ? [t.focal, focal] : undefined,
    c.bias ? [t.bias, `${signed(c.bias, lang)} EV`] : undefined,
    c.flash ? [t.flash, t.flashFired] : undefined,
  ];

  const g = p.gps;
  const location: (Detail | undefined)[] = [
    [t.place, place],
    g ? [t.coordinates, `${g.lat.toFixed(5)}, ${g.lon.toFixed(5)}`] : undefined,
    g?.alt !== undefined ? [t.altitude, `${number(g.alt, lang)} m`] : undefined,
    g?.dir !== undefined ? [t.facing, `${t.compass[Math.round(g.dir / 45) % 8]} · ${g.dir}°`] : undefined,
  ];

  const mp = (p.width * p.height) / 1e6;
  const file: (Detail | undefined)[] = [
    [t.format, [p.format.type, p.format.profile ?? 'sRGB'].join(' · ')],
    [t.resolution, `${number(p.width, lang)} × ${number(p.height, lang)} px · ${decimal(mp, lang)} MP`],
    [t.originalSize, megabytes(p.format.bytes, lang)],
    [t.shownAs, `AVIF · ${megabytes(p.bytes.full, lang)}`],
    software(p) ? [t.software, software(p)!] : undefined,
  ];

  const keep = (rows: (Detail | false | undefined)[]) => rows.filter((r): r is Detail => Boolean(r));
  return { capture: keep(capture), location: keep(location), file: keep(file) };
}

/** Countries in display order with their photos (oldest first) and every text in `lang`. */
export function getGallery(lang: Lang): GalleryCountry[] {
  const names = new Intl.DisplayNames([languages[lang].intl], { type: 'region' });
  const known = new Set(countries.map((c) => c.code));
  const stray = records.filter((p) => !known.has(p.country));
  if (stray.length) {
    throw new Error(
      `Photos from countries missing in src/data/gallery.ts: ${[...new Set(stray.map((p) => p.country))].join(', ')}`,
    );
  }

  return countries.map((c) => {
    const label = lang === defaultLang ? c.name : (names.of(c.code.toUpperCase()) ?? c.name);
    const photos = records
      .filter((p) => p.country === c.code)
      .map<GalleryPhoto>((p) => {
        const f = files(p);
        const city = placeName(p, lang);
        // "Sydney, Australia"; Chinese goes from the country down: "澳大利亚悉尼".
        const place = !city || city === label ? label : lang === 'zh' ? `${label}${city}` : `${city}, ${label}`;
        return {
          id: p.id,
          country: c.slug,
          title: captions[p.id]?.[lang],
          place,
          date: p.taken ? day(localTime(p)!.date, lang) : undefined,
          ...f,
          width: p.width,
          height: p.height,
          thumbWidth: p.thumb[0],
          thumbHeight: p.thumb[1],
          fullSize: megabytes(p.bytes.full, lang),
          gps: p.gps && { lat: p.gps.lat, lon: p.gps.lon, dir: p.gps.dir },
          ...details(p, lang, place),
        };
      });
    return { ...c, label, photos };
  });
}
