/* ==================================================================
   build-catalog — one-off extractor
   Reads the product JSON embedded in the source catalogue export and
   writes public/data/products.json for the site to fetch at runtime.

   Deliberately dropped: price (not present in the source anyway) and
   stock. Stock is used ONLY to sort the output array — high stock
   first — and is then discarded, so no stock figure ever reaches the
   client.

   Run:  node tools/build-catalog.mjs "C:/path/to/catalog_.html"
================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const SOURCE = process.argv[2] || 'C:/Users/seyff/Desktop/katalog/catalog_.html';
const OUT = resolve(ROOT, 'public/data/products.json');

const CDN = 'https://cdn.dsmcdn.com/';
const MAX_GALLERY = 6;
const BRANDS = ['Grimelange', 'Urban Beat', 'Ethiquet'];
const GENDERS = ['Women', 'Men', 'Unisex'];

/* ---------- 1. pull the embedded JSON island ---------- */
const html = readFileSync(SOURCE, 'utf8');
const open = html.indexOf('<script id="catalog-raw-data" type="application/json">');
if (open === -1) throw new Error('catalog-raw-data script tag not found');
const start = html.indexOf('>', open) + 1;
const end = html.indexOf('</script>', start);
const raw = JSON.parse(html.slice(start, end));

/* ---------- 2. helpers ---------- */
const shortenUrl = (u) => (u && u.startsWith(CDN) ? u.slice(CDN.length) : u);

/* Model names are Latin style codes typed on a Turkish keyboard, so
   PHONEİX and REHINGA both mean the same letter. Fold the dotted/
   dotless pair to plain ASCII before casing, or Turkish casing rules
   would turn REHINGA into "Rehınga". */
const foldTurkishI = (s) => s.replace(/İ/g, 'I').replace(/ı/g, 'i');

const titleCase = (s) =>
  foldTurkishI(s)
    .toLowerCase()
    .replace(/(^|[\s\-/])(\p{L})/gu, (_, p, c) => p + c.toUpperCase());

/* title_en is always "BRAND <MODEL> <Gender>'s <Category>". The middle
   token is the model name — except on older Grimelange rows where it is
   the barcode, in which case the Turkish title opens with the real name. */
function modelName(p) {
  const brandWords = p.brand.split(' ').length;
  const token = p.title_en.split(/\s+/)[brandWords] || '';
  if (token && !/^\d+$/.test(token)) return titleCase(token);
  const first = (p.title_tr || '').trim().split(/\s+/)[0] || '';
  return first ? titleCase(first) : p.model_id;
}

/* ---------- 3. shared string tables (descriptions repeat ~40x) ---------- */
const descriptions = [];
const descIndex = new Map();
const descId = (text) => {
  if (!descIndex.has(text)) {
    descIndex.set(text, descriptions.length);
    descriptions.push(text);
  }
  return descIndex.get(text);
};

const categories = [];
const catIndex = new Map();
const catId = (en, tr) => {
  const key = en + '\u0000' + tr;
  if (!catIndex.has(key)) {
    catIndex.set(key, categories.length);
    categories.push([en, tr]);
  }
  return catIndex.get(key);
};

/* ---------- 4. sort by stock, then forget stock ---------- */
const sorted = [...raw].sort(
  (a, b) => (b.total_stock || 0) - (a.total_stock || 0) || a.model_id.localeCompare(b.model_id)
);

const products = sorted.map((p) => {
  const gallery = [];
  const push = (u) => {
    const s = shortenUrl(u);
    if (s && !gallery.includes(s) && gallery.length < MAX_GALLERY) gallery.push(s);
  };
  push(p.primary_image);
  push(p.secondary_image);
  (p.gallery_images || []).forEach(push);

  const colors = (p.colors || []).map((c) => {
    const img = shortenUrl(c.image);
    let idx = gallery.indexOf(img);
    if (idx === -1 && img) {
      gallery.push(img);
      idx = gallery.length - 1;
    }
    return [c.color_en || c.color_tr || '', c.color_tr || c.color_en || '', idx];
  });

  return {
    i: p.model_id,
    n: modelName(p),
    b: Math.max(0, BRANDS.indexOf(p.brand)),
    c: catId(p.category_en, p.category_tr),
    g: Math.max(0, GENDERS.indexOf(p.gender)),
    m: p.moq || 0,
    w: p.weight_kg || 0,
    d: descId(p.description_en || ''),
    tr: p.title_tr || '',
    p: gallery,
    k: colors,
    z: p.sizes || [],
  };
});

/* ---------- 5. guard: nothing price- or stock-shaped may escape ---------- */
const serialised = JSON.stringify({
  cdn: CDN,
  brands: BRANDS,
  genders: GENDERS,
  categories,
  descriptions,
  products,
});
for (const banned of ['price', 'fiyat', 'stock', 'stok', 'total_stock', 'variants']) {
  if (serialised.toLowerCase().includes(banned)) {
    throw new Error(`refusing to write: output contains "${banned}"`);
  }
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, serialised);

const counts = BRANDS.map((b, i) => `${b}: ${products.filter((p) => p.b === i).length}`);
console.log(`wrote ${OUT}`);
console.log(`  ${products.length} models — ${counts.join(', ')}`);
console.log(`  ${categories.length} categories, ${descriptions.length} descriptions`);
console.log(`  ${(serialised.length / 1024 / 1024).toFixed(2)} MB`);
