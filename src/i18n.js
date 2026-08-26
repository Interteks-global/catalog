/* ==================================================================
   i18n — two languages, English first.

   Static copy lives in DICT below and is applied to any element
   carrying data-i18n (text) or data-i18n-attr (attributes, given as
   "attribute:key" pairs separated by commas).

   Product copy is NOT here — it comes from the catalogue data, which
   ships both an English and a Turkish string per field.
================================================================== */

export const LANGS = ['en', 'tr'];
export const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'itg-lang';

const DICT = {
  en: {
    /* nav */
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Wholesale & export',
    'nav.manifesto': 'House',
    'nav.practice': 'Practice',
    'nav.brands': 'Brands',
    'nav.catalogue': 'Catalogue',
    'nav.approach': 'Approach',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Language',
    'nav.cart': 'Request list',
    'nav.cartOpen': 'Open request list',
    'nav.menu': 'Menu',

    /* hero */
    'hero.vol': 'Vol. 01 — Interteks Global',
    'hero.coords': '37.7648° N, 38.2786° E',
    'hero.index': 'Three brands · 3,692 models',
    'hero.eyebrow': 'Cotton · Thread · Cloth',
    'hero.line1': 'From cotton',
    'hero.line2': 'to thread',
    'hero.line3': 'to cloth.',
    'hero.caption':
      'Ten pieces from the current season, wound on a single warp. Scroll to turn the loom.',
    'hero.scroll': 'Scroll',
    'hero.signoff': 'Adıyaman · est. 1993',

    /* I — house */
    'manifesto.label': 'House · Chapter I',
    'manifesto.headline': 'Everyone has a story. We weave the cloth it is <em>told</em> in.',
    'manifesto.p1':
      'The mill began in 1993 on a factory floor in Adıyaman, producing ready-to-wear for European houses. In 2020 the same hands started signing their own work under three labels. Nothing else changed: the cotton still arrives raw and leaves as a finished garment without ever crossing the road.',
    'manifesto.p2':
      'A fully integrated line — cotton to thread, thread to cloth, cloth to print, embroidery and finishing — means every decision about weight, hand and drape is made in one building, by people who will see the piece again on a hanger.',
    'manifesto.stat1': 'Founded',
    'manifesto.stat2': 'Own labels',
    'manifesto.stat3': 'GOTS organic cotton',
    'manifesto.stat4': 'Integrated line',
    'manifesto.caption': 'From the current season',

    /* II — practice */
    'practice.label': 'Practice · Chapter II',
    'practice.headline': 'Five disciplines under <em>one</em> roof.',
    'practice.r1.name': 'Spinning',
    'practice.r1.desc':
      'Ring-spun yarns from GOTS-certified organic cotton, twisted to counts we set ourselves.',
    'practice.r1.meta': 'Cotton · Organic',
    'practice.r2.name': 'Weaving &amp; knitting',
    'practice.r2.desc':
      'Jersey, interlock, fleece and woven cloth developed on the mill floor for our own collections.',
    'practice.r2.meta': 'Jersey · Fleece · Woven',
    'practice.r3.name': 'Print &amp; embroidery',
    'practice.r3.desc':
      'In-house screen, digital and embroidery lines, so a graphic is sampled the same day it is drawn.',
    'practice.r3.meta': 'Screen · Digital · Stitch',
    'practice.r4.name': 'Finishing',
    'practice.r4.desc':
      'Enzyme, peach and special apre treatments — the last step that decides how a cloth feels on skin.',
    'practice.r4.meta': 'Apre · Wash',
    'practice.r5.name': 'Garment',
    'practice.r5.desc':
      'Cut, sewn, checked and packed under one roof, shipped with a support team behind it around the clock.',
    'practice.r5.meta': 'Cut · Sew · Ship',
    'practice.caption': 'Woven, printed, finished in-house',

    /* III — brands */
    'field.label': 'Brands · Chapter III',
    'field.headline': 'Three labels, one <em>thread.</em>',
    'field.c1.title': 'Grimelange',
    'field.c1.desc':
      'Minimal essentials in timeless silhouettes. Women and men, every piece in organic cotton.',
    'field.c1.tag': 'Essentials · Since 2020',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc':
      'Activewear that opens space to movement. Run, yoga, train — bindings and gathered panels in place of logos.',
    'field.c2.tag': 'Activewear · Run · Yoga',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc':
      'Where quiet is the luxury. Organic linen, hand-finished edges, and nothing that does not need to be there.',
    'field.c3.tag': 'Linen · 180 gsm',
    'field.browse': 'Browse the catalogue',

    /* IV — catalogue */
    'cat.label': 'Catalogue · Chapter IV',
    'cat.headline': 'The whole <em>book,</em> open.',
    'cat.intro':
      'Every model currently on the floor, across all three labels. Build a request list and send it to us — we come back with lead times, minimums and terms.',
    'cat.brandAll': 'All brands',
    'cat.searchLabel': 'Search',
    'cat.searchPlaceholder': 'Search by name, category or code',
    'cat.category': 'Category',
    'cat.categoryAll': 'All categories',
    'cat.gender': 'Line',
    'cat.genderAll': 'All lines',
    'cat.size': 'Size',
    'cat.sizeAll': 'All sizes',
    'cat.sort': 'Sort',
    'cat.sortFeatured': 'Featured',
    'cat.sortAZ': 'Name A–Z',
    'cat.sortZA': 'Name Z–A',
    'cat.reset': 'Clear filters',
    'cat.countOne': '{n} model',
    'cat.countMany': '{n} models',
    'cat.loading': 'Loading the catalogue…',
    'cat.error': 'The catalogue could not be loaded. Please refresh the page.',
    'cat.empty': 'No model matches these filters.',
    'cat.loadMore': 'Load more',
    'cat.add': 'Add to list',
    'cat.added': 'Added',
    'cat.moq': 'Min. order',
    'cat.moqUnit': '{n} pcs',
    'cat.weight': 'Unit weight',
    'cat.colours': 'Colours',
    'cat.sizes': 'Sizes',
    'cat.code': 'Model code',
    'cat.viewDetail': 'View details',
    'cat.women': "Women's",
    'cat.men': "Men's",
    'cat.unisex': 'Unisex',

    /* product modal */
    'modal.close': 'Close',
    'modal.prev': 'Previous image',
    'modal.next': 'Next image',
    'modal.quantity': 'Quantity',
    'modal.chooseColour': 'Colour',
    'modal.chooseSize': 'Size',
    'modal.anyColour': 'Any / to be confirmed',
    'modal.anySize': 'Full size run',
    'modal.about': 'About this model',

    /* V — approach */
    'approach.label': 'Approach · Chapter V',
    'approach.headline': 'Four passes of the <em>shuttle.</em>',
    'approach.s1.title': 'Cotton',
    'approach.s1.text':
      'GOTS-certified organic cotton, bought as fibre, not as fabric. The origin sets the ceiling for everything after.',
    'approach.s2.title': 'Thread',
    'approach.s2.text':
      'Spun in the same building to a count and twist we write ourselves, then sampled until the hand is right.',
    'approach.s3.title': 'Cloth',
    'approach.s3.text':
      'Knitted or woven, printed or embroidered, then finished. First metres are worn and washed before anything goes to the line.',
    'approach.s4.title': 'Garment',
    'approach.s4.text':
      'Cut, sewn, checked. Affordable and sustainable are not a trade-off when the whole chain is yours to balance.',
    'approach.caption': 'Finishing, chapter V',

    /* VI — contact */
    'contact.label': 'Contact · Chapter VI',
    'contact.headline': 'Tell us your story. We will bring the <em>cloth.</em>',
    'contact.mill': 'Mill &amp; studio',
    'contact.millText': 'Interteks Global<br />Adıyaman, Türkiye',
    'contact.follow': 'Labels',
    'contact.service': 'Service',
    'contact.serviceText': 'Support around the clock<br />Worldwide wholesale &amp; export',

    /* footer */
    'footer.copy': '© 2026 Interteks Global',
    'footer.tagline': 'Cotton · Thread · Cloth',
    'footer.top': 'Back to top ↑',

    /* cart drawer */
    'cart.title': 'Request list',
    'cart.close': 'Close request list',
    'cart.empty': 'Your request list is empty. Add models from the catalogue.',
    'cart.emptyCta': 'Go to the catalogue',
    'cart.item': 'model',
    'cart.items': 'models',
    'cart.totalUnits': 'Total units',
    'cart.remove': 'Remove',
    'cart.clear': 'Empty the list',
    'cart.clearConfirm': 'Remove every model from the request list?',
    'cart.qty': 'Quantity',
    'cart.export': 'Download',
    'cart.exportXlsx': 'Excel (.xlsx)',
    'cart.exportCsv': 'CSV (.csv)',
    'cart.sendTitle': 'Send by e-mail',
    'cart.sendIntro':
      'Your list opens in your own mail app, pre-filled and addressed to us. Attach the Excel or CSV file above if you would like the full table.',
    'cart.name': 'Full name',
    'cart.company': 'Company',
    'cart.email': 'E-mail',
    'cart.phone': 'Phone',
    'cart.country': 'Country',
    'cart.note': 'Note',
    'cart.notePlaceholder': 'Lead time, packaging, labelling, anything else…',
    'cart.required': 'required',
    'cart.send': 'Open e-mail',
    'cart.copy': 'Copy list as text',
    'cart.copied': 'Copied',
    'cart.errName': 'Please enter your name.',
    'cart.errEmail': 'Please enter a valid e-mail address.',
    'cart.errEmpty': 'Add at least one model first.',
    'cart.mailOpened':
      'Your mail app should now be open. If nothing happened, use “Copy list as text” and paste it into a new message to {email}.',
    'cart.longList':
      'The list is long, so the e-mail carries a summary. Download the Excel file above and attach it to the message.',

    /* export column headings */
    'col.no': 'No',
    'col.brand': 'Brand',
    'col.name': 'Model',
    'col.code': 'Model code',
    'col.category': 'Category',
    'col.line': 'Line',
    'col.colour': 'Colour',
    'col.size': 'Size',
    'col.qty': 'Quantity',
    'col.moq': 'Min. order',
    'col.weight': 'Unit weight (kg)',
    'col.image': 'Image',
    'export.title': 'Request list — Interteks Global',
    'export.date': 'Date',
    'export.contact': 'Contact',
  },

  tr: {
    /* nav */
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Toptan & ihracat',
    'nav.manifesto': 'Kuruluş',
    'nav.practice': 'Üretim',
    'nav.brands': 'Markalar',
    'nav.catalogue': 'Katalog',
    'nav.approach': 'Yaklaşım',
    'nav.contact': 'İletişim',
    'nav.langLabel': 'Dil',
    'nav.cart': 'Talep listesi',
    'nav.cartOpen': 'Talep listesini aç',
    'nav.menu': 'Menü',

    /* hero */
    'hero.vol': 'Cilt 01 — Interteks Global',
    'hero.coords': '37.7648° K, 38.2786° D',
    'hero.index': 'Üç marka · 3.692 model',
    'hero.eyebrow': 'Pamuk · İplik · Kumaş',
    'hero.line1': 'Pamuktan',
    'hero.line2': 'ipliğe',
    'hero.line3': 'kumaşa.',
    'hero.caption':
      'Bu sezondan on parça, tek bir çözgüye sarıldı. Tezgâhı döndürmek için kaydırın.',
    'hero.scroll': 'Kaydır',
    'hero.signoff': 'Adıyaman · 1993’ten beri',

    /* I — house */
    'manifesto.label': 'Kuruluş · Bölüm I',
    'manifesto.headline':
      'Herkesin bir hikâyesi var. Biz o hikâyenin <em>anlatıldığı</em> kumaşı dokuyoruz.',
    'manifesto.p1':
      'Fabrika 1993’te Adıyaman’da, Avrupalı markalar için hazır giyim üreterek başladı. 2020’de aynı eller kendi işlerini üç marka altında imzalamaya başladı. Başka hiçbir şey değişmedi: pamuk hâlâ ham geliyor ve yolun karşısına hiç geçmeden bitmiş bir giysi olarak çıkıyor.',
    'manifesto.p2':
      'Tam entegre bir hat — pamuktan ipliğe, iplikten kumaşa, kumaştan baskıya, nakışa ve terbiyeye — gramaj, tuşe ve dökümle ilgili her kararın tek bir binada, o parçayı askıda yeniden görecek insanlar tarafından verilmesi demek.',
    'manifesto.stat1': 'Kuruluş',
    'manifesto.stat2': 'Kendi markaları',
    'manifesto.stat3': 'GOTS organik pamuk',
    'manifesto.stat4': 'Entegre hat',
    'manifesto.caption': 'Bu sezondan',

    /* II — practice */
    'practice.label': 'Üretim · Bölüm II',
    'practice.headline': '<em>Tek</em> çatı altında beş disiplin.',
    'practice.r1.name': 'İplik eğirme',
    'practice.r1.desc':
      'GOTS sertifikalı organik pamuktan ring iplik; numarası ve bükümü bizim belirlediğimiz değerlerde.',
    'practice.r1.meta': 'Pamuk · Organik',
    'practice.r2.name': 'Dokuma &amp; örme',
    'practice.r2.desc':
      'Kendi koleksiyonlarımız için fabrika zemininde geliştirilen süprem, interlok, polar ve dokuma kumaşlar.',
    'practice.r2.meta': 'Süprem · Polar · Dokuma',
    'practice.r3.name': 'Baskı &amp; nakış',
    'practice.r3.desc':
      'Bünyemizdeki serigrafi, dijital baskı ve nakış hatları sayesinde bir grafik çizildiği gün numunelenir.',
    'practice.r3.meta': 'Serigrafi · Dijital · Nakış',
    'practice.r4.name': 'Terbiye',
    'practice.r4.desc':
      'Enzim, şeftali ve özel apre işlemleri — kumaşın tende nasıl duracağına karar veren son adım.',
    'practice.r4.meta': 'Apre · Yıkama',
    'practice.r5.name': 'Konfeksiyon',
    'practice.r5.desc':
      'Tek çatı altında kesilir, dikilir, kontrol edilir ve paketlenir; arkasında günün her saati çalışan bir destek ekibiyle sevk edilir.',
    'practice.r5.meta': 'Kesim · Dikim · Sevk',
    'practice.caption': 'Kendi bünyemizde dokunur, basılır, terbiye edilir',

    /* III — brands */
    'field.label': 'Markalar · Bölüm III',
    'field.headline': 'Üç marka, tek <em>iplik.</em>',
    'field.c1.title': 'Grimelange',
    'field.c1.desc':
      'Zamansız siluetlerde sade temel parçalar. Kadın ve erkek, her parça organik pamuktan.',
    'field.c1.tag': 'Temel parçalar · 2020’den beri',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc':
      'Harekete alan açan spor giyim. Koşu, yoga, antrenman — logo yerine biyeler ve büzgülü panolar.',
    'field.c2.tag': 'Spor giyim · Koşu · Yoga',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc':
      'Sessizliğin lüks olduğu yer. Organik keten, elde bitirilmiş kenarlar ve orada olması gerekmeyen hiçbir şey.',
    'field.c3.tag': 'Keten · 180 gsm',
    'field.browse': 'Kataloğa göz atın',

    /* IV — catalogue */
    'cat.label': 'Katalog · Bölüm IV',
    'cat.headline': 'Bütün <em>defter,</em> açık.',
    'cat.intro':
      'Üç markanın tamamında, şu anda üretimde olan her model. Bir talep listesi oluşturup bize gönderin — termin, minimum adet ve şartlarla size dönelim.',
    'cat.brandAll': 'Tüm markalar',
    'cat.searchLabel': 'Ara',
    'cat.searchPlaceholder': 'Model adı, kategori veya kod ile arayın',
    'cat.category': 'Kategori',
    'cat.categoryAll': 'Tüm kategoriler',
    'cat.gender': 'Grup',
    'cat.genderAll': 'Tüm gruplar',
    'cat.size': 'Beden',
    'cat.sizeAll': 'Tüm bedenler',
    'cat.sort': 'Sırala',
    'cat.sortFeatured': 'Öne çıkanlar',
    'cat.sortAZ': 'İsim A–Z',
    'cat.sortZA': 'İsim Z–A',
    'cat.reset': 'Filtreleri temizle',
    'cat.countOne': '{n} model',
    'cat.countMany': '{n} model',
    'cat.loading': 'Katalog yükleniyor…',
    'cat.error': 'Katalog yüklenemedi. Lütfen sayfayı yenileyin.',
    'cat.empty': 'Bu filtrelere uyan model yok.',
    'cat.loadMore': 'Daha fazla göster',
    'cat.add': 'Listeye ekle',
    'cat.added': 'Eklendi',
    'cat.moq': 'Min. sipariş',
    'cat.moqUnit': '{n} adet',
    'cat.weight': 'Birim ağırlık',
    'cat.colours': 'Renkler',
    'cat.sizes': 'Bedenler',
    'cat.code': 'Model kodu',
    'cat.viewDetail': 'Detayları gör',
    'cat.women': 'Kadın',
    'cat.men': 'Erkek',
    'cat.unisex': 'Unisex',

    /* product modal */
    'modal.close': 'Kapat',
    'modal.prev': 'Önceki görsel',
    'modal.next': 'Sonraki görsel',
    'modal.quantity': 'Adet',
    'modal.chooseColour': 'Renk',
    'modal.chooseSize': 'Beden',
    'modal.anyColour': 'Farketmez / sonra belirlenecek',
    'modal.anySize': 'Tam beden serisi',
    'modal.about': 'Bu model hakkında',

    /* V — approach */
    'approach.label': 'Yaklaşım · Bölüm V',
    'approach.headline': 'Mekiğin <em>dört</em> geçişi.',
    'approach.s1.title': 'Pamuk',
    'approach.s1.text':
      'GOTS sertifikalı organik pamuk; kumaş olarak değil, elyaf olarak alınır. Kaynak, sonrasındaki her şeyin tavanını belirler.',
    'approach.s2.title': 'İplik',
    'approach.s2.text':
      'Aynı binada, numarasını ve bükümünü kendimiz yazdığımız değerlerde eğrilir; tuşe doğru olana kadar numunelenir.',
    'approach.s3.title': 'Kumaş',
    'approach.s3.text':
      'Örülür ya da dokunur, basılır ya da nakışlanır, sonra terbiye edilir. İlk metreler hatta girmeden önce giyilir ve yıkanır.',
    'approach.s4.title': 'Giysi',
    'approach.s4.text':
      'Kesilir, dikilir, kontrol edilir. Zincirin tamamı sizin elinizdeyken erişilebilirlik ile sürdürülebilirlik bir ödünleşme değildir.',
    'approach.caption': 'Terbiye, bölüm V',

    /* VI — contact */
    'contact.label': 'İletişim · Bölüm VI',
    'contact.headline': 'Bize hikâyenizi anlatın. Kumaşı biz getirelim.',
    'contact.mill': 'Fabrika &amp; atölye',
    'contact.millText': 'Interteks Global<br />Adıyaman, Türkiye',
    'contact.follow': 'Markalar',
    'contact.service': 'Hizmet',
    'contact.serviceText': 'Günün her saati destek<br />Dünya geneline toptan &amp; ihracat',

    /* footer */
    'footer.copy': '© 2026 Interteks Global',
    'footer.tagline': 'Pamuk · İplik · Kumaş',
    'footer.top': 'Başa dön ↑',

    /* cart drawer */
    'cart.title': 'Talep listesi',
    'cart.close': 'Talep listesini kapat',
    'cart.empty': 'Talep listeniz boş. Katalogdan model ekleyin.',
    'cart.emptyCta': 'Kataloğa git',
    'cart.item': 'model',
    'cart.items': 'model',
    'cart.totalUnits': 'Toplam adet',
    'cart.remove': 'Çıkar',
    'cart.clear': 'Listeyi boşalt',
    'cart.clearConfirm': 'Talep listesindeki tüm modeller kaldırılsın mı?',
    'cart.qty': 'Adet',
    'cart.export': 'İndir',
    'cart.exportXlsx': 'Excel (.xlsx)',
    'cart.exportCsv': 'CSV (.csv)',
    'cart.sendTitle': 'E-posta ile gönder',
    'cart.sendIntro':
      'Listeniz kendi e-posta uygulamanızda, bize adreslenmiş ve önceden doldurulmuş olarak açılır. Tam tabloyu iletmek isterseniz yukarıdaki Excel veya CSV dosyasını mesaja ekleyin.',
    'cart.name': 'Ad soyad',
    'cart.company': 'Şirket',
    'cart.email': 'E-posta',
    'cart.phone': 'Telefon',
    'cart.country': 'Ülke',
    'cart.note': 'Not',
    'cart.notePlaceholder': 'Termin, ambalaj, etiketleme, diğer…',
    'cart.required': 'zorunlu',
    'cart.send': 'E-postayı aç',
    'cart.copy': 'Listeyi metin olarak kopyala',
    'cart.copied': 'Kopyalandı',
    'cart.errName': 'Lütfen adınızı girin.',
    'cart.errEmail': 'Lütfen geçerli bir e-posta adresi girin.',
    'cart.errEmpty': 'Önce en az bir model ekleyin.',
    'cart.mailOpened':
      'E-posta uygulamanız açılmış olmalı. Bir şey olmadıysa “Listeyi metin olarak kopyala” ile kopyalayıp {email} adresine yeni bir mesajda yapıştırın.',
    'cart.longList':
      'Liste uzun olduğu için e-postaya bir özet kondu. Yukarıdaki Excel dosyasını indirip mesaja ekleyin.',

    /* export column headings */
    'col.no': 'Sıra',
    'col.brand': 'Marka',
    'col.name': 'Model',
    'col.code': 'Model kodu',
    'col.category': 'Kategori',
    'col.line': 'Grup',
    'col.colour': 'Renk',
    'col.size': 'Beden',
    'col.qty': 'Adet',
    'col.moq': 'Min. sipariş',
    'col.weight': 'Birim ağırlık (kg)',
    'col.image': 'Görsel',
    'export.title': 'Talep listesi — Interteks Global',
    'export.date': 'Tarih',
    'export.contact': 'İletişim',
  },
};

/* ------------------------------------------------------------------
   State
------------------------------------------------------------------ */
let current = DEFAULT_LANG;
const listeners = new Set();

function readStored() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(stored) ? stored : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function getLang() {
  return current;
}

/** Translate a key. `vars` fills {placeholders}. Falls back to English, then the key. */
export function t(key, vars) {
  let value = DICT[current][key] ?? DICT[DEFAULT_LANG][key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, replacement);
    }
  }
  return value;
}

/** Subscribe to language changes; returns an unsubscribe function. */
export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/* ------------------------------------------------------------------
   Applying the dictionary to the DOM

   data-i18n           → innerHTML (copy contains <em>, <br> markup)
   data-i18n-attr      → "aria-label:nav.cart, placeholder:cat.search"
------------------------------------------------------------------ */
export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });

  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

export function setLang(lang, { persist = true } = {}) {
  if (!LANGS.includes(lang) || lang === current) return;
  current = lang;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode — the choice simply does not survive a reload */
    }
  }

  document.documentElement.lang = lang;
  applyTranslations();
  listeners.forEach((fn) => fn(lang));
}

export function initI18n() {
  current = readStored();
  document.documentElement.lang = current;
  applyTranslations();

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const lang = btn.dataset.langBtn;
    const sync = () => btn.setAttribute('aria-pressed', String(getLang() === lang));
    btn.addEventListener('click', () => setLang(lang));
    onLangChange(sync);
    sync();
  });
}
