import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const SOURCE = process.argv[2];
if (!SOURCE) {
  console.error('usage: node tools/build-catalog.mjs <path to catalog export .html>');
  process.exit(1);
}
const OUT = resolve(ROOT, 'public/data/products.json');

const CDN = 'https://cdn.dsmcdn.com/';
const MAX_GALLERY = 6;
const BRANDS = ['Grimelange', 'Urban Beat', 'Ethiquet'];
const GENDERS = ['Women', 'Men', 'Unisex'];

const html = readFileSync(SOURCE, 'utf8');
const open = html.indexOf('<script id="catalog-raw-data" type="application/json">');
if (open === -1) throw new Error('catalog-raw-data script tag not found');
const start = html.indexOf('>', open) + 1;
const end = html.indexOf('</script>', start);
const raw = JSON.parse(html.slice(start, end));

const shortenUrl = (u) => (u && u.startsWith(CDN) ? u.slice(CDN.length) : u);

const foldTurkishI = (s) => s.replace(/İ/g, 'I').replace(/ı/g, 'i');

const titleCase = (s) =>
  foldTurkishI(s)
    .toLowerCase()
    .replace(/(^|[\s\-/])(\p{L})/gu, (_, p, c) => p + c.toUpperCase());

const COLOUR_PLACEHOLDERS = new Set(['nan', 'standard', 'std', 'none', 'null', 'n/a', '-', '']);

function colourName(value, locale) {
  const text = String(value ?? '').trim();
  if (COLOUR_PLACEHOLDERS.has(text.toLowerCase())) return '';
  const lower = locale === 'tr' ? text.toLocaleLowerCase('tr-TR') : text.toLowerCase();
  return lower.replace(/(^|[\s\-/])(\p{L})/gu, (_, p, c) =>
    p + (locale === 'tr' ? c.toLocaleUpperCase('tr-TR') : c.toUpperCase())
  );
}

const COLOUR_PHRASES = {
  'taş rengi': 'Stone', 'kiremit rengi': 'Brick', 'acı kahve': 'Dark Coffee',
  'nar çiçeği': 'Coral Red', 'mint yeşil': 'Mint Green', 'petrol yeşili': 'Petrol Green',
  'petrol mavisi': 'Petrol Blue', 'fıstık yeşili': 'Pistachio Green',
  'kolej yeşili': 'College Green', 'safran sarı': 'Saffron Yellow',
  'parlament mavi': 'Parliament Blue', 'saks mavi': 'Royal Blue', 'buz mavi': 'Ice Blue',
  'vişne rengi': 'Cherry', 'gül kurusu': 'Dusty Rose', 'civciv sarı': 'Chick Yellow',
  'çikolata kahve': 'Chocolate Brown', 'leopar desenli': 'Leopard Print',
  'yılan desenli': 'Snake Print', 'tiger desenli': 'Tiger Print', 'cow desenli': 'Cow Print',
  'çiçek desenli': 'Floral', 'çok renkli': 'Multicolour', grimelanj: 'Grey Melange',
  karmelanj: 'Dark Melange', yavruağzı: 'Peach Pink', 'şeker pembesi': 'Candy Pink',
  mandalina: 'Tangerine', 'granit yeşili': 'Granite Green', 'orta mavi': 'Medium Blue',
  'şampanya rengi': 'Champagne', 'zebra desenli': 'Zebra Print',
};

const COLOUR_WORDS = {
  açık: 'Light', koyu: 'Dark', neon: 'Neon', siyah: 'Black', beyaz: 'White',
  lacivert: 'Navy', ekru: 'Ecru', bej: 'Beige', mavi: 'Blue', gri: 'Grey',
  yeşil: 'Green', pembe: 'Pink', kahverengi: 'Brown', kahve: 'Brown', haki: 'Khaki',
  kırmızı: 'Red', antrasit: 'Charcoal', sarı: 'Yellow', sari: 'Yellow', vizon: 'Mink',
  bordo: 'Burgundy', mor: 'Purple', turuncu: 'Orange', lila: 'Lilac', krem: 'Cream',
  turkuaz: 'Turquoise', hardal: 'Mustard', somon: 'Salmon', fuşya: 'Fuchsia',
  mürdüm: 'Plum', pudra: 'Powder Pink', taba: 'Tan', füme: 'Smoke', indigo: 'Indigo',
  lime: 'Lime', vanilya: 'Vanilla', şeftali: 'Peach', desenli: 'Patterned',
  çizgili: 'Striped', baskılı: 'Printed', puantiyeli: 'Polka Dot', leopar: 'Leopard',
  grimelanj: 'Grey Melange', taşlı: 'Stone-Set', karamel: 'Caramel', zebra: 'Zebra',
};

const COLOUR_SPLIT = /(\s*[/|–]\s*|\s*-\s*)/;

function translatePart(part) {
  const key = part.toLocaleLowerCase('tr-TR').trim();
  if (!key) return part;
  if (COLOUR_PHRASES[key]) return COLOUR_PHRASES[key];

  const words = key.split(/\s+/);
  const english = words.map((w) => COLOUR_WORDS[w]);
  if (english.every(Boolean)) return english.join(' ');
  return part;
}

function colourToEnglish(tr) {
  if (!tr) return tr;
  return tr
    .split(COLOUR_SPLIT)
    .map((chunk) => (COLOUR_SPLIT.test(chunk) ? chunk : translatePart(chunk)))
    .join('');
}

function modelName(p) {
  const brandWords = p.brand.split(' ').length;
  const token = p.title_en.split(/\s+/)[brandWords] || '';
  if (token && !/^\d+$/.test(token)) return titleCase(token);
  const first = (p.title_tr || '').trim().split(/\s+/)[0] || '';
  return first ? titleCase(first) : p.model_id;
}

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

  const seenColours = new Set();
  const colors = (p.colors || []).flatMap((c) => {
    const tr = colourName(c.color_tr, 'tr') || colourName(c.color_en, 'en');
    let en = colourName(c.color_en, 'en') || tr;
    if (!en && !tr) return [];
    if (en === tr) en = colourToEnglish(tr);
    const key = tr.toLocaleLowerCase('tr-TR');
    if (seenColours.has(key)) return [];
    seenColours.add(key);

    const img = shortenUrl(c.image);
    let idx = gallery.indexOf(img);
    if (idx === -1 && img) {
      gallery.push(img);
      idx = gallery.length - 1;
    }
    return [[en, tr, idx]];
  });

  return {
    i: p.model_id,
    n: modelName(p),
    b: Math.max(0, BRANDS.indexOf(p.brand)),
    c: catId(p.category_en, p.category_tr),
    g: Math.max(0, GENDERS.indexOf(p.gender)),
    m: p.moq || 0,
    d: descId(p.description_en || ''),
    tr: p.title_tr || '',
    p: gallery,
    k: colors,
    z: p.sizes || [],
  };
});

const serialised = JSON.stringify({
  cdn: CDN,
  brands: BRANDS,
  genders: GENDERS,
  categories,
  descriptions,
  products,
});
for (const banned of ['price', 'fiyat', 'stock', 'stok', 'total_stock', 'variants', 'weight_kg', 'weight', 'gramaj']) {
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
