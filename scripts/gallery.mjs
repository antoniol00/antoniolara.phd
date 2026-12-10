/**
 * Gallery photos: converts originals (HEIC from the iPhone, JPEG or PNG) into the files the
 * site serves, and records their metadata in src/data/photos.json.
 *
 *   node scripts/gallery.mjs <folder> [--force] [--country=xx]
 *
 * For every photo it writes, in public/gallery/<country>/:
 *   <id>.avif        full resolution, quality 90 with full colour resolution (4:4:4),
 *                    about the size of the HEIC original: what the viewer loads on zoom
 *   <id>-2560.avif   2560 px on the long side, what the viewer shows first
 *   <id>-960.avif    960 px on the long side, for the grid
 *
 * Colours stay in the photo's own profile (Display P3 on iPhones). No other metadata goes into
 * the files: it is stored in photos.json instead (date, GPS, camera, exposure, format), with
 * the time zone of the GPS position, since phones do not always update theirs when travelling.
 * The country comes from the GPS position; photos without GPS need --country (ISO code).
 * ids are "<capture date>-<file name>", e.g. 2026-04-02-img-3074. Photos already converted
 * are skipped unless --force. To remove a photo, delete its entry and its three files.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import exifrModule from 'exifr';
import decodeHeic from 'heic-decode';
import { iso1A2Code } from 'country-coder';
import tzlookup from '@photostructure/tz-lookup';
import sharp from 'sharp';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const manifestPath = join(root, 'src/data/photos.json');
const outRoot = join(root, 'public/gallery');

const args = process.argv.slice(2);
const folder = args.find((a) => !a.startsWith('--'));
const force = args.includes('--force');
const fallbackCountry = args.find((a) => a.startsWith('--country='))?.slice('--country='.length).toLowerCase();
if (!folder) {
  console.error('Usage: node scripts/gallery.mjs <folder> [--force] [--country=xx]');
  process.exit(1);
}

const SIZES = { large: 2560, thumb: 960 };
const exifr = exifrModule.default ?? exifrModule;

/*
 * exifr only accepts HEIC files whose `ftyp` box is at most 50 bytes; iOS 18+ writes longer
 * ones (more compatible brands). Accept any HEIC that lists the 'heic' brand.
 */
exifr.fileParsers.get('heic').canHandle = (file, firstTwoBytes) => {
  if (firstTwoBytes !== 0) return false;
  const end = Math.min(file.getUint16(2), 256);
  for (let o = 8; o + 4 <= end; o += 4) if (file.getString(o, 4) === 'heic') return true;
  return false;
};

const kind = (buf) => {
  if (buf.subarray(4, 8).toString('latin1') === 'ftyp') return 'HEIC';
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'JPEG';
  if (buf.subarray(1, 4).toString('latin1') === 'PNG') return 'PNG';
  return undefined;
};

/* ---------- colour profile for decoded HEIC pixels ---------- */

const p3Icc = (
  await sharp(await sharp({ create: { width: 1, height: 1, channels: 3, background: '#fff' } })
    .withIccProfile('p3')
    .png()
    .toBuffer()).metadata()
).icc;

const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = ~0;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
};
const pngChunk = (type, body) => {
  const head = Buffer.alloc(4);
  head.writeUInt32BE(body.length);
  const typed = Buffer.concat([Buffer.from(type, 'latin1'), body]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typed));
  return Buffer.concat([head, typed, crc]);
};

/**
 * Decoded HEIC pixels as a PNG tagged with Display P3, so sharp keeps them as they are
 * (libheif returns the image's own RGB values; sharp would otherwise read them as sRGB).
 */
async function heicToPng(buf, p3) {
  const { width, height, data } = await decodeHeic({ buffer: buf });
  let png = await sharp(Buffer.from(data.buffer), { raw: { width, height, channels: 4 }, limitInputPixels: false })
    .removeAlpha()
    .png({ compressionLevel: 0 })
    .toBuffer();
  if (p3) {
    const iccp = pngChunk('iCCP', Buffer.concat([Buffer.from('Display P3\0\0', 'latin1'), deflateSync(p3Icc)]));
    png = Buffer.concat([png.subarray(0, 33), iccp, png.subarray(33)]); // right after IHDR
  }
  return png;
}

/* ---------- metadata ---------- */

const round = (n, d) => (typeof n === 'number' && Number.isFinite(n) ? Number(n.toFixed(d)) : undefined);
const first = (v) => (Array.isArray(v) ? v[0] : v);

function capturedAt(e) {
  const m = String(e.DateTimeOriginal ?? e.CreateDate ?? '').match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
  if (!m) return undefined;
  const offset = e.OffsetTimeOriginal ?? e.OffsetTime;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${/^[+-]\d{2}:\d{2}$/.test(offset ?? '') ? offset : ''}`;
}

function describe(e, type, bytes) {
  const lat = e.latitude;
  const lon = e.longitude;
  const alt = typeof e.GPSAltitude === 'number' ? e.GPSAltitude * (e.GPSAltitudeRef === 1 ? -1 : 1) : undefined;
  const flash = typeof e.Flash === 'number' ? (e.Flash & 1) === 1 : undefined;
  return {
    taken: capturedAt(e),
    gps:
      typeof lat === 'number' && typeof lon === 'number'
        ? { lat: round(lat, 5), lon: round(lon, 5), alt: round(alt, 0), dir: round(e.GPSImgDirection, 0) }
        : undefined,
    camera: {
      make: e.Make?.trim(),
      model: e.Model?.trim(),
      lens: e.LensModel?.trim(),
      focal: round(e.FocalLength, 2),
      focal35: e.FocalLengthIn35mmFormat,
      aperture: round(e.FNumber, 2),
      exposure: round(e.ExposureTime, 6),
      iso: first(e.ISO),
      bias: round(e.ExposureBiasValue, 2),
      flash,
    },
    format: { type, profile: e.ProfileDescription?.trim(), bytes, software: e.Software?.trim() },
  };
}

/* ---------- main ---------- */

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : [];
const byId = new Map(manifest.map((p) => [p.id, p]));
const files = readdirSync(folder)
  .filter((f) => /\.(heic|heif|jpe?g|png)$/i.test(f))
  .sort();

let done = 0;
for (const name of files) {
  const path = join(folder, name);
  const buf = readFileSync(path);
  const type = kind(buf);
  if (!type) {
    console.warn(`skip ${name}: unknown format`);
    continue;
  }
  const exif =
    (await exifr.parse(buf, {
      tiff: true,
      exif: true,
      gps: true,
      icc: true,
      ifd1: false,
      interop: false,
      xmp: false,
      iptc: false,
      mergeOutput: true,
      translateValues: false,
      reviveValues: false,
    }).catch(() => undefined)) ?? {};
  const meta = describe(exif, type, statSync(path).size);
  const country = meta.gps ? iso1A2Code([meta.gps.lon, meta.gps.lat])?.toLowerCase() : fallbackCountry;
  if (!country) {
    console.warn(`skip ${name}: no GPS position (pass --country=xx)`);
    continue;
  }
  const stem = basename(name, extname(name)).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const id = `${meta.taken?.slice(0, 10) ?? 'undated'}-${stem}`;
  const dir = join(outRoot, country);
  const out = { full: join(dir, `${id}.avif`), large: join(dir, `${id}-${SIZES.large}.avif`), thumb: join(dir, `${id}-${SIZES.thumb}.avif`) };
  if (!force && byId.has(id) && Object.values(out).every((f) => existsSync(f))) continue;

  const t0 = Date.now();
  mkdirSync(dir, { recursive: true });
  const p3 = /p3/i.test(meta.format.profile ?? '');
  const input = type === 'HEIC' ? await heicToPng(buf, p3) : buf;
  // EXIF orientation applies to JPEGs; libheif has already rotated HEIC pixels.
  const source = () => sharp(input, { limitInputPixels: false }).rotate().keepIccProfile();

  const full = await source().avif({ quality: 90, chromaSubsampling: '4:4:4', effort: 4 }).toFile(out.full);
  const large = await source()
    .resize(SIZES.large, SIZES.large, { fit: 'inside', withoutEnlargement: true })
    .avif({ quality: 80, chromaSubsampling: '4:4:4', effort: 4 })
    .toFile(out.large);
  const thumb = await source()
    .resize(SIZES.thumb, SIZES.thumb, { fit: 'inside', withoutEnlargement: true })
    .avif({ quality: 70, effort: 4 })
    .toFile(out.thumb);

  byId.set(id, {
    id,
    source: name,
    country,
    taken: meta.taken,
    zone: meta.gps ? tzlookup(meta.gps.lat, meta.gps.lon) : undefined,
    width: full.width,
    height: full.height,
    large: [large.width, large.height],
    thumb: [thumb.width, thumb.height],
    bytes: { full: full.size, large: large.size, thumb: thumb.size },
    gps: meta.gps,
    camera: meta.camera,
    format: meta.format,
  });
  done++;
  console.log(`${name} → ${country}/${id} ${full.width}×${full.height} ${(full.size / 1e6).toFixed(1)} MB (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}

const instant = (p) => (p.taken ? Date.parse(p.taken) : Infinity);
const sorted = [...byId.values()].sort((a, b) => instant(a) - instant(b) || a.id.localeCompare(b.id));
writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${done} converted, ${sorted.length} photos in src/data/photos.json`);
