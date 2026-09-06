import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('dist');
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file); else files.push(file);
  }
}
await walk(root);
const pages = files.filter(f => f.endsWith('.html'));
assert(pages.length >= 8, 'Home, six projects and 404 must be generated');
let checked = 0;
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  assert.match(html, /<html[^>]+lang="pt-BR"/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `One heading per page: ${file}`);
  assert(!/localhost|127\.0\.0\.1|pedro\.tec\.br|GT-5NPZT8FB/.test(html), `Source-site data leaked: ${file}`);
  for (const tag of html.matchAll(/<(?:a|link|script|img)\b[^>]*>/g)) {
    const match = tag[0].match(/\b(?:href|src)="([^"]+)"/);
    if (!match) continue;
    const ref = match[1].replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const [rawPath, hash] = ref.split('#');
    let target;
    if (!rawPath) target = file;
    else {
      assert(rawPath.startsWith(`${base}/`), `Wrong deployment base: ${ref}`);
      target = path.resolve(root, '.' + decodeURIComponent(rawPath.slice(base.length)));
      assert(target === root || target.startsWith(root + path.sep), `Path escapes output: ${ref}`);
      if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
    }
    await stat(target);
    if (hash && target.endsWith('.html')) {
      const targetHtml = await readFile(target, 'utf8');
      assert(targetHtml.includes(`id="${hash}"`), `Missing fragment ${ref}`);
    }
    if (tag[0].startsWith('<img')) {
      assert(/\balt="[^"]+"/.test(tag[0]), 'Image needs meaningful alt');
      assert(/\bwidth="\d+"/.test(tag[0]) && /\bheight="\d+"/.test(tag[0]), 'Image needs dimensions');
    }
    checked++;
  }
}
const media = files.filter(f => f.endsWith('.webp'));
for (const file of media) {
  const bytes = await readFile(file);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `Incorrect image format: ${file}`);
  assert(bytes.length < 1024 * 1024, `Review large image: ${file}`);
}
const bytes = (await Promise.all(files.map(f => stat(f)))).reduce((sum, s) => sum + s.size, 0);
console.log(`${pages.length} pages, ${checked} local references, ${media.length} WebP images verified. Output: ${(bytes / 1024 / 1024).toFixed(2)} MiB.`);
