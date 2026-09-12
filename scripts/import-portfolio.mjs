import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';

// Originals remain outside the repository. Only display copies are generated.
const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/import-portfolio.mjs <portfolio-directory>');
const root = path.resolve(source);
const selection = JSON.parse(await readFile('docs/artwork-selection.json', 'utf8'));
await mkdir('public/images/artes', { recursive: true });
const artworks = [], sources = [];
for (const art of selection) {
  const original = path.resolve(root, art.source);
  if (!original.startsWith(root + path.sep)) throw new Error('Source outside supplied directory');
  const bytes = await readFile(original);
  const full = `images/artes/${art.id}.webp`;
  const card = `images/artes/${art.id}-1200.webp`;
  const small = `images/artes/${art.id}-640.webp`;
  const fullInfo = await sharp(bytes).rotate().resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toFile(`public/${full}`);
  const cardInfo = await sharp(bytes).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(`public/${card}`);
  const smallInfo = await sharp(bytes).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(`public/${small}`);
  artworks.push({ id: art.id, alt: art.alt, full, card, small, width: fullInfo.width, height: fullInfo.height, cardWidth: cardInfo.width, cardHeight: cardInfo.height, smallWidth: smallInfo.width });
  sources.push({ id: art.id, source: art.source, sha256: createHash('sha256').update(bytes).digest('hex'), sourceBytes: bytes.length, files: [full, card, small], outputBytes: fullInfo.size + cardInfo.size + smallInfo.size, author: 'Pedro Sá', origin: 'Portfólio local enviado pelo ilustrador em setembro de 2026. Todos os direitos reservados.' });
  console.log(`Prepared ${art.id}`);
}
await writeFile('src/data/artworks.json', JSON.stringify(artworks, null, 2) + '\n');
await writeFile('docs/asset-sources.json', JSON.stringify(sources, null, 2) + '\n');
console.log(`${artworks.length} artworks; ${(sources.reduce((n,a)=>n+a.outputBytes,0)/1024/1024).toFixed(2)} MiB of display images.`);
