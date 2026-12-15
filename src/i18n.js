const LANGS = ['en', 'tr', 'de'];
const LOCALES = { en: 'en-US', tr: 'tr-TR', de: 'de-DE' };
const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'itg-lang';

const DICT = {
  en: {
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Production & retail group',
    'nav.manifesto': 'Group',
    'nav.practice': 'Production',
    'nav.brands': 'Brands',
    'nav.catalogue': 'Quick Order',
    'nav.approach': 'Principles',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Language',
    'nav.cart': 'Request list',
    'nav.cartOpen': 'Open request list',
    'nav.menu': 'Menu',

    'hero.vol': 'Vol. 01 — Interteks Global',
    'hero.coords': 'Adıyaman · İstanbul · Barcelona',
    'hero.index': 'Since 1998 · 3,692 models',
    'hero.eyebrow': 'Cotton · Thread · Cloth',
    'hero.line1': 'From field to shelf,',
    'hero.line2': 'end to end.',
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
    'field.headline': 'Separate labels, the <em>same</em> mill.',
    'field.c1.title': 'Grimelange',
    'field.c1.desc': 'Founded in 2020 on more than thirty years of production experience: a young, minimal reading of a complex craft. Affordable, sustainable and premium at once — less, but better.',
    'field.c1.tag': 'Since 2020 · Galataport',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc': 'Drawn from the rhythm of the city. Urban Beat brings movement, energy and performance together in a modern design language, built for every moment of an active life.',
    'field.c2.tag': 'Sportswear · Performance',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc': 'The group’s quieter label, produced on the same integrated line and to the same standard as the rest of the portfolio.',
    'field.c3.tag': 'Essentials',
    'field.browse': 'Go to quick order',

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
    'cat.priceOnRequest': 'Contact us for the price',
    'cat.priceNote': 'Prices are retail list prices (PSF) in Turkish lira, Turkish VAT included. {rate} off orders of {min} pieces or more. Goods handed over in Adıyaman. As of {date}',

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
    'cart.emptyCta': 'Go to quick order',
    'cart.item': 'model',
    'cart.items': 'models',
    'cart.totalUnits': 'Total units',
    'cart.subtotal': 'Subtotal (PSF)',
    'cart.discount': 'Discount ({rate})',
    'cart.totalPrice': 'Total',
    'cart.unpriced': '{n} without a price',
    'cart.discountHint': 'Add {n} more pieces to get {rate} off the whole order.',
    'cart.discountApplied': '{rate} discount applied for {min} pieces or more.',
    'cart.delivery': 'Delivery',
    'cart.deliveryValue': 'Goods handed over in Adıyaman',
    'cart.vat': 'Turkish VAT included',
    'cart.remove': 'Remove',
    'cart.clear': 'Empty the list',
    'cart.clearConfirm': 'Remove every model from the request list?',
    'cart.qty': 'Quantity',
    'cart.export': 'Download the list',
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
    'col.unitPrice': 'PSF unit price (TRY, incl. VAT)',
    'col.discount': 'Discount',
    'col.netPrice': 'Unit price after discount (TRY, incl. VAT)',
    'col.lineTotal': 'Line total (TRY, incl. VAT)',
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
    'nav.catalogue': 'Hızlı Sipariş',
    'nav.approach': 'İlkeler',
    'nav.contact': 'İletişim',
    'nav.langLabel': 'Dil',
    'nav.cart': 'Talep listesi',
    'nav.cartOpen': 'Talep listesini aç',
    'nav.menu': 'Menü',

    'hero.vol': 'Cilt 01 — Interteks Global',
    'hero.coords': 'Adıyaman · İstanbul · Barselona',
    'hero.index': '1998’den beri · 3.692 model',
    'hero.eyebrow': 'Pamuk · İplik · Kumaş',
    'hero.line1': 'Tarladan Rafa,',
    'hero.line2': 'Tek Elden',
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
    'field.headline': 'Ayrı markalar, <em>aynı</em> fabrika.',
    'field.c1.title': 'Grimelange',
    'field.c1.desc': '2020’de, 30 yılı aşkın üretim tecrübemizin üzerine kurulan Grimelange, karmaşık üretim dünyasının genç ve dinamik yorumu. Minimal tasarım felsefesiyle satın alınabilir, sürdürülebilir ve premium giysiler üretiyor; “az çoktur” ilkesine inanıyor.',
    'field.c1.tag': '2020’den beri · Galataport',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc': 'Şehrin ritminden ilham alan Urban Beat, hareketi, enerjiyi ve performansı modern bir tasarım diliyle buluşturuyor; aktif yaşamın her anı için tasarlanıyor.',
    'field.c2.tag': 'Spor giyim · Performans',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc': 'Grubun daha sakin markası; portföyün geri kalanıyla aynı entegre hatta ve aynı standartta üretiliyor.',
    'field.c3.tag': 'Temel parçalar',
    'field.browse': 'Hızlı siparişe gidin',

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
    'cat.priceOnRequest': 'Fiyat için iletişime geçin',
    'cat.priceNote': 'Fiyatlar perakende satış fiyatıdır (PSF), Türk lirası cinsindendir ve KDV dahildir. {min} adet ve üzeri siparişlerde {rate} indirim uygulanır. Adıyaman teslimidir. Güncelleme: {date}',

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
    'cart.emptyCta': 'Hızlı siparişe git',
    'cart.item': 'model',
    'cart.items': 'model',
    'cart.totalUnits': 'Toplam adet',
    'cart.subtotal': 'Ara toplam (PSF)',
    'cart.discount': 'İndirim ({rate})',
    'cart.totalPrice': 'Toplam tutar',
    'cart.unpriced': '{n} fiyatsız',
    'cart.discountHint': '{n} adet daha ekleyin, tüm siparişte {rate} indirim kazanın.',
    'cart.discountApplied': '{min} adet ve üzeri için {rate} indirim uygulandı.',
    'cart.delivery': 'Teslimat',
    'cart.deliveryValue': 'Adıyaman teslimi',
    'cart.vat': 'KDV dahil',
    'cart.remove': 'Çıkar',
    'cart.clear': 'Listeyi boşalt',
    'cart.clearConfirm': 'Talep listesindeki tüm modeller kaldırılsın mı?',
    'cart.qty': 'Adet',
    'cart.export': 'Sepeti indir',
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
    'col.unitPrice': 'PSF birim fiyat (TL, KDV dahil)',
    'col.discount': 'İndirim',
    'col.netPrice': 'İndirimli birim fiyat (TL, KDV dahil)',
    'col.lineTotal': 'Tutar (TL, KDV dahil)',
    'col.image': 'Görsel',
    'export.title': 'Talep listesi — Interteks Global',
    'export.date': 'Tarih',
  },

  de: {
    'nav.brandAlt': 'Interteks Global',
    'nav.house': 'Produktions- & Handelsgruppe',
    'nav.manifesto': 'Gruppe',
    'nav.practice': 'Produktion',
    'nav.brands': 'Marken',
    'nav.catalogue': 'Schnellbestellung',
    'nav.approach': 'Prinzipien',
    'nav.contact': 'Kontakt',
    'nav.langLabel': 'Sprache',
    'nav.cart': 'Anfrageliste',
    'nav.cartOpen': 'Anfrageliste öffnen',
    'nav.menu': 'Menü',
    'nav.stores': 'Stores',

    'hero.vol': 'Band 01 — Interteks Global',
    'hero.coords': 'Adıyaman · Istanbul · Barcelona',
    'hero.index': 'Seit 1998 · 3.692 Modelle',
    'hero.eyebrow': 'Baumwolle · Garn · Stoff',
    'hero.line1': 'Vom Feld bis ins Regal,',
    'hero.line2': 'alles aus einer Hand.',
    'hero.caption': 'Im Werk in Adıyaman: Garn, Strick, Färberei, Druck und Ausrüstung, alles unter einem Dach. Scrollen Sie, um die Gruppe kennenzulernen.',
    'hero.scroll': 'Scrollen',
    'hero.signoff': 'Adıyaman · gegr. 1998',
    'hero.pauseVideo': 'Hintergrundvideo anhalten',

    'manifesto.label': 'Gruppe · Kapitel I',
    'manifesto.headline': 'Ein Dach, von der <em>Faser</em> bis zur Ladenfläche.',
    'manifesto.p1': 'Interteks Global begann 1998 als kleiner Familienbetrieb in Adıyaman. In den 27 Jahren seither haben wir jede Produktionsstufe unter einem Dach vereint: vom Garn zum Stoff, vom Weben und Stricken bis zu Druck, Stickerei und Wäsche. Heute sind das 90.000 m² Produktionsfläche, mehr als 600 Mitarbeitende und ein Exportnetz, das bis nach Frankreich, Deutschland, Italien, Großbritannien und in die USA reicht.',
    'manifesto.p2': 'Doch die Gruppe ist nicht nur Hersteller. Zu Interteks Global gehören vier Modemarken, darunter das im eigenen Haus entworfene Label Grimelange, die Beteiligung an einem Einkaufszentrum, die Zentrale in Istanbul und ein Designstudio in Barcelona. Die gesamte Wertschöpfungskette von Textil und Handel in einer Hand.',
    'manifesto.stat1': 'Gegründet',
    'manifesto.stat2': 'Jahre Produktionserfahrung',
    'manifesto.stat3': 'Mitarbeitende',
    'manifesto.stat4': 'Modemarken',
    'manifesto.caption': 'Aus der aktuellen Saison',

    'practice.label': 'Produktion · Kapitel II',
    'practice.headline': 'Fünf Disziplinen unter <em>einem</em> Dach.',
    'practice.r1.name': 'Spinnerei',
    'practice.r1.desc': 'Seit 2007 spinnen wir unser Garn selbst. Feinheit und Drehung bestimmen wir damit im eigenen Werk, statt fertiges Garn zuzukaufen.',
    'practice.r1.meta': 'Seit 2007',
    'practice.r2.name': 'Strickerei &amp; Färberei',
    'practice.r2.desc': 'Strickerei und Färberei wurden 2004 als Erstes integriert und prägen bis heute den Griff jedes Stoffes, den wir entwickeln.',
    'practice.r2.meta': 'Seit 2004',
    'practice.r3.name': 'Druck &amp; Stickerei',
    'practice.r3.desc': 'Der Rotationsdruck kam 2011 hinzu. Zusammen mit der Stickerei lässt sich ein Motiv noch am Tag seines Entwurfs bemustern.',
    'practice.r3.meta': 'Seit 2011',
    'practice.r4.name': 'Wäsche &amp; Ausrüstung',
    'practice.r4.desc': 'Der letzte Schritt vor dem Zuschnitt. Er entscheidet, wie ein Stoff fällt und wie er sich auf der Haut anfühlt.',
    'practice.r4.meta': 'Ausrüstung · Wäsche',
    'practice.r5.name': 'Konfektion',
    'practice.r5.desc': 'Zuschnitt, Nähen, Kontrolle und Verpackung am selben Standort, mit einer Kapazität von mehr als einer Million Teilen pro Monat.',
    'practice.r5.meta': '1 Mio.+ Teile / Monat',
    'practice.caption': 'Das Werk in Adıyaman',

    'field.label': 'Marken · Kapitel III',
    'field.headline': 'Eigene Marken, <em>dasselbe</em> Werk.',
    'field.c1.title': 'Grimelange',
    'field.c1.desc': '2020 auf der Grundlage von mehr als dreißig Jahren Produktionserfahrung gegründet: eine junge, minimalistische Interpretation eines komplexen Handwerks. Erschwinglich, nachhaltig und hochwertig zugleich. Weniger, aber besser.',
    'field.c1.tag': 'Seit 2020 · Galataport',
    'field.c2.title': 'Urban Beat',
    'field.c2.desc': 'Inspiriert vom Rhythmus der Stadt. Urban Beat verbindet Bewegung, Energie und Leistung in einer modernen Designsprache, gemacht für jeden Moment eines aktiven Lebens.',
    'field.c2.tag': 'Sportbekleidung · Performance',
    'field.c3.title': 'Ethiquet',
    'field.c3.desc': 'Die ruhigere Marke der Gruppe, gefertigt auf derselben integrierten Linie und nach demselben Standard wie das übrige Portfolio.',
    'field.c3.tag': 'Basics',
    'field.browse': 'Zur Schnellbestellung',

    'stores.label': 'Einzelhandel',
    'stores.headline': 'Wo der Stoff auf die <em>Straße</em> trifft.',
    'stores.intro': 'Der Experience Store von Grimelange in Galataport und die Ladenpräsenz der Gruppe. Die Produktion ist nur die eine Hälfte der Kette, die andere ist eine Ladentür. “Not Just Clothes. Mood Swings Included.”',
    'stores.prev': 'Vorheriges Foto',
    'stores.next': 'Nächstes Foto',

    'cat.label': 'Katalog · Kapitel IV',
    'cat.headline': 'Das ganze <em>Buch,</em> aufgeschlagen.',
    'cat.intro':
      'Alle Modelle, die derzeit in Produktion sind, aus allen drei Marken. Stellen Sie eine Anfrageliste zusammen und senden Sie sie uns. Wir melden uns mit Lieferzeiten, Mindestmengen und Konditionen.',
    'cat.brandAll': 'Alle Marken',
    'cat.searchLabel': 'Suche',
    'cat.searchPlaceholder': 'Nach Name, Kategorie oder Code suchen',
    'cat.category': 'Kategorie',
    'cat.categoryAll': 'Alle Kategorien',
    'cat.gender': 'Linie',
    'cat.genderAll': 'Alle Linien',
    'cat.size': 'Größe',
    'cat.sizeAll': 'Alle Größen',
    'cat.sort': 'Sortieren',
    'cat.sortFeatured': 'Empfohlen',
    'cat.sortAZ': 'Name A–Z',
    'cat.sortZA': 'Name Z–A',
    'cat.reset': 'Filter zurücksetzen',
    'cat.countOne': '{n} Modell',
    'cat.countMany': '{n} Modelle',
    'cat.loading': 'Katalog wird geladen…',
    'cat.error': 'Der Katalog konnte nicht geladen werden. Bitte laden Sie die Seite neu.',
    'cat.empty': 'Kein Modell entspricht diesen Filtern.',
    'cat.loadMore': 'Mehr anzeigen',
    'cat.add': 'Zur Liste',
    'cat.added': 'Hinzugefügt',
    'cat.moq': 'Mindestmenge',
    'cat.moqUnit': '{n} Stk.',
    'cat.colours': 'Farben',
    'cat.code': 'Modellcode',
    'cat.viewDetail': 'Details ansehen',
    'cat.women': 'Damen',
    'cat.men': 'Herren',
    'cat.unisex': 'Unisex',
    'cat.priceOnRequest': 'Für den Preis kontaktieren Sie uns',
    'cat.priceNote': 'Alle Preise sind Einzelhandelspreise (PSF) in Türkischen Lira, inkl. türkischer MwSt. {rate} Rabatt ab {min} Stück. Übergabe der Ware in Adıyaman. Stand: {date}',

    'modal.close': 'Schließen',
    'modal.prev': 'Vorheriges Bild',
    'modal.next': 'Nächstes Bild',
    'modal.quantity': 'Menge',
    'modal.chooseColour': 'Farbe',
    'modal.chooseSize': 'Größe',
    'modal.anyColour': 'Beliebig / noch offen',
    'modal.anySize': 'Kompletter Größensatz',

    'approach.label': 'Prinzipien · Kapitel V',
    'approach.headline': 'Vier <em>Prinzipien.</em>',
    'approach.s1.title': 'Ganzheitlichkeit',
    'approach.s1.text': 'Vom Garn bis zur Marke steuern wir jede Stufe unter dem eigenen Dach. Das gibt uns Tempo, Beständigkeit und volle Qualitätskontrolle.',
    'approach.s2.title': 'Agilität',
    'approach.s2.text': 'Dank flexibler Produktion und digitalisierter Lieferkette reagieren wir schnell auf Trends und liefern Aufträge in zwei bis vier Wochen.',
    'approach.s3.title': 'Verantwortung',
    'approach.s3.text': 'Wir messen und steuern unsere Auswirkungen durch eine Produktion, die nach GOTS, Better Cotton Initiative, OCS, GRS und RCS zertifiziert ist.',
    'approach.s4.title': 'In Menschen investieren',
    'approach.s4.text': 'Ein bedeutender Teil unserer mehr als 600 Mitarbeitenden sind Frauen. Wir stellen überwiegend aus der Region ein und tragen so zur lokalen Entwicklung bei.',
    'approach.caption': 'Ausrüstung, Adıyaman',

    'contact.label': 'Kontakt · Kapitel VI',
    'contact.headline': 'Erzählen Sie uns Ihre Geschichte. Den <em>Stoff</em> bringen wir mit.',
    'contact.mill': 'Zentrale &amp; Showroom',
    'contact.millText': 'Mithatpaşa Mah., Selanik Bulvarı No:159/A<br />Kemerburgaz, Eyüp, İstanbul',
    'contact.follow': 'Produktionsstätte',
    'contact.followText': 'Petrol Mah., Organize Sanayi Bölgesi<br />02200 Adıyaman',
    'contact.service': 'Designstudio',
    'contact.serviceText': 'Barcelona, Spanien<br />Designbüro Istanbul seit 2013',

    'footer.copy': '© 2026 Interteks Global',
    'footer.tagline': 'Baumwolle · Garn · Stoff',
    'footer.top': 'Nach oben ↑',

    'cart.title': 'Anfrageliste',
    'cart.close': 'Anfrageliste schließen',
    'cart.empty': 'Ihre Anfrageliste ist leer. Fügen Sie Modelle aus dem Katalog hinzu.',
    'cart.emptyCta': 'Zur Schnellbestellung',
    'cart.item': 'Modell',
    'cart.items': 'Modelle',
    'cart.totalUnits': 'Gesamtstückzahl',
    'cart.subtotal': 'Zwischensumme (PSF)',
    'cart.discount': 'Rabatt ({rate})',
    'cart.totalPrice': 'Gesamtpreis',
    'cart.unpriced': '{n} ohne Preis',
    'cart.discountHint': 'Noch {n} Stück, dann erhalten Sie {rate} Rabatt auf die gesamte Bestellung.',
    'cart.discountApplied': '{rate} Rabatt ab {min} Stück berücksichtigt.',
    'cart.delivery': 'Lieferung',
    'cart.deliveryValue': 'Übergabe der Ware in Adıyaman',
    'cart.vat': 'inkl. türkischer MwSt.',
    'cart.remove': 'Entfernen',
    'cart.clear': 'Liste leeren',
    'cart.clearConfirm': 'Alle Modelle aus der Anfrageliste entfernen?',
    'cart.qty': 'Menge',
    'cart.export': 'Liste herunterladen',
    'cart.exportXlsx': 'Excel (.xlsx)',
    'cart.exportCsv': 'CSV (.csv)',
    'cart.sendTitle': 'Per E-Mail senden',
    'cart.sendIntro':
      'Ihre Liste öffnet sich vorausgefüllt und an uns adressiert in Ihrem E-Mail-Programm. Hängen Sie die Excel- oder CSV-Datei von oben an, wenn Sie die vollständige Tabelle mitsenden möchten.',
    'cart.name': 'Vor- und Nachname',
    'cart.company': 'Unternehmen',
    'cart.email': 'E-Mail',
    'cart.phone': 'Telefon',
    'cart.country': 'Land',
    'cart.note': 'Anmerkung',
    'cart.notePlaceholder': 'Lieferzeit, Verpackung, Etikettierung, Sonstiges…',
    'cart.send': 'E-Mail öffnen',
    'cart.copy': 'Liste als Text kopieren',
    'cart.copied': 'Kopiert',
    'cart.errName': 'Bitte geben Sie Ihren Namen ein.',
    'cart.errEmail': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    'cart.errEmpty': 'Fügen Sie zuerst mindestens ein Modell hinzu.',
    'cart.mailOpened':
      'Ihr E-Mail-Programm sollte jetzt geöffnet sein. Falls nichts passiert ist, nutzen Sie „Liste als Text kopieren“ und fügen Sie den Text in eine neue Nachricht an {email} ein.',
    'cart.longList':
      'Die Liste ist lang, daher enthält die E-Mail nur eine Zusammenfassung. Laden Sie die Excel-Datei oben herunter und hängen Sie sie an die Nachricht an.',

    'col.no': 'Nr.',
    'col.brand': 'Marke',
    'col.name': 'Modell',
    'col.code': 'Modellcode',
    'col.category': 'Kategorie',
    'col.line': 'Linie',
    'col.colour': 'Farbe',
    'col.size': 'Größe',
    'col.qty': 'Menge',
    'col.moq': 'Mindestmenge',
    'col.unitPrice': 'PSF-Stückpreis (TRY, inkl. MwSt.)',
    'col.discount': 'Rabatt',
    'col.netPrice': 'Stückpreis nach Rabatt (TRY, inkl. MwSt.)',
    'col.lineTotal': 'Summe (TRY, inkl. MwSt.)',
    'col.image': 'Bild',
    'export.title': 'Anfrageliste — Interteks Global',
    'export.date': 'Datum',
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

export function getLocale() {
  return LOCALES[current];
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
