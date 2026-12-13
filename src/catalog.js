import { t, getLang, getLocale, onLangChange } from './i18n.js';
import { addItem, openCart } from './cart.js';
import { lockScroll, unlockScroll } from './scroll-lock.js';
import { swatchStops, swatchStyle } from './colours.js';
import { loadPrices, priceRange, formatRange, pricesUpdated, discountTerms } from './prices.js';
import { categoryDe, colourDe, descriptionDe, sizeDe } from './de.js';

const DATA_URL = 'data/products.json';
const PAGE_SIZE = 24;
const GRID_IMAGE = 'mnresize/500/750/';
const DETAIL_IMAGE = 'mnresize/1000/1500/';

let db = null;
let dom = null;

let all = [];
let visible = [];
let shown = 0;

const filters = {
  brand: -1,
  category: -1,
  gender: -1,
  size: '',
  query: '',
  sort: 'featured',
};

const isTr = () => getLang() === 'tr';
const isDe = () => getLang() === 'de';

const imageUrl = (path, variant) => (path ? db.cdn + variant + path : '');

const categoryLabel = (id) => {
  const [en, tr] = db.categories[id];
  if (isDe()) return categoryDe(en);
  return isTr() ? tr : en;
};

const categoryName = (product) => categoryLabel(product.c);

const sizeLabel = (size) => (isDe() ? sizeDe(size) : size);

const descriptionText = (product) => {
  if (isTr()) return product.tr;
  if (isDe()) return descriptionDe(brandName(product), db.categories[product.c][0]);
  return db.descriptions[product.d];
};

function paintPrice(el, range) {
  el.textContent = range ? formatRange(range) : t('cat.priceOnRequest');
  el.classList.toggle('is-on-request', !range);
}

const genderName = (product) =>
  [t('cat.women'), t('cat.men'), t('cat.unisex')][product.g] || '';

const brandName = (product) => db.brands[product.b];

function setBrandText(el, text) {
  el.lang = 'en';
  el.textContent = text;
}

const collator = () => new Intl.Collator(getLang(), { sensitivity: 'base', numeric: true });

function sizeRank(size) {
  const order = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL', '4XL', '5XL'];
  const index = order.indexOf(String(size).toUpperCase());
  if (index !== -1) return index;
  const numeric = parseInt(size, 10);
  return Number.isFinite(numeric) ? 100 + numeric : 900;
}

function applyFilters() {
  const query = filters.query.trim().toLowerCase();

  visible = all.filter((p) => {
    if (filters.brand !== -1 && p.b !== filters.brand) return false;
    if (filters.category !== -1 && p.c !== filters.category) return false;
    if (filters.gender !== -1 && p.g !== filters.gender) return false;
    if (filters.size && !p.z.includes(filters.size)) return false;
    if (query && !p.haystack.includes(query)) return false;
    return true;
  });

  if (filters.sort !== 'featured') {
    const compare = collator();
    const direction = filters.sort === 'za' ? -1 : 1;
    visible = [...visible].sort((a, b) => direction * compare.compare(a.n, b.n));
  }

  shown = 0;
  dom.grid.replaceChildren();
  renderMore();
  updateCount();
}

function updateCount() {
  const n = visible.length;
  dom.count.textContent = t(n === 1 ? 'cat.countOne' : 'cat.countMany', {
    n: n.toLocaleString(getLocale()),
  });

  const updated = pricesUpdated();
  dom.priceNote.hidden = !updated;
  dom.priceNote.textContent = updated ? t('cat.priceNote', { date: updated, ...discountTerms() }) : '';
  dom.empty.hidden = n > 0;
}

const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      cardObserver.unobserve(entry.target);
    });
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
);

const CARD_SWATCH_LIMIT = 4;

const colourLabel = (colour) => {
  if (isDe()) return colourDe(colour[0] || colour[1]);
  return (isTr() ? colour[1] : colour[0]) || colour[0] || colour[1];
};

function swatchNode(colour) {
  const li = document.createElement('li');
  li.className = 'swatch';

  const stops = swatchStops(colour[0], colour[1]);
  if (stops) {
    const dot = document.createElement('span');
    dot.className = 'swatch__dot';
    dot.setAttribute('style', swatchStyle(stops));
    li.appendChild(dot);
  } else {
    li.classList.add('swatch--nameonly');
  }

  const name = document.createElement('span');
  name.className = 'swatch__name';
  name.textContent = colourLabel(colour);
  li.appendChild(name);
  return li;
}

function fillSwatches(list, colours, limit) {
  const shown = limit ? colours.slice(0, limit) : colours;
  list.replaceChildren(...shown.map(swatchNode));

  const hidden = colours.length - shown.length;
  if (hidden > 0) {
    const more = document.createElement('li');
    more.className = 'swatch swatch--more';
    more.textContent = `+${hidden}`;
    list.appendChild(more);
  }

  list.hidden = colours.length === 0;
  list.setAttribute(
    'aria-label',
    `${t('cat.colours')}: ${colours.map(colourLabel).join(', ')}`
  );
  list.title = colours.map(colourLabel).join(' · ');
}

function card(product, index) {
  const li = document.createElement('li');
  li.className = 'product';
  li.dataset.index = String(index);
  li.style.setProperty('--stagger', `${(index % PAGE_SIZE) % 6}`);

  const primary = imageUrl(product.p[0], GRID_IMAGE);
  const secondary = product.p[1] ? imageUrl(product.p[1], GRID_IMAGE) : '';

  li.innerHTML = `
    <button class="product__open" type="button">
      <span class="product__media">
        <img class="product__img" src="${primary}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
        ${secondary ? `<img class="product__img product__img--alt" src="${secondary}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : ''}
      </span>
      <span class="product__brand"></span>
    </button>
    <div class="product__meta">
      <h3 class="product__name"></h3>
      <p class="product__cat"></p>
      <ul class="swatches" role="list"></ul>
      <p class="product__price"></p>
      <div class="product__foot">
        <span class="product__moq"></span>
        <button class="product__add" type="button" data-add></button>
      </div>
    </div>`;

  setBrandText(li.querySelector('.product__brand'), brandName(product));
  li.querySelector('.product__name').textContent = product.n;
  li.querySelector('.product__cat').textContent =
    `${genderName(product)} · ${categoryName(product)}`;
  fillSwatches(li.querySelector('.swatches'), product.k, CARD_SWATCH_LIMIT);
  paintPrice(li.querySelector('.product__price'), priceRange(product.i));
  li.querySelector('.product__moq').textContent = product.m
    ? `${t('cat.moq')} ${t('cat.moqUnit', { n: product.m })}`
    : '';
  li.querySelector('[data-add]').textContent = t('cat.add');
  li.querySelector('.product__open').setAttribute(
    'aria-label',
    `${t('cat.viewDetail')} — ${product.n}`
  );

  cardObserver.observe(li);
  return li;
}

function renderMore() {
  const slice = visible.slice(shown, shown + PAGE_SIZE);
  const fragment = document.createDocumentFragment();
  slice.forEach((product, i) => fragment.appendChild(card(product, shown + i)));
  dom.grid.appendChild(fragment);
  shown += slice.length;

  dom.more.hidden = shown >= visible.length;
  dom.more.textContent = t('cat.loadMore');

  document.dispatchEvent(new CustomEvent('catalog:layout'));
}

function entryFor(product, { colourIndex = -1, size = '' } = {}) {
  const colour = colourIndex >= 0 && product.k[colourIndex] ? product.k[colourIndex] : ['', ''];
  const imageIndex = colour[2] >= 0 ? colour[2] : 0;
  return {
    id: product.i,
    name: product.n,
    brand: brandName(product),
    cat: db.categories[product.c],
    gender: [
      ['Women', 'Men', 'Unisex'][product.g],
      ['Kadın', 'Erkek', 'Unisex'][product.g],
    ],
    moq: product.m,
    colour: [colour[0], colour[1]],
    size,
    image: imageUrl(product.p[imageIndex] || product.p[0], GRID_IMAGE),
  };
}

function flashAdded(button) {
  button.classList.add('is-added');
  button.textContent = t('cat.added');
  setTimeout(() => {
    button.classList.remove('is-added');
    button.textContent = t('cat.add');
  }, 1400);
}

let modalProduct = null;
let modalImage = 0;
let modalLastFocus = null;

function paintModalImage() {
  const path = modalProduct.p[modalImage];
  dom.modalImg.src = imageUrl(path, DETAIL_IMAGE);
  dom.modalThumbs.querySelectorAll('button').forEach((btn, i) => {
    btn.setAttribute('aria-current', String(i === modalImage));
  });
}

function paintModalPrice() {
  const colour = modalProduct.k[Number(dom.modalColour.value)];
  paintPrice(dom.modalPrice, priceRange(modalProduct.i, colour?.[0], dom.modalSize.value));
}

function openModal(product) {
  const wasOpen = dom.modal.classList.contains('is-open');
  modalProduct = product;
  modalImage = 0;
  if (!wasOpen) modalLastFocus = document.activeElement;

  setBrandText(dom.modalBrand, brandName(product));
  dom.modalName.textContent = product.n;
  dom.modalCat.textContent = `${genderName(product)} · ${categoryName(product)}`;
  dom.modalCode.textContent = `${t('cat.code')}: ${product.i}`;
  dom.modalDesc.textContent = descriptionText(product);
  dom.modalMoq.textContent = product.m ? t('cat.moqUnit', { n: product.m }) : '—';

  dom.modalThumbs.replaceChildren(
    ...product.p.map((path, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal__thumb';
      btn.innerHTML = `<img src="${imageUrl(path, GRID_IMAGE)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
      btn.addEventListener('click', () => {
        modalImage = i;
        paintModalImage();
      });
      return btn;
    })
  );

  fillSwatches(dom.modalSwatches, product.k, 0);
  dom.modalSwatches.previousElementSibling.hidden = product.k.length === 0;

  dom.modalColour.replaceChildren(
    new Option(t('modal.anyColour'), '-1'),
    ...product.k.map((colour, i) => new Option(colourLabel(colour), String(i)))
  );
  dom.modalColour.parentElement.hidden = product.k.length === 0;

  dom.modalSize.replaceChildren(
    new Option(t('modal.anySize'), ''),
    ...[...product.z].sort((a, b) => sizeRank(a) - sizeRank(b)).map((s) => new Option(sizeLabel(s), s))
  );
  dom.modalSize.parentElement.hidden = product.z.length === 0;

  dom.modalQty.value = String(Math.max(product.m || 1, 1));

  paintModalPrice();
  paintModalImage();

  dom.modal.classList.add('is-open');
  dom.modal.setAttribute('aria-hidden', 'false');
  if (!wasOpen) {
    lockScroll();
    dom.modalClose.focus();
  }
}

function closeModal() {
  if (!dom.modal.classList.contains('is-open')) return;
  dom.modal.classList.remove('is-open');
  dom.modal.setAttribute('aria-hidden', 'true');
  unlockScroll();
  modalLastFocus?.focus?.();
  modalProduct = null;
}

function stepModalImage(delta) {
  if (!modalProduct) return;
  const count = modalProduct.p.length;
  modalImage = (modalImage + delta + count) % count;
  paintModalImage();
}

function fillBrandTabs() {
  const tabs = [{ label: t('cat.brandAll'), value: -1 }].concat(
    db.brands.map((name, i) => ({ label: name, value: i }))
  );

  dom.brands.replaceChildren(
    ...tabs.map(({ label, value }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brand-tab';
      btn.textContent = label;
      if (value !== -1) btn.lang = 'en';
      btn.dataset.brand = String(value);
      btn.setAttribute('aria-pressed', String(filters.brand === value));
      btn.addEventListener('click', () => {
        filters.brand = value;
        filters.category = -1;
        filters.size = '';
        dom.brands
          .querySelectorAll('.brand-tab')
          .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.brand) === value)));
        fillDependentSelects();
        applyFilters();
      });
      return btn;
    })
  );
}

function fillDependentSelects() {
  const pool = filters.brand === -1 ? all : all.filter((p) => p.b === filters.brand);

  const compare = collator();
  const categoryIds = [...new Set(pool.map((p) => p.c))].sort((a, b) =>
    compare.compare(categoryLabel(a), categoryLabel(b))
  );
  dom.category.replaceChildren(
    new Option(t('cat.categoryAll'), '-1'),
    ...categoryIds.map((id) => new Option(categoryLabel(id), String(id)))
  );
  dom.category.value = String(filters.category);
  if (dom.category.selectedIndex === -1) {
    filters.category = -1;
    dom.category.value = '-1';
  }

  const genderIds = [...new Set(pool.map((p) => p.g))].sort();
  dom.gender.replaceChildren(
    new Option(t('cat.genderAll'), '-1'),
    ...genderIds.map((id) => new Option([t('cat.women'), t('cat.men'), t('cat.unisex')][id], String(id)))
  );
  dom.gender.value = String(filters.gender);
  if (dom.gender.selectedIndex === -1) {
    filters.gender = -1;
    dom.gender.value = '-1';
  }

  const sizes = [...new Set(pool.flatMap((p) => p.z))]
    .filter(Boolean)
    .sort((a, b) => sizeRank(a) - sizeRank(b));
  dom.size.replaceChildren(
    new Option(t('cat.sizeAll'), ''),
    ...sizes.map((s) => new Option(sizeLabel(s), s))
  );
  dom.size.value = filters.size;
  if (dom.size.selectedIndex === -1) {
    filters.size = '';
    dom.size.value = '';
  }

  dom.sort.replaceChildren(
    new Option(t('cat.sortFeatured'), 'featured'),
    new Option(t('cat.sortAZ'), 'az'),
    new Option(t('cat.sortZA'), 'za')
  );
  dom.sort.value = filters.sort;
}

function bindControls() {
  let debounce;
  dom.search.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      filters.query = dom.search.value;
      applyFilters();
    }, 180);
  });

  dom.category.addEventListener('change', () => {
    filters.category = Number(dom.category.value);
    applyFilters();
  });
  dom.gender.addEventListener('change', () => {
    filters.gender = Number(dom.gender.value);
    applyFilters();
  });
  dom.size.addEventListener('change', () => {
    filters.size = dom.size.value;
    applyFilters();
  });
  dom.sort.addEventListener('change', () => {
    filters.sort = dom.sort.value;
    applyFilters();
  });

  dom.reset.addEventListener('click', () => {
    Object.assign(filters, { brand: -1, category: -1, gender: -1, size: '', query: '', sort: 'featured' });
    dom.search.value = '';
    fillBrandTabs();
    fillDependentSelects();
    applyFilters();
  });

  dom.more.addEventListener('click', renderMore);

  dom.grid.addEventListener('click', (event) => {
    const li = event.target.closest('.product');
    if (!li) return;
    const product = visible[Number(li.dataset.index)];
    if (!product) return;

    const add = event.target.closest('[data-add]');
    if (add) {
      addItem(entryFor(product), Math.max(product.m || 1, 1));
      flashAdded(add);
      return;
    }
    openModal(product);
  });

  dom.modalClose.addEventListener('click', closeModal);
  dom.modal.querySelector('[data-modal-backdrop]').addEventListener('click', closeModal);
  dom.modal.querySelector('[data-modal-prev]').addEventListener('click', () => stepModalImage(-1));
  dom.modal.querySelector('[data-modal-next]').addEventListener('click', () => stepModalImage(1));

  document.addEventListener('keydown', (event) => {
    if (!dom.modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') stepModalImage(-1);
    if (event.key === 'ArrowRight') stepModalImage(1);
  });

  dom.modalColour.addEventListener('change', () => {
    if (modalProduct) paintModalPrice();
    const index = Number(dom.modalColour.value);
    const colour = modalProduct?.k[index];
    if (colour && colour[2] >= 0) {
      modalImage = colour[2];
      paintModalImage();
    }
  });

  dom.modalSize.addEventListener('change', () => {
    if (modalProduct) paintModalPrice();
  });

  dom.modalAdd.addEventListener('click', () => {
    if (!modalProduct) return;
    addItem(
      entryFor(modalProduct, {
        colourIndex: Number(dom.modalColour.value),
        size: dom.modalSize.value,
      }),
      Math.max(Number(dom.modalQty.value) || 1, 1)
    );
    flashAdded(dom.modalAdd);
    closeModal();
    openCart();
  });
}

function buildSearchIndex() {
  all = db.products.map((p) => ({
    ...p,
    haystack: [
      p.n,
      p.i,
      p.tr,
      db.brands[p.b],
      db.categories[p.c][0],
      db.categories[p.c][1],
      categoryDe(db.categories[p.c][0]),
      db.genders[p.g],
    ]
      .join(' ')
      .toLowerCase(),
  }));
}

function relabel() {
  fillBrandTabs();
  fillDependentSelects();
  applyFilters();
  if (modalProduct) openModal(modalProduct);
}

async function loadData() {
  dom.status.hidden = false;
  dom.status.textContent = t('cat.loading');

  try {
    const [response] = await Promise.all([
      fetch(new URL(DATA_URL, document.baseURI)),
      loadPrices(),
    ]);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    db = await response.json();
  } catch (error) {
    console.error('[catalog]', error);
    dom.status.textContent = t('cat.error');
    dom.status.dataset.tone = 'error';
    return;
  }

  dom.status.hidden = true;
  dom.panel.hidden = false;

  buildSearchIndex();
  fillBrandTabs();
  fillDependentSelects();
  bindControls();
  applyFilters();

  onLangChange(relabel);
}

export function initCatalog() {
  const section = document.querySelector('#catalogue');
  if (!section) return;

  dom = {
    section,
    panel: section.querySelector('[data-catalog-panel]'),
    status: section.querySelector('[data-catalog-status]'),
    brands: section.querySelector('[data-brand-tabs]'),
    search: section.querySelector('[data-filter-search]'),
    category: section.querySelector('[data-filter-category]'),
    gender: section.querySelector('[data-filter-gender]'),
    size: section.querySelector('[data-filter-size]'),
    sort: section.querySelector('[data-filter-sort]'),
    reset: section.querySelector('[data-filter-reset]'),
    count: section.querySelector('[data-catalog-count]'),
    priceNote: section.querySelector('[data-catalog-price-note]'),
    grid: section.querySelector('[data-catalog-grid]'),
    empty: section.querySelector('[data-catalog-empty]'),
    more: section.querySelector('[data-catalog-more]'),

    modal: document.querySelector('[data-product-modal]'),
    modalClose: document.querySelector('[data-modal-close]'),
    modalImg: document.querySelector('[data-modal-image]'),
    modalThumbs: document.querySelector('[data-modal-thumbs]'),
    modalBrand: document.querySelector('[data-modal-brand]'),
    modalName: document.querySelector('[data-modal-name]'),
    modalCat: document.querySelector('[data-modal-cat]'),
    modalCode: document.querySelector('[data-modal-code]'),
    modalPrice: document.querySelector('[data-modal-price]'),
    modalDesc: document.querySelector('[data-modal-desc]'),
    modalMoq: document.querySelector('[data-modal-moq]'),
    modalColour: document.querySelector('[data-modal-colour]'),
    modalSize: document.querySelector('[data-modal-size]'),
    modalSwatches: document.querySelector('[data-modal-swatches]'),
    modalQty: document.querySelector('[data-modal-qty]'),
    modalAdd: document.querySelector('[data-modal-add]'),
  };

  const trigger = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      trigger.disconnect();
      loadData();
    },
    { rootMargin: '600px 0px' }
  );
  trigger.observe(section);
}
