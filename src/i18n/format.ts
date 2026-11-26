import { languages, type Lang } from './config';
import { ui } from './ui';

/*
 * Dates and numbers in the reader's language. Dates are "YYYY", "YYYY-MM" or "YYYY-MM-DD"
 * strings; they are formatted in UTC so the day never shifts.
 */

export interface ParsedDate {
  year: number;
  month: number; // 1-12
  day?: number;
}

export function parseDate(value: string): ParsedDate {
  const [y, m, d] = value.split('-').map(Number);
  return { year: y, month: m, day: d };
}

const utc = (y: number, m = 1, d = 15) => new Date(Date.UTC(y, m - 1, d));
const fmt = (lang: Lang, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(languages[lang].intl, { timeZone: 'UTC', ...opts });

/** Spanish abbreviations with the period Intl leaves out ("sept." rather than "sept"). */
const ES_MONTHS = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'];

/** "Sep", "sept.", "sept.", "9月". */
export const shortMonth = (month: number, lang: Lang) =>
  lang === 'es' ? ES_MONTHS[month - 1] : fmt(lang, { month: 'short' }).format(utc(2000, month));

/** "Sep 2026", "sept. 2026", "sept. 2026", "2026年9月". */
export const shortMonthYear = (d: ParsedDate, lang: Lang) =>
  lang === 'es' ? `${ES_MONTHS[d.month - 1]} ${d.year}` : fmt(lang, { month: 'short', year: 'numeric' }).format(utc(d.year, d.month));

/** "September 2026", "septiembre de 2026", "septembre 2026", "2026年9月". */
export const longMonthYear = (d: ParsedDate, lang: Lang) =>
  fmt(lang, { month: 'long', year: 'numeric' }).format(utc(d.year, d.month));

/**
 * "17 Mar 2026", "17–21 Mar 2026", "28 Feb – 3 Mar 2026" in English and the same pattern in
 * Spanish ("17–21 mar. 2026"); Intl ranges in French ("17–21 mars 2026"); "2026年3月17–21日" in Chinese.
 */
export function formatRange(start: ParsedDate, end: ParsedDate | undefined, lang: Lang): string {
  if (!start.day) return shortMonthYear(start, lang);
  const e = end?.day ? end : undefined;
  if (lang === 'zh') {
    const head = `${start.year}年${start.month}月${start.day}`;
    if (!e) return `${head}日`;
    if (e.year !== start.year) return `${head}日–${e.year}年${e.month}月${e.day}日`;
    return e.month === start.month ? `${head}–${e.day}日` : `${head}日–${e.month}月${e.day}日`;
  }
  if (lang === 'en' || lang === 'es') {
    const mon = (d: ParsedDate) => shortMonth(d.month, lang);
    if (!e) return `${start.day} ${mon(start)} ${start.year}`;
    if (e.year === start.year && e.month === start.month) return `${start.day}–${e.day} ${mon(start)} ${start.year}`;
    const left = e.year === start.year ? `${start.day} ${mon(start)}` : `${start.day} ${mon(start)} ${start.year}`;
    return `${left} – ${e.day} ${mon(e)} ${e.year}`;
  }
  const day = fmt(lang, { day: 'numeric', month: 'short', year: 'numeric' });
  const a = utc(start.year, start.month, start.day);
  return e ? day.formatRange(a, utc(e.year, e.month, e.day)) : day.format(a);
}

/**
 * CV periods: "2024-09" → "Sep 2024"; ["2024-09", "present"] → "Sep 2024 – Present";
 * ["2022", "2024"] → "2022 – 2024"; "current" → "Current".
 */
export type Period = string | [string, string];

export function formatPeriod(period: Period, lang: Lang): string {
  const one = (v: string) => {
    if (v === 'present') return ui[lang].cv.present;
    if (v === 'current') return ui[lang].cv.current;
    const d = parseDate(v);
    return d.month ? shortMonthYear(d, lang) : String(d.year);
  };
  return Array.isArray(period) ? `${one(period[0])} – ${one(period[1])}` : one(period);
}

/** Impact factors and other decimals: 5.0 → "5.0" / "5,0". */
export const decimal = (n: number, lang: Lang, digits = 1) =>
  new Intl.NumberFormat(languages[lang].intl, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);

/** Month names for client-side scripts (index 0 = January). */
export const monthNames = (lang: Lang, month: 'long' | 'short' = 'long') =>
  Array.from({ length: 12 }, (_, i) => fmt(lang, { month }).format(utc(2000, i + 1)));
