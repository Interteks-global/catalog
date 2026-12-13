// German for the product data. products.json carries English and Turkish only;
// its vocabulary is small and closed, so it is translated here by lookup.

const CATEGORIES = {
  'T-Shirts & Tops': 'T-Shirts & Tops',
  'Tank Tops & Singlets': 'Tanktops & Unterhemden',
  'Blouses & Tops': 'Blusen & Tops',
  'Polo Shirts': 'Poloshirts',
  'Sweatshirts & Hoodies': 'Sweatshirts & Hoodies',
  'Tracksuits & Lounge Sets': 'Trainingsanzüge & Loungewear',
  'Plus Size Sweatshirts': 'Sweatshirts in großen Größen',
  'Shorts & Bermudas': 'Shorts & Bermudas',
  Shirts: 'Hemden',
  'Sweatpants & Joggers': 'Jogginghosen',
  Bodysuits: 'Bodys',
  'Sweaters & Knitwear': 'Pullover & Strickwaren',
  'Plus Size T-Shirts': 'T-Shirts in großen Größen',
  'Two-Piece Sets': 'Zweiteiler',
  'Activewear Joggers': 'Sport-Jogginghosen',
  Dresses: 'Kleider',
  'Sports Bras': 'Sport-BHs',
  'Pants & Trousers': 'Hosen',
  'Plus Size Joggers': 'Jogginghosen in großen Größen',
  'Jackets & Blazers': 'Jacken & Blazer',
  'Plus Size Pants': 'Hosen in großen Größen',
  Skirts: 'Röcke',
  'Sleepwear Tops': 'Pyjamaoberteile',
  'Bustiers & Crop Tops': 'Bustiers & Crop-Tops',
  'Activewear Leggings': 'Sportleggings',
  'Plus Size Skirts': 'Röcke in großen Größen',
  Socks: 'Socken',
  Fragrance: 'Parfüm',
  'Activewear Tank Tops': 'Sport-Tanktops',
  'Activewear Jumpsuits': 'Sport-Overalls',
  'Kimonos & Kaftans': 'Kimonos & Kaftane',
  'Plus Size Bodysuits': 'Bodys in großen Größen',
  Leggings: 'Leggings',
  'Sports Crop Tops': 'Sport-Crop-Tops',
  'Activewear Shorts': 'Sportshorts',
  'Plus Size Dresses': 'Kleider in großen Größen',
  Cardigans: 'Cardigans',
  'Jeans & Denim': 'Jeans & Denim',
  'Plus Size Blouses': 'Blusen in großen Größen',
  'Plus Size Tunics': 'Tuniken in großen Größen',
  'Plus Size Shirts': 'Hemden in großen Größen',
  'Activewear Sets': 'Sport-Sets',
  'Beachwear & Pareos': 'Strandmode & Pareos',
  'Plus Size Leggings': 'Leggings in großen Größen',
  'Underwear & Boxers': 'Unterwäsche & Boxershorts',
  Yelek: 'Westen',
  'Plus Size Jackets': 'Jacken in großen Größen',
  Mont: 'Winterjacken',
  'Plus Size Tank Tops': 'Tanktops in großen Größen',
  'Yağmurluk & Rüzgarlık': 'Regen- & Windjacken',
  'Bikini Altı': 'Bikinihosen',
  'Spor T-Shirt': 'Sport-T-Shirts',
  'Deniz Şortu': 'Badeshorts',
  'Activewear Skirts': 'Sportröcke',
  'Softshell & Polar': 'Softshell & Fleece',
  'Activewear Pants': 'Sporthosen',
  'Medikal Maske': 'Medizinische Masken',
  'Plus Size Sets': 'Sets in großen Größen',
};

const COLOURS = {
  black: 'Schwarz', white: 'Weiß', navy: 'Marineblau', ecru: 'Ecru', blue: 'Blau', beige: 'Beige',
  grey: 'Grau', green: 'Grün', pink: 'Rosa', brown: 'Braun', khaki: 'Khaki', red: 'Rot',
  yellow: 'Gelb', mink: 'Nerz', burgundy: 'Bordeaux', purple: 'Lila', stone: 'Steingrau',
  orange: 'Orange', vanilla: 'Vanille', lilac: 'Flieder', brick: 'Ziegelrot', indigo: 'Indigo',
  fuchsia: 'Fuchsia', cream: 'Creme', plum: 'Pflaume', salmon: 'Lachs', turquoise: 'Türkis',
  mustard: 'Senf', charcoal: 'Anthrazit', smoke: 'Rauchgrau', lime: 'Limette', cherry: 'Kirschrot',
  tan: 'Cognac', mocha: 'Mokka', mint: 'Mint', peach: 'Pfirsich', tangerine: 'Mandarine',
  champagne: 'Champagner', camel: 'Camel', terracotta: 'Terrakotta', set: 'Set',
  multicolor: 'Mehrfarbig', multicolour: 'Mehrfarbig', floral: 'Geblümt', zebra: 'Zebra',
  patterned: 'Gemustert', striped: 'Gestreift', printed: 'Bedruckt',
  'grey melange': 'Grau meliert', 'dark grey melange': 'Dunkelgrau meliert',
  'charcoal melange': 'Anthrazit meliert', 'dark melange': 'Dunkel meliert',
  'royal blue': 'Royalblau', 'ice blue': 'Eisblau', 'petrol blue': 'Petrolblau',
  'parliament blue': 'Parlamentsblau', 'medium blue': 'Mittelblau',
  'mint green': 'Mintgrün', 'petrol green': 'Petrolgrün', 'pistachio green': 'Pistaziengrün',
  'college green': 'Collegegrün', 'granite green': 'Granitgrün', 'neon green': 'Neongrün',
  'saffron yellow': 'Safrangelb', 'chick yellow': 'Kükengelb', 'coral red': 'Korallenrot',
  'dark coffee': 'Mokkabraun', 'chocolate brown': 'Schokoladenbraun',
  'light brown caramel': 'Hellbraun Karamell', 'dusty rose': 'Altrosa',
  'powder pink': 'Puderrosa', 'peach pink': 'Pfirsichrosa', 'candy pink': 'Bonbonrosa',
  'neon pink': 'Neonpink', 'leopard print': 'Leopardenmuster', 'cow print': 'Kuhmuster',
  'tiger print': 'Tigermuster', 'snake print': 'Schlangenmuster', 'zebra print': 'Zebramuster',
  'polka dot': 'Gepunktet',
  // left untranslated in the source's English field
  siyah: 'Schwarz', beyaz: 'Weiß', lacivert: 'Marineblau', haki: 'Khaki', antrasit: 'Anthrazit',
  kahverengi: 'Braun', sari: 'Gelb', kirmizi: 'Rot', kiremit: 'Ziegelrot', taş: 'Steingrau',
  'petrol mavi': 'Petrolblau', 'buz mavi': 'Eisblau', 'somon rengi': 'Lachs',
  'parlament mavi çizgili': 'Parlamentsblau gestreift', kamuflaj: 'Camouflage', tarçın: 'Zimt',
  'mat siyah': 'Mattschwarz', 'parlak siyah': 'Glänzend Schwarz', 'asker yeşili': 'Armeegrün',
};

const SHADES = { light: 'Hell', dark: 'Dunkel' };
const PATTERNS = { striped: 'gestreift', printed: 'bedruckt', patterned: 'gemustert' };

function colourPart(part) {
  const key = part.trim().toLowerCase();
  if (COLOURS[key]) return COLOURS[key];

  const words = key.split(/\s+/);
  const pattern = PATTERNS[words.at(-1)];
  if (pattern) words.pop();

  let base = COLOURS[words.join(' ')];
  if (!base && SHADES[words[0]]) {
    const hue = COLOURS[words.slice(1).join(' ')];
    if (hue) base = SHADES[words[0]] + hue.toLowerCase();
  }
  if (!base && words.length > 1 && words.every((w) => COLOURS[w])) {
    base = words.map((w) => COLOURS[w]).join(' ');
  }
  if (!base) return part;
  return pattern ? `${base} ${pattern}` : base;
}

export const categoryDe = (en) => CATEGORIES[en] || en;

export const colourDe = (en) =>
  String(en ?? '')
    .split(/(\s*[/|–-]\s*)/)
    .map((part, i) => (i % 2 ? part : colourPart(part)))
    .join('');

export const genderDe = (en) => ({ Women: 'Damen', Men: 'Herren' })[en] || en;

export const sizeDe = (size) =>
  String(size)
    .replace(/Yaş$/, 'Jahre')
    .replace(/^(Standart|Tek Ebat)$/, 'Einheitsgröße');

export const descriptionDe = (brand, categoryEn) =>
  `${brand} ${categoryDe(categoryEn)} aus hochwertigen türkischen Textilien. Modernes Design, erstklassige Stoffqualität und hoher Tragekomfort. Hergestellt in der Türkei.`;
