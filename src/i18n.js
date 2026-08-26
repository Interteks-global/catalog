const LANGS = ['en', 'tr'];
const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'itg-lang';

const DICT = {
  en: {
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Production & retail group',
    'nav.manifesto': 'Group',
    'nav.practice': 'Production',
    'nav.brands': 'Brands',
    'nav.catalogue': 'Catalogue',
    'nav.approach': 'Principles',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Language',
    'nav.cart': 'Request list',
    'nav.cartOpen': 'Open request list',
    'nav.menu': 'Menu',

    'hero.vol': 'Vol. 01 — Interteks Global',
    'hero.coords': 'Adıyaman · İstanbul · Barcelona',
    'hero.index': 'Four labels · 3,692 models',
    'hero.eyebrow': 'Cotton · Thread · Cloth',
    'hero.line1': 'From cotton',
    'hero.line2': 'to thread',
    'hero.line3': 'to cloth.',
    'hero.caption': 'Inside the Adıyaman mill: yarn, knit, dye, print and finish, all on one floor. Scroll to read the group.',
    'hero.scroll': 'Scroll',
    'hero.signoff': 'Adıyaman · est. 1998',

    'manifesto.label': 'Group · Chapter I',
    'manifesto.headline': 'One roof, from the <em>fibre</em> to the shop floor.',
    'manifesto.p1': 'Interteks Global started in 1998 as a small family workshop in Adıyaman. Over the 27 years since, it has brought every stage of production under one roof — yarn to fabric, weaving and knitting through to printing, embroidery and washing. Today that is a 90,000 m² production base, more than 600 people, and an export network reaching France, Germany, Italy, the United Kingdom and the United States.',
    'manifesto.p2': 'But the group is not only a manufacturer. Under Interteks Global sit four fashion labels — Grimelange among them, designed in-house — a stake in a shopping-centre investment, a head office in Istanbul and a design studio in Barcelona. The whole value chain of textile and retail, held in one place.',
    'manifesto.stat1': 'Founded',
    'manifesto.stat2': 'Years of production',
    'manifesto.stat3': 'People employed',
    'manifesto.stat4': 'Fashion labels',
    'manifesto.caption': 'From the current season',

    'practice.label': 'Production · Chapter II',
    'practice.headline': 'Five disciplines under <em>one</em> roof.',
    'practice.r1.name': 'Spinning',
    'practice.r1.desc': 'Yarn production came in-house in 2007, so count and twist are set on our own floor rather than bought in.',
    'practice.r1.meta': 'Since 2007',
    'practice.r2.name': 'Knitting &amp; dyeing',
    'practice.r2.desc': 'Knitting and dyeing were the first steps to be integrated, in 2004, and still set the hand of every fabric we develop.',
    'practice.r2.meta': 'Since 2004',
    'practice.r3.name': 'Print &amp; embroidery',
    'practice.r3.desc': 'Rotary printing was installed in 2011. With embroidery alongside it, a graphic can be sampled the same day it is drawn.',
    'practice.r3.meta': 'Since 2011',
    'practice.r4.name': 'Washing &amp; finishing',
    'practice.r4.desc': 'The last step before cutting, and the one that decides how a cloth falls and how it feels against skin.',
    'practice.r4.meta': 'Apre · Wash',
    'practice.r5.name': 'Garment',
    'practice.r5.desc': 'Cut, sewn, checked and packed on the same site, at a capacity of more than one million pieces a month.',
    'practice.r5.meta': '1M+ pieces / month',
    'practice.caption': 'The Adıyaman mill',

    'field.label': 'Brands · Chapter III',
    'field.headline': 'Four labels, one <em>thread.</em>',
    'field.c1.title': 'Grimelange',
    'field.c1.desc': 'Founded in 2020 on more than thirty years of production experience: a young, minimal reading of a complex craft. Affordable, sustainable and premium at once — less, but better.',
    'field.c1.tag': 'Since 2020 · Galataport',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc': 'Drawn from the rhythm of the city. Urban Beat brings movement, energy and performance together in a modern design language, built for every moment of an active life.',
    'field.c2.tag': 'Sportswear · Performance',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc': 'The group’s quieter label, produced on the same integrated line and to the same standard as the rest of the portfolio.',
    'field.c3.tag': 'Essentials',
    'field.browse': 'Browse the catalogue',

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
    'cat.colours': 'Colours',
    'cat.code': 'Model code',
    'cat.viewDetail': 'View details',
    'cat.women': "Women's",
    'cat.men': "Men's",
    'cat.unisex': 'Unisex',

    'modal.close': 'Close',
    'modal.prev': 'Previous image',
    'modal.next': 'Next image',
    'modal.quantity': 'Quantity',
    'modal.chooseColour': 'Colour',
    'modal.chooseSize': 'Size',
    'modal.anyColour': 'Any / to be confirmed',
    'modal.anySize': 'Full size run',

    'approach.label': 'Principles · Chapter V',
    'approach.headline': 'Four <em>principles.</em>',
    'approach.s1.title': 'Integrity',
    'approach.s1.text': 'Every stage from yarn to brand is run under our own roof, which gives us speed, consistency and complete quality control.',
    'approach.s2.title': 'Agility',
    'approach.s2.text': 'A flexible production structure and a digitalised supply chain let us answer trends quickly and deliver orders in two to four weeks.',
    'approach.s3.title': 'Responsibility',
    'approach.s3.text': 'We measure and manage our impact through production certified to GOTS, Better Cotton Initiative, OCS, GRS and RCS.',
    'approach.s4.title': 'Investing in people',
    'approach.s4.text': 'A significant share of our more than 600 employees are women, and we hire largely from the region, contributing to local development.',
    'approach.caption': 'Finishing, Adıyaman',

    'contact.label': 'Contact · Chapter VI',
    'contact.headline': 'Tell us your story. We will bring the <em>cloth.</em>',
    'contact.mill': 'Head office &amp; showroom',
    'contact.millText': 'Mithatpaşa Mah., Selanik Bulvarı No:159/A<br />Kemerburgaz, Eyüp, İstanbul',
    'contact.follow': 'Production facility',
    'contact.service': 'Design studio',
    'contact.serviceText': 'Barcelona, Spain<br />Istanbul design office since 2013',

    'nav.stores': 'Stores',

    'hero.pauseVideo': 'Pause the background video',

    'field.c4.title': 'Naellé',

    'field.c4.desc': 'A timeless, elegant signature set in Marcellus. The product category and brand narrative are still being written, and will be completed to the same depth as Grimelange.',

    'field.c4.tag': 'In development',

    'field.note': 'Grimelange, Urban Beat and Ethiquet are in the catalogue below. Naellé joins once its collection is set.',

    'stores.label': 'Retail',

    'stores.headline': 'Where the cloth meets the <em>street.</em>',

    'stores.intro': 'Grimelange’s experience store at Galataport and the group’s retail footprint. Production is only half the chain — the other half is a doorway. “Not Just Clothes. Mood Swings Included.”',

    'stores.prev': 'Previous photograph',

    'stores.next': 'Next photograph',

    'contact.followText': 'Petrol Mah., Organize Sanayi Bölgesi<br />02200 Adıyaman',

    'footer.copy': '© 2026 Interteks Global',
    'footer.tagline': 'Cotton · Thread · Cloth',
    'footer.top': 'Back to top ↑',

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
    'col.image': 'Image',
    'export.title': 'Request list — Interteks Global',
    'export.date': 'Date',
  },

  tr: {
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Üretim & perakende grubu',
    'nav.manifesto': 'Grup',
    'nav.practice': 'Üretim',
    'nav.brands': 'Markalar',
    'nav.catalogue': 'Katalog',
    'nav.approach': 'İlkeler',
    'nav.contact': 'İletişim',
    'nav.langLabel': 'Dil',
    'nav.cart': 'Talep listesi',
    'nav.cartOpen': 'Talep listesini aç',
    'nav.menu': 'Menü',

    'hero.vol': 'Cilt 01 — Interteks Global',
    'hero.coords': 'Adıyaman · İstanbul · Barselona',
    'hero.index': 'Dört marka · 3.692 model',
    'hero.eyebrow': 'Pamuk · İplik · Kumaş',
    'hero.line1': 'Pamuktan',
    'hero.line2': 'ipliğe',
    'hero.line3': 'kumaşa.',
    'hero.caption': 'Adıyaman fabrikasının içinden: iplik, örgü, boya, baskı ve terbiye — hepsi tek çatı altında. Grubu okumak için kaydırın.',
    'hero.scroll': 'Kaydır',
    'hero.signoff': 'Adıyaman · 1998’den beri',

    'manifesto.label': 'Grup · Bölüm I',
    'manifesto.headline': 'Elyaftan mağaza rafına, <em>tek</em> çatı altında.',
    'manifesto.p1': '1998’de Adıyaman’da küçük bir aile atölyesi olarak kurulduk. Aradan geçen 27 yılda; iplikten kumaşa, dokuma ve örgüden baskı, nakış ve yıkamaya kadar üretimin her aşamasını kendi çatımız altında topladık. Bugün 90.000 metrekarelik bir üretim üssü, 600’ü aşkın çalışan ve Fransa’dan Almanya’ya, İtalya’dan İngiltere’ye, ABD’ye kadar uzanan bir ihracat ağıyla Türkiye’nin en köklü entegre tekstil gruplarından biriyiz.',
    'manifesto.p2': 'Ama biz yalnızca bir üretici değiliz. Interteks Global çatısı altında; kendi tasarımımız olan Grimelange’ın da aralarında bulunduğu dört moda markamız, iştirak olduğumuz bir alışveriş merkezi yatırımımız, İstanbul’da genel merkezimiz ve Barselona’da tasarım stüdyomuzla tekstilin ve perakendenin tüm değer zincirinde yer alıyoruz.',
    'manifesto.stat1': 'Kuruluş',
    'manifesto.stat2': 'Yıllık üretim tecrübesi',
    'manifesto.stat3': 'Toplam çalışan',
    'manifesto.stat4': 'Moda markası',
    'manifesto.caption': 'Bu sezondan',

    'practice.label': 'Üretim · Bölüm II',
    'practice.headline': '<em>Tek</em> çatı altında beş disiplin.',
    'practice.r1.name': 'İplik eğirme',
    'practice.r1.desc': 'İplik üretimi 2007’de devreye girdi; numara ve büküm satın alınmak yerine kendi tesisimizde belirleniyor.',
    'practice.r1.meta': '2007’den beri',
    'practice.r2.name': 'Örgü &amp; boyama',
    'practice.r2.desc': 'Örgü ve boyama, 2004’te entegre edilen ilk adımlardı; geliştirdiğimiz her kumaşın tuşesini hâlâ burası belirliyor.',
    'practice.r2.meta': '2004’ten beri',
    'practice.r3.name': 'Baskı &amp; nakış',
    'practice.r3.desc': 'Rotatif baskı teknolojisi 2011’de kuruldu. Yanındaki nakış hattıyla birlikte bir grafik, çizildiği gün numunelenebiliyor.',
    'practice.r3.meta': '2011’den beri',
    'practice.r4.name': 'Yıkama &amp; terbiye',
    'practice.r4.desc': 'Kesimden önceki son adım; kumaşın nasıl döküleceğine ve tende nasıl duracağına karar veren aşama.',
    'practice.r4.meta': 'Apre · Yıkama',
    'practice.r5.name': 'Konfeksiyon',
    'practice.r5.desc': 'Aynı tesiste kesilir, dikilir, kontrol edilir ve paketlenir; aylık bir milyon parçayı aşan kapasiteyle.',
    'practice.r5.meta': 'Aylık 1M+ parça',
    'practice.caption': 'Adıyaman fabrikası',

    'field.label': 'Markalar · Bölüm III',
    'field.headline': 'Dört marka, tek <em>iplik.</em>',
    'field.c1.title': 'Grimelange',
    'field.c1.desc': '2020’de, 30 yılı aşkın üretim tecrübemizin üzerine kurulan Grimelange, karmaşık üretim dünyasının genç ve dinamik yorumu. Minimal tasarım felsefesiyle satın alınabilir, sürdürülebilir ve premium giysiler üretiyor; “az çoktur” ilkesine inanıyor.',
    'field.c1.tag': '2020’den beri · Galataport',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc': 'Şehrin ritminden ilham alan Urban Beat, hareketi, enerjiyi ve performansı modern bir tasarım diliyle buluşturuyor; aktif yaşamın her anı için tasarlanıyor.',
    'field.c2.tag': 'Spor giyim · Performans',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc': 'Grubun daha sakin markası; portföyün geri kalanıyla aynı entegre hatta ve aynı standartta üretiliyor.',
    'field.c3.tag': 'Temel parçalar',
    'field.browse': 'Kataloğa göz atın',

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
    'cat.colours': 'Renkler',
    'cat.code': 'Model kodu',
    'cat.viewDetail': 'Detayları gör',
    'cat.women': 'Kadın',
    'cat.men': 'Erkek',
    'cat.unisex': 'Unisex',

    'modal.close': 'Kapat',
    'modal.prev': 'Önceki görsel',
    'modal.next': 'Sonraki görsel',
    'modal.quantity': 'Adet',
    'modal.chooseColour': 'Renk',
    'modal.chooseSize': 'Beden',
    'modal.anyColour': 'Farketmez / sonra belirlenecek',
    'modal.anySize': 'Tam beden serisi',

    'approach.label': 'İlkeler · Bölüm V',
    'approach.headline': 'Dört <em>ilke.</em>',
    'approach.s1.title': 'Bütünlük',
    'approach.s1.text': 'İplikten markaya kadar her aşamayı kendi çatımız altında yönetiyoruz; bu da bize hız, tutarlılık ve tam kalite kontrolü sağlıyor.',
    'approach.s2.title': 'Çeviklik',
    'approach.s2.text': 'Esnek üretim yapımız ve dijitalleşen tedarik zincirimizle trendlere hızlı yanıt veriyor, siparişleri 2–4 hafta içinde teslim ediyoruz.',
    'approach.s3.title': 'Sorumluluk',
    'approach.s3.text': 'GOTS, Better Cotton Initiative, OCS, GRS ve RCS sertifikalarıyla belgelenen bir üretim anlayışıyla etkimizi ölçüp yönetiyoruz.',
    'approach.s4.title': 'İnsana yatırım',
    'approach.s4.text': '600’ü aşkın çalışanımızın önemli bölümü kadın; istihdamımızı büyük ölçüde yerelden sağlayarak bölgesel kalkınmaya katkı sunuyoruz.',
    'approach.caption': 'Terbiye, Adıyaman',

    'contact.label': 'İletişim · Bölüm VI',
    'contact.headline': 'Bize hikâyenizi anlatın. <em>Kumaşı</em> biz getirelim.',
    'contact.mill': 'Genel merkez &amp; showroom',
    'contact.millText': 'Mithatpaşa Mah., Selanik Bulvarı No:159/A<br />Kemerburgaz, Eyüp, İstanbul',
    'contact.follow': 'Üretim tesisi',
    'contact.service': 'Tasarım ofisi',
    'contact.serviceText': 'Barselona, İspanya<br />2013’ten beri İstanbul tasarım ofisi',

    'nav.stores': 'Mağazalar',

    'hero.pauseVideo': 'Arka plan videosunu duraklat',

    'field.c4.title': 'Naellé',

    'field.c4.desc': 'Marcellus tipografisiyle kurulmuş, zamansız ve zarif bir imza. Ürün kategorisi ve marka anlatısı henüz yazılıyor; Grimelange ile aynı derinlikte tamamlanacak.',

    'field.c4.tag': 'Geliştirme aşamasında',

    'field.note': 'Grimelange, Urban Beat ve Ethiquet aşağıdaki katalogda yer alıyor. Naellé, koleksiyonu belirlendiğinde eklenecek.',

    'stores.label': 'Perakende',

    'stores.headline': 'Kumaşın <em>sokakla</em> buluştuğu yer.',

    'stores.intro': 'Grimelange’ın Galataport’taki deneyim mağazası ve grubun perakende ayak izi. Üretim zincirin yalnızca yarısı — diğer yarısı bir kapı. “Not Just Clothes. Mood Swings Included.”',

    'stores.prev': 'Önceki fotoğraf',

    'stores.next': 'Sonraki fotoğraf',

    'contact.followText': 'Petrol Mah., Organize Sanayi Bölgesi<br />02200 Adıyaman',

    'footer.copy': '© 2026 Interteks Global',
    'footer.tagline': 'Pamuk · İplik · Kumaş',
    'footer.top': 'Başa dön ↑',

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
    'col.image': 'Görsel',
    'export.title': 'Talep listesi — Interteks Global',
    'export.date': 'Tarih',
  },
};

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

export function t(key, vars) {
  let value = DICT[current][key] ?? DICT[DEFAULT_LANG][key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, replacement);
    }
  }
  return value;
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function applyTranslations(root = document) {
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

function setLang(lang, { persist = true } = {}) {
  if (!LANGS.includes(lang) || lang === current) return;
  current = lang;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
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
