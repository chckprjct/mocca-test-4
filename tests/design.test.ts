// Hepherus: the design must reach the page. Do not change, skip or remove this test.
import { expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';

const CSS = 'src/app/globals.css';
const MARKERS = new Set(['group', 'peer', 'not-prose']);

function sources(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sources(path.join(dir, e.name)) : /\.(tsx|jsx)$/.test(e.name) ? [path.join(dir, e.name)] : []);
}

function classes(text: string): string[] {
  return [...text.matchAll(/className=(?:"([^"]*)"|\{`([^`$]*)`\}|\{'([^']*)'\})/g)]
    .flatMap((m) => (m[1] ?? m[2] ?? m[3] ?? '').split(/\s+/)).filter(Boolean);
}

function defined(built: string, name: string): boolean {
  const selector = '.' + name.replace(/[^a-zA-Z0-9_-]/g, (ch) => '\\' + ch);
  for (let i = built.indexOf(selector); i >= 0; i = built.indexOf(selector, i + 1)) {
    const next = built[i + selector.length] ?? '';
    if (!/[a-zA-Z0-9_\\-]/.test(next)) return true;
  }
  return false;
}

it('every class on the pages is in the built stylesheet', async () => {
  const built = (await postcss([tailwind()]).process(fs.readFileSync(CSS, 'utf8'), { from: path.resolve(CSS) })).css;
  const used = [...new Set(sources('src').flatMap((f) => classes(fs.readFileSync(f, 'utf8'))))].filter((c) => !MARKERS.has(c));
  const missing = used.filter((c) => !defined(built, c));
  expect(used.length).toBeGreaterThan(0);
  expect(missing, 'classes the theme does not define').toEqual([]);
});
