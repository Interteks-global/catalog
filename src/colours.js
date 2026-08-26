const HEX = {
  black: '#16161a', siyah: '#16161a',
  white: '#ffffff', beyaz: '#ffffff',
  navy: '#1f2a44', lacivert: '#1f2a44',
  'koyu lacivert': '#141d31',
  ecru: '#e8e0d0', ekru: '#e8e0d0',
  beige: '#d8c4a8', bej: '#d8c4a8',
  'açık bej': '#e6d8c0', 'koyu bej': '#c8b394',
  blue: '#2f6fb5', mavi: '#2f6fb5',
  'light blue': '#9cc6e6', 'açık mavi': '#9cc6e6',
  'dark blue': '#1e4272', 'koyu mavi': '#1e4272',
  'buz mavi': '#cfe4ee',
  'royal blue': '#2f5fc0', 'saks mavi': '#2f5fc0',
  'parlament mavi': '#24405e',
  'petrol mavisi': '#1d5a72',
  indigo: '#34406b', 'i̇ndigo': '#34406b',
  grey: '#9a9a9c', gri: '#9a9a9c',
  'light grey': '#cfcfd0', 'açık gri': '#cfcfd0',
  'dark grey': '#5c5c5f', 'koyu gri': '#5c5c5f',
  grimelanj: '#a7a7a5', 'koyu grimelanj': '#7a7a78',
  'charcoal melange': '#3a3a3d', antrasit: '#3a3a3d',
  'koyu antrasit': '#2b2b2e', karmelanj: '#4e4e50',
  füme: '#6a6a6e',
  green: '#3f7d4e', yeşil: '#3f7d4e',
  'light green': '#86bd82', 'açık yeşil': '#86bd82',
  'dark green': '#24512f', 'koyu yeşil': '#24512f',
  'mint yeşil': '#9ed6b8',
  'petrol yeşili': '#1f5d5b',
  'fıstık yeşili': '#9cb54a',
  'kolej yeşili': '#1f5132',
  'neon yeşil': '#62e04a',
  lime: '#b7d63b',
  khaki: '#6f6b45', haki: '#6f6b45',
  'açık haki': '#8e8a5e', 'koyu haki': '#55522f',
  pink: '#e79ab4', pembe: '#e79ab4',
  'açık pembe': '#f3c2d1', 'koyu pembe': '#d1618f',
  'powder pink': '#f0d3d2', pudra: '#f0d3d2',
  'dusty rose': '#b8767a', 'gül kurusu': '#b8767a',
  yavruağzı: '#f2b8a2',
  fuchsia: '#c8347f', fuşya: '#c8347f', 'koyu fuşya': '#a52468',
  red: '#c0392b', kırmızı: '#c0392b',
  burgundy: '#6d1f31', bordo: '#6d1f31',
  'vişne rengi': '#8c1f2f',
  'nar çiçeği': '#c94f4a',
  brown: '#6b4a33', kahverengi: '#6b4a33',
  'light brown': '#96694a', 'açık kahverengi': '#96694a',
  'dark brown': '#43291b', 'koyu kahverengi': '#43291b',
  'acı kahve': '#4a2f22',
  tan: '#a9663a', taba: '#a9663a',
  mink: '#b39d85', vizon: '#b39d85', 'koyu vizon': '#8e755d',
  yellow: '#e8c33c', sarı: '#e8c33c',
  'açık sarı': '#f2e08a', 'koyu sarı': '#d4a91f',
  'safran sarı': '#e0a52a',
  mustard: '#cf9b25', hardal: '#cf9b25',
  orange: '#e2712c', turuncu: '#e2712c',
  'kiremit rengi': '#b4552f',
  salmon: '#f0917a', somon: '#f0917a',
  purple: '#6b3fa0', mor: '#6b3fa0',
  'dark purple': '#46256e', 'koyu mor': '#46256e',
  plum: '#4f2545', mürdüm: '#4f2545', 'açık mürdüm': '#6d3a5e',
  peach: '#f6b98f', şeftali: '#f6b98f',
  lilac: '#b9a3d6', lila: '#b9a3d6', 'açık lila': '#d5c6e8',
  turquoise: '#37b3ac', turkuaz: '#37b3ac', 'koyu turkuaz': '#1f8f8a',
  cream: '#f2e9d6', krem: '#f2e9d6',
  vanilya: '#f0e6c8',
  'taş rengi': '#c9c2b6',
  'candy pink': '#f4a7c3', 'şeker pembesi': '#f4a7c3',
  tangerine: '#f08a2e', mandalina: '#f08a2e',
  'granite green': '#4c5a4a', 'granit yeşili': '#4c5a4a',
  'medium blue': '#3f7fbf', 'orta mavi': '#3f7fbf',
  'grey melange': '#a7a7a5', 'dark melange': '#4e4e50',
  'dark grey melange': '#7a7a78', 'koyu grimelanj': '#7a7a78',
  champagne: '#e6d9bd', 'şampanya rengi': '#e6d9bd',
  caramel: '#a9713e', karamel: '#a9713e',
  stone: '#c9c2b6', brick: '#b4552f', 'dark coffee': '#4a2f22',
  'coral red': '#c94f4a', 'mint green': '#9ed6b8', 'petrol green': '#1f5d5b',
  'petrol blue': '#1d5a72', 'pistachio green': '#9cb54a', 'college green': '#1f5132',
  'saffron yellow': '#e0a52a', 'parliament blue': '#24405e', 'ice blue': '#cfe4ee',
  cherry: '#8c1f2f', 'chick yellow': '#f4dd55', 'chocolate brown': '#4a3226',
  vanilla: '#f0e6c8', smoke: '#6a6a6e', 'peach pink': '#f2b8a2',
};

const PATTERN_WORDS = [
  'desenli', 'çizgili', 'baskılı', 'baskili', 'leopar', 'cow',
  'patterned', 'printed', 'striped', 'multicolor', 'çok renkli',
  'taşlı', 'stone-set', 'zebra', 'yılan', 'kaplan', 'çiçek',
];

const SPLIT = /\s*[/|–]\s*|\s*-\s*/;

const normalise = (name) =>
  String(name ?? '')
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, ' ')
    .trim();

function baseColour(part) {
  let text = normalise(part);
  if (!text) return null;
  if (HEX[text]) return HEX[text];

  for (const word of PATTERN_WORDS) {
    if (text.endsWith(' ' + word)) {
      text = text.slice(0, -(word.length + 1)).trim();
      break;
    }
  }
  return HEX[text] || null;
}

export function swatchStops(nameEn, nameTr) {
  for (const candidate of [nameTr, nameEn]) {
    const text = normalise(candidate);
    if (!text) continue;

    const parts = text.split(SPLIT).filter(Boolean);
    if (!parts.length) continue;

    const stops = parts.slice(0, 3).map(baseColour);
    if (stops.every(Boolean)) return stops;
  }
  return null;
}

export function swatchStyle(stops) {
  if (!stops) return '';
  if (stops.length === 1) return `background:${stops[0]}`;

  const slice = 100 / stops.length;
  const bands = stops
    .map((hex, i) => `${hex} ${i * slice}% ${(i + 1) * slice}%`)
    .join(', ');
  return `background:conic-gradient(from 135deg, ${bands})`;
}
