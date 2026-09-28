import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { locales, selectLocale, localeFromPath } from '../src/i18n/locale.mjs';
import { runInNewContext } from 'node:vm';
import sharp from 'sharp';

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
assert.equal(pages.length, locales.length * 2 + 2, 'Each language needs a showcase and error page, plus two entry pages');
const dictionaries = Object.fromEntries(await Promise.all(locales.map(async locale => [locale, JSON.parse(await readFile(`src/i18n/${locale}.json`, 'utf8'))])));
const translatedAlts = JSON.parse(await readFile('src/i18n/artworks.json', 'utf8'));
for (const [locale, dictionary] of Object.entries(dictionaries)) {
  assert.deepEqual(Object.keys(dictionary).sort(), Object.keys(dictionaries.pt).sort(), `Missing translation keys: ${locale}`);
  assert(Object.values(dictionary).every(text => typeof text === 'string' && text.trim()), `Empty translations: ${locale}`);
}
assert.equal(selectLocale(['en-GB', 'pt-BR']), 'en');
assert.equal(selectLocale(['es-MX']), 'es');
assert.equal(selectLocale(['pt-PT']), 'pt');
assert.equal(selectLocale(['fr-FR', 'es-ES']), 'fr');
assert.equal(selectLocale(['fr-CA']), 'fr');
assert.equal(selectLocale(['de-DE', 'es-ES']), 'es');
assert.equal(selectLocale(['de-DE']), 'en');
assert.equal(selectLocale([]), 'en');
assert.equal(selectLocale(['en-US'], 'es'), 'es');
assert.equal(selectLocale(['en-US'], 'invalid'), 'en');
assert.equal(localeFromPath('/pedrosailustra/es/missing/', '/pedrosailustra/'), 'es');
assert.equal(localeFromPath('/en/', '/'), 'en');
assert.equal(localeFromPath('/other/en/', '/pedrosailustra/'), undefined);
const artworks = JSON.parse(await readFile('src/data/artworks.json', 'utf8'));
const sources = JSON.parse(await readFile('docs/asset-sources.json', 'utf8'));
assert.equal(artworks.length, 31, 'The supplied portfolio contains 31 images');
assert.equal(new Set(artworks.map(a => a.id)).size, artworks.length, 'Each artwork should appear once');
assert.deepEqual(artworks.map(a => a.id), sources.map(a => a.id));
const allowedImages = new Set(sources.flatMap(a => a.files));
const home = await readFile(path.join(root, 'index.html'), 'utf8');
assert.equal((home.match(/data-artwork(?:\s|=|>)/g) || []).length, artworks.length, 'Every artwork must appear in the gallery');
assert(!home.includes('/trabalhos/'), 'Project routes must not appear in the showcase');
assert(home.includes('data-auto-locale="true"'), 'Root must negotiate the preferred language');
// Exercise the actual compiled client with isolated DOM/storage doubles.
const localeScript = [...home.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]).find(code => code.includes('pedrosa.locale'));
assert(localeScript, 'Language preference script must ship in the static build');
function runLocaleClient({ auto = true, languages = ['en-GB'], saved = null, blocked = false, suffix = '', pathname = `${base}/`, hash = '#artes' } = {}) {
  let redirected;
  const savedValues = [];
  const handlers = {};
  const link = { href: `https://example.test${base}/es/${suffix}`, dataset: { language: 'es' }, addEventListener: (type, handler) => { handlers[type] = handler; } };
  runInNewContext(localeScript, {
    URL,
    document: { documentElement: { dataset: { autoLocale: auto ? 'true' : undefined, base: `${base}/`, localeSuffix: suffix } }, querySelectorAll: () => [link] },
    navigator: { languages, language: 'pt-BR' },
    location: { pathname, search: '?source=portfolio', hash, replace: value => { redirected = value; } },
    localStorage: {
      getItem: () => { if (blocked) throw Error('Storage unavailable'); return saved; },
      setItem: (key, value) => { if (blocked) throw Error('Storage unavailable'); savedValues.push([key, value]); },
    },
  });
  return { redirected, link, handlers, savedValues };
}
assert.equal(runLocaleClient().redirected, `${base}/en/?source=portfolio#artes`);
assert.equal(runLocaleClient({ saved: 'es' }).redirected, `${base}/es/?source=portfolio#artes`);
assert.equal(runLocaleClient({ languages: ['fr-CA', 'en-US'] }).redirected, `${base}/fr/?source=portfolio#artes`);
assert.equal(runLocaleClient({ saved: 'fr' }).redirected, `${base}/fr/?source=portfolio#artes`);
assert.equal(runLocaleClient({ blocked: true }).redirected, `${base}/en/?source=portfolio#artes`);
assert.equal(runLocaleClient({ languages: ['de-DE'] }).redirected, `${base}/en/?source=portfolio#artes`);
assert.equal(runLocaleClient({ auto: false, saved: 'es', pathname: `${base}/en/` }).redirected, undefined);
assert.equal(runLocaleClient({ suffix: '404/', pathname: `${base}/es/missing/`, saved: 'en', hash: '' }).redirected, `${base}/es/404/?source=portfolio`);
for (const blocked of [false, true]) {
  const client = runLocaleClient({ auto: false, blocked });
  client.handlers.click({ button: 0 });
  assert.equal(client.link.href, `https://example.test${base}/es/?source=portfolio#artes`);
  assert.equal(client.savedValues.length, blocked ? 0 : 1);
}
assert.equal(runLocaleClient({ pathname: '/', languages: ['pt-BR'] }).redirected, '/pt/?source=portfolio#artes');
assert.equal(runLocaleClient({ pathname: '/index.html', languages: ['de-DE'] }).redirected, '/en/?source=portfolio#artes');
const modifiedClick = runLocaleClient({ auto: false });
modifiedClick.handlers.click({ button: 0, ctrlKey: true });
assert.equal(modifiedClick.savedValues.length, 0, 'Opening a new tab must not overwrite the active language');
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const [locale, t] of Object.entries(dictionaries)) {
  const localized = await readFile(path.join(root, locale, 'index.html'), 'utf8');
  assert(!localized.includes('data-auto-locale="true"'), `Explicit language links must not redirect: ${locale}`);
  assert.equal((localized.match(/data-artwork(?:\s|=|>)/g) || []).length, artworks.length);
  assert(localized.includes(t.international), `International experience missing: ${locale}`);
  assert(localized.includes(escapeHtml(t.contactDescription)), `Contact translation missing: ${locale}`);
  assert(localized.includes(`data-loading="${escapeHtml(t.loading)}"`));
  assert(localized.includes(`data-load-error="${escapeHtml(t.loadError)}"`));
  for (const language of locales) {
    assert(localized.includes(`href="${base}/${language}/"`), `Language link missing: ${language}`);
    if (process.env.SITE_URL) assert(localized.includes(`hreflang="${dictionaries[language].lang}"`));
  }
  if (process.env.SITE_URL) {
    const canonical = new URL(`${base}/${locale}/`, process.env.SITE_URL).href;
    assert(localized.includes(`rel="canonical" href="${canonical}"`), `Canonical should use locale and base: ${locale}`);
    assert(localized.includes('hreflang="x-default"'));
  }
  for (const art of artworks) {
    const alt = locale === 'pt' ? art.alt : translatedAlts[locale][art.id];
    assert(alt, `Missing artwork translation: ${locale}/${art.id}`);
    assert(localized.includes(`alt="${escapeHtml(alt)}"`), `Translated alt missing: ${locale}/${art.id}`);
  }
  const error = await readFile(path.join(root, locale, '404', 'index.html'), 'utf8');
  assert(error.includes(escapeHtml(t.notFoundHeading)));
  assert(error.includes('content="noindex, follow"'));
}
let checked = 0;
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const locale = path.relative(root, file).split(path.sep)[0];
  assert(html.includes(`lang="${dictionaries[locale]?.lang || (file === path.join(root, 'index.html') ? 'en' : 'pt-BR')}"`));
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
assert.equal(media.length, allowedImages.size, 'Only images from the supplied portfolio may ship');
for (const file of media) {
  assert(allowedImages.has(path.relative(root, file).split(path.sep).join('/')), `Image outside approved portfolio: ${file}`);
  const bytes = await readFile(file);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `Incorrect image format: ${file}`);
  assert(bytes.length < 1024 * 1024, `Review large image: ${file}`);
}
const bytes = (await Promise.all(files.map(f => stat(f)))).reduce((sum, s) => sum + s.size, 0);
if (process.env.SITE_URL) {
  const absolute = suffix => new URL(`${base}/${suffix}`, process.env.SITE_URL).href;
  const imageUrl = absolute('images/pedro-sa-avatar.jpg');
  for (const locale of ['', ...locales]) {
    const html = await readFile(path.join(root, locale, 'index.html'), 'utf8');
    const t = dictionaries[locale || 'en'];
    const meta = name => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1];
    assert.equal(meta('og:title'), escapeHtml(t.title));
    assert.equal(meta('og:description'), escapeHtml(t.description));
    assert.equal(meta('og:url'), absolute(`${locale || 'en'}/`));
    assert.equal(meta('og:site_name'), 'Pedro Sá Ilustra');
    assert.equal(meta('og:image'), imageUrl);
    assert.equal(meta('og:image:type'), 'image/jpeg');
    assert.equal(meta('og:image:width'), '276');
    assert.equal(meta('og:image:height'), '276');
    assert.equal(meta('og:image:alt'), escapeHtml(t.socialImageAlt));
    assert.equal(meta('twitter:card'), 'summary');
    assert.equal(meta('twitter:title'), escapeHtml(t.title));
    assert.equal(meta('twitter:description'), escapeHtml(t.description));
    assert.equal(meta('twitter:image'), imageUrl);
    assert.equal(meta('twitter:image:alt'), escapeHtml(t.socialImageAlt));
    assert(!html.includes('noindex'), `Home must be indexable: ${locale}`);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert(json, `Missing static structured data: ${locale}`);
    const graph = JSON.parse(json)['@graph'];
    assert.deepEqual(graph.map(node => node['@type']), ['Person', 'WebSite', 'ProfilePage']);
    assert.equal(graph[0].jobTitle, t.jobTitle);
    assert.equal(graph[0].image, imageUrl);
    assert.equal(graph[2].url, absolute(`${locale || 'en'}/`));
    assert.equal(graph[2].mainEntity['@id'], graph[0]['@id']);
    assert(html.includes(`rel="sitemap" type="application/xml" href="${absolute('sitemap-index.xml')}"`));
    for (const language of locales) {
      assert(html.includes(`hreflang="${dictionaries[language].lang}" href="${absolute(`${language}/`)}"`));
    }
    assert(html.includes(`hreflang="pt" href="${absolute('pt/')}"`));
    assert(html.includes(`hreflang="x-default" href="${absolute('')}"`));
  }
  const sitemap = await readFile(path.join(root, 'sitemap-0.xml'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), locales.map(locale => absolute(`${locale}/`)).sort(), 'Sitemap must contain only four canonical portfolio pages');
  for (const language of [...Object.values(dictionaries).map(t => t.lang), 'pt', 'x-default']) {
    assert.equal(sitemap.split(`hreflang="${language}"`).length - 1, 4, `Reciprocal sitemap language missing: ${language}`);
  }
  const avatar = await sharp(path.join(root, 'images/pedro-sa-avatar.jpg')).metadata();
  assert.equal(avatar.format, 'jpeg');
  assert.equal(avatar.width, 276);
  assert.equal(avatar.height, 276);
  assert.deepEqual(await readFile(path.join(root, 'images/pedro-sa-avatar.jpg')), await readFile('public/images/pedro-sa-avatar.jpg'));
  console.log('SEO verified: static social cards, structured data, canonical/hreflang and four sitemap URLs.');
}
console.log(`${pages.length} pages, ${checked} local references, ${media.length} WebP images verified. Output: ${(bytes / 1024 / 1024).toFixed(2)} MiB.`);
