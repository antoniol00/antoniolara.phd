// Builds the downloadable CVs from docs/cv*.tex and copies them into public/:
//   node scripts/build-cv.mjs           all languages
//   node scripts/build-cv.mjs es fr     only some
// Uses Tectonic (`tectonic` on PATH, or the TECTONIC env var with its full path); falls back to
// latexmk -xelatex from a TeX Live / MiKTeX install.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sources = { en: 'cv', es: 'cv-es', fr: 'cv-fr', zh: 'cv-zh' };
const targets = (lang) =>
  lang === 'en'
    ? ['public/cv-antonio-lara-gutierrez.pdf', 'docs/cv.pdf']
    : [`public/cv-antonio-lara-gutierrez-${lang}.pdf`];

const wanted = process.argv.slice(2);
const langs = wanted.length ? wanted : Object.keys(sources);
for (const lang of langs) if (!sources[lang]) throw new Error(`Unknown language "${lang}" (use ${Object.keys(sources).join(', ')})`);

const out = mkdtempSync(join(tmpdir(), 'cv-'));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });

function compile(name) {
  try {
    run(process.env.TECTONIC ?? 'tectonic', ['-X', 'compile', `docs/${name}.tex`, '--outdir', out], root);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    run('latexmk', ['-xelatex', '-interaction=nonstopmode', '-halt-on-error', `-outdir=${out}`, `${name}.tex`], join(root, 'docs'));
  }
}

try {
  for (const lang of langs) {
    compile(sources[lang]);
    for (const target of targets(lang)) {
      copyFileSync(join(out, `${sources[lang]}.pdf`), join(root, target));
      console.log(`✓ ${target}`);
    }
  }
} finally {
  rmSync(out, { recursive: true, force: true });
}
