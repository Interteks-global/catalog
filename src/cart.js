import { t, getLang, getLocale, onLangChange } from './i18n.js';
import { lockScroll, unlockScroll } from './scroll-lock.js';
import { buildXlsx } from './xlsx.js';
import { loadPrices, priceRange, formatRange, discountTerms } from './prices.js';
import { priceOrder } from './order.js';
import { categoryDe, colourDe, genderDe, sizeDe } from './de.js';

const RECIPIENT = 'bilgiislem@internettekstil.com.tr';

const STORAGE_KEY = 'itg-request-list';
const MAILTO_BODY_BUDGET = 1400;

let items = [];

let dom = null;

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(parsed)) {
      items = parsed.filter((it) => it && it.id && Number.isFinite(it.qty));
    }
  } catch {
    items = [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
  }
}

function emit() {
  save();
  render();
}

const itemKey = (id, colour, size) => `${id}|${colour || ''}|${size || ''}`;

export function addItem(entry, qty = 1) {
  const colourEn = entry.colour?.[0] || '';
  const key = itemKey(entry.id, colourEn, entry.size);
  const existing = items.find((it) => it.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    items.push({
      key,
      id: entry.id,
      name: entry.name,
      brand: entry.brand,
      cat: entry.cat,
      gender: entry.gender,
      moq: entry.moq || 0,
      colour: entry.colour || ['', ''],
      size: entry.size || '',
      image: entry.image || '',
      qty,
    });
  }
  emit();
}

function setQty(key, qty) {
  const item = items.find((it) => it.key === key);
  if (!item) return;
  const next = Math.max(1, Math.min(999999, Math.round(qty) || 1));
  item.qty = next;
  emit();
}

function removeItem(key) {
  items = items.filter((it) => it.key !== key);
  emit();
}

function clearCart() {
  items = [];
  emit();
}

const localised = (pair, toGerman) => {
  if (!Array.isArray(pair)) return pair || '';
  if (getLang() === 'de') return toGerman(pair[0] || pair[1] || '');
  return pair[getLang() === 'tr' ? 1 : 0] || pair[0];
};

const sizeLabel = (size) => (getLang() === 'de' && size ? sizeDe(size) : size);

const itemPrice = (it) => priceRange(it.id, it.colour?.[0], it.size);

const currentOrder = () => priceOrder(items, itemPrice);

// Exact prices export as numbers so the sheet can sum them; ranges go out as text.
const priceCell = (range) => (range[0] === range[1] ? range[0] : formatRange(range));

const negative = (range) => `−${formatRange(range)}`;

function totalText(order) {
  const note = order.unpriced ? ` (+ ${t('cart.unpriced', { n: order.unpriced })})` : '';
  return formatRange(order.total) + note;
}

/** [label, value] pairs shared by the drawer, the e-mail and the exported sheets. */
function summaryRows(order) {
  const rows = [];
  if (order.hasPrices) {
    if (order.discounted) {
      rows.push(
        [t('cart.subtotal'), formatRange(order.subtotal)],
        [t('cart.discount', discountTerms()), negative(order.discount)]
      );
    }
    rows.push([`${t('cart.totalPrice')} (${t('cart.vat')})`, totalText(order)]);
  }
  rows.push([t('cart.delivery'), t('cart.deliveryValue')]);
  return rows;
}

function tableHeaders() {
  return [
    t('col.no'),
    t('col.brand'),
    t('col.name'),
    t('col.code'),
    t('col.category'),
    t('col.line'),
    t('col.colour'),
    t('col.size'),
    t('col.qty'),
    t('col.moq'),
    t('col.unitPrice'),
    t('col.discount'),
    t('col.netPrice'),
    t('col.lineTotal'),
    t('col.image'),
  ];
}

function tableRows() {
  const order = currentOrder();
  const rate = order.discounted ? discountTerms().rate : '';

  const rows = items.map((it, index) => {
    const line = order.lines[index];
    return [
      index + 1,
      it.brand,
      it.name,
      it.id,
      localised(it.cat, categoryDe),
      localised(it.gender, genderDe),
      localised(it.colour, colourDe) || '—',
      sizeLabel(it.size) || '—',
      it.qty,
      it.moq || '',
      line ? priceCell(line.list) : t('cat.priceOnRequest'),
      line ? rate : '',
      line ? priceCell(line.net) : '',
      line ? priceCell(line.total) : '',
      it.image || '',
    ];
  });

  // Totals sit under the table: label in the model column, figure under the line totals.
  const footer = (label, value, qty = '') => {
    const row = Array(15).fill('');
    row[2] = label;
    row[8] = qty;
    row[13] = value;
    return row;
  };
  const exact = order.total[0] === order.total[1] && !order.unpriced;
  const summary = summaryRows(order).map(([label, value]) => footer(label, value));
  if (order.hasPrices && exact) summary[summary.length - 2][13] = order.total[0];
  return [...rows, footer('', ''), footer(t('cart.totalUnits'), '', order.units), ...summary];
}

function stamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportXlsx() {
  if (!items.length) return false;
  const blob = buildXlsx({
    sheetName: t('cart.title'),
    headers: tableHeaders(),
    rows: tableRows(),
    widths: [5, 14, 26, 16, 24, 10, 18, 12, 9, 11, 28, 10, 28, 28, 46],
  });
  download(blob, `interteks-global-request-${stamp()}.xlsx`);
  return true;
}

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

function exportCsv() {
  if (!items.length) return false;
  const lines = [tableHeaders(), ...tableRows()].map((row) => row.map(csvCell).join(','));
  const blob = new Blob(['﻿' + lines.join('\r\n') + '\r\n'], {
    type: 'text/csv;charset=utf-8',
  });
  download(blob, `interteks-global-request-${stamp()}.csv`);
  return true;
}

function contactBlock(contact) {
  return [
    `${t('cart.name')}: ${contact.name}`,
    contact.company && `${t('cart.company')}: ${contact.company}`,
    `${t('cart.email')}: ${contact.email}`,
    contact.phone && `${t('cart.phone')}: ${contact.phone}`,
    contact.country && `${t('cart.country')}: ${contact.country}`,
  ].filter(Boolean);
}

function itemLine(it, index, line) {
  const parts = [
    it.brand,
    it.name,
    it.id,
    localised(it.cat, categoryDe),
    localised(it.colour, colourDe),
    sizeLabel(it.size),
  ].filter(Boolean);
  const amount = line
    ? `${it.qty} × ${formatRange(line.net)} = ${formatRange(line.total)}`
    : `${t('col.qty')}: ${it.qty} — ${t('cat.priceOnRequest')}`;
  return `${index + 1}. ${parts.join(' · ')} — ${amount}`;
}

function buildMailBody(contact, { budget = Infinity } = {}) {
  const order = currentOrder();
  const head = [
    t('export.title'),
    `${t('export.date')}: ${stamp()}`,
    '',
    ...contactBlock(contact),
    '',
    `${t('cart.items')}: ${items.length}   ${t('cart.totalUnits')}: ${order.units}`,
    ...summaryRows(order).map(([label, value]) => `${label}: ${value}`),
    '',
    '------------------------------------------------------------',
  ];

  const lines = [];
  let used = 0;
  let truncated = false;

  items.forEach((it, index) => {
    const line = itemLine(it, index, order.lines[index]);
    if (used + line.length > budget) {
      truncated = true;
      return;
    }
    used += line.length + 1;
    lines.push(line);
  });

  const tail = ['------------------------------------------------------------'];
  if (truncated) {
    tail.push('', `… +${items.length - lines.length}`, t('cart.longList'));
  }
  if (contact.note) tail.push('', `${t('cart.note')}: ${contact.note}`);

  return { text: [...head, ...lines, ...tail].join('\n'), truncated };
}

function buildMailtoUrl(contact) {
  const subject = `${t('export.title')} — ${contact.company || contact.name} (${items.length} ${t('cart.items')})`;
  const { text, truncated } = buildMailBody(contact, { budget: MAILTO_BODY_BUDGET });
  const url = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { url, truncated };
}

function itemNode(it, line) {
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.key = it.key;

  const meta = [localised(it.cat, categoryDe), localised(it.colour, colourDe), sizeLabel(it.size)]
    .filter(Boolean)
    .join(' · ');

  li.innerHTML = `
    <div class="cart-item__thumb">
      ${it.image ? `<img src="${it.image}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : ''}
    </div>
    <div class="cart-item__body">
      <p class="cart-item__brand"></p>
      <h4 class="cart-item__name"></h4>
      <p class="cart-item__meta"></p>
      <p class="cart-item__code"></p>
      <p class="cart-item__price"></p>
    </div>
    <div class="cart-item__side">
      <div class="qty" role="group">
        <button type="button" class="qty__btn" data-step="-1" aria-label="−">−</button>
        <input class="qty__input" type="number" min="1" step="1" inputmode="numeric" />
        <button type="button" class="qty__btn" data-step="1" aria-label="+">+</button>
      </div>
      <button type="button" class="cart-item__remove" data-remove></button>
    </div>`;

  const brandEl = li.querySelector('.cart-item__brand');
  brandEl.lang = 'en';
  brandEl.textContent = it.brand;
  li.querySelector('.cart-item__name').textContent = it.name;
  li.querySelector('.cart-item__meta').textContent = meta;
  li.querySelector('.cart-item__code').textContent = `${t('cat.code')}: ${it.id}`;
  paintLinePrice(li.querySelector('.cart-item__price'), it, line);
  li.querySelector('.qty__input').value = it.qty;
  li.querySelector('.qty__input').setAttribute('aria-label', `${t('cart.qty')} — ${it.name}`);
  li.querySelector('[data-remove]').textContent = t('cart.remove');

  return li;
}

function paintLinePrice(el, it, line) {
  if (!line) {
    el.textContent = t('cat.priceOnRequest');
    return;
  }
  const unit = document.createElement('span');
  unit.className = 'cart-item__unit';
  if (line.net[0] !== line.list[0]) {
    const was = document.createElement('s');
    was.textContent = formatRange(line.list);
    unit.append(was, ' ');
  }
  unit.append(`${formatRange(line.net)} × ${it.qty}`);

  const total = document.createElement('strong');
  total.textContent = formatRange(line.total);
  el.replaceChildren(unit, total);
}

function renderTotals(order) {
  dom.total.hidden = items.length === 0;
  dom.total.replaceChildren(
    ...summaryRows(order).map(([label, value]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    })
  );

  dom.discount.hidden = items.length === 0;
  dom.discount.classList.toggle('is-applied', order.discounted);
  dom.discount.textContent = order.discounted
    ? t('cart.discountApplied', discountTerms())
    : t('cart.discountHint', {
        ...discountTerms(),
        n: order.missingUnits.toLocaleString(getLocale()),
      });

  dom.headerTotal.hidden = !order.hasPrices;
  dom.headerTotal.textContent = order.hasPrices ? formatRange(order.total) : '';
}

function render() {
  if (!dom) return;
  const order = currentOrder();

  const count = items.length;
  const { units } = order;

  dom.badge.textContent = count ? String(count) : '';
  dom.badge.hidden = count === 0;
  dom.trigger.setAttribute('aria-label', `${t('nav.cartOpen')} — ${count}`);

  dom.summary.textContent = count
    ? `${count} ${count === 1 ? t('cart.item') : t('cart.items')} · ${t('cart.totalUnits')}: ${units}`
    : '';
  renderTotals(order);

  dom.empty.hidden = count > 0;
  dom.body.hidden = count === 0;

  dom.list.replaceChildren(...items.map((it, index) => itemNode(it, order.lines[index])));
}

function readContact() {
  return {
    name: dom.form.elements.name.value.trim(),
    company: dom.form.elements.company.value.trim(),
    email: dom.form.elements.email.value.trim(),
    phone: dom.form.elements.phone.value.trim(),
    country: dom.form.elements.country.value.trim(),
    note: dom.form.elements.note.value.trim(),
  };
}

function setStatus(message, tone = 'info') {
  dom.status.textContent = message || '';
  dom.status.dataset.tone = tone;
  dom.status.hidden = !message;
}

export function openCart() {
  if (!dom || dom.drawer.classList.contains('is-open')) return;
  dom.lastFocus = document.activeElement;
  dom.drawer.classList.add('is-open');
  dom.drawer.setAttribute('aria-hidden', 'false');
  dom.trigger.setAttribute('aria-expanded', 'true');
  lockScroll();
  dom.close.focus();
}

export function closeCart() {
  if (!dom || !dom.drawer.classList.contains('is-open')) return;
  dom.drawer.classList.remove('is-open');
  dom.drawer.setAttribute('aria-hidden', 'true');
  dom.trigger.setAttribute('aria-expanded', 'false');
  unlockScroll();
  dom.lastFocus?.focus?.();
}

export function initCart() {
  const drawer = document.querySelector('[data-cart-drawer]');
  const trigger = document.querySelector('[data-cart-trigger]');
  if (!drawer || !trigger) return;

  dom = {
    drawer,
    trigger,
    badge: trigger.querySelector('[data-cart-badge]'),
    close: drawer.querySelector('[data-cart-close]'),
    list: drawer.querySelector('[data-cart-list]'),
    empty: drawer.querySelector('[data-cart-empty]'),
    body: drawer.querySelector('[data-cart-body]'),
    summary: drawer.querySelector('[data-cart-summary]'),
    total: drawer.querySelector('[data-cart-total]'),
    discount: drawer.querySelector('[data-cart-discount]'),
    headerTotal: trigger.querySelector('[data-cart-header-total]'),
    status: drawer.querySelector('[data-cart-status]'),
    form: drawer.querySelector('[data-cart-form]'),
    lastFocus: null,
  };

  load();

  trigger.addEventListener('click', () =>
    drawer.classList.contains('is-open') ? closeCart() : openCart()
  );
  dom.close.addEventListener('click', closeCart);
  drawer.querySelector('[data-cart-backdrop]').addEventListener('click', closeCart);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) closeCart();
  });

  dom.list.addEventListener('click', (event) => {
    const row = event.target.closest('.cart-item');
    if (!row) return;
    if (event.target.closest('[data-remove]')) {
      removeItem(row.dataset.key);
      return;
    }
    const step = event.target.closest('[data-step]');
    if (step) {
      const input = row.querySelector('.qty__input');
      setQty(row.dataset.key, Number(input.value) + Number(step.dataset.step));
    }
  });

  dom.list.addEventListener('change', (event) => {
    if (!event.target.classList.contains('qty__input')) return;
    const row = event.target.closest('.cart-item');
    setQty(row.dataset.key, Number(event.target.value));
  });

  drawer.querySelector('[data-cart-clear]').addEventListener('click', () => {
    if (items.length && window.confirm(t('cart.clearConfirm'))) clearCart();
  });

  drawer.querySelector('[data-export-xlsx]').addEventListener('click', () => {
    if (!exportXlsx()) setStatus(t('cart.errEmpty'), 'error');
  });
  drawer.querySelector('[data-export-csv]').addEventListener('click', () => {
    if (!exportCsv()) setStatus(t('cart.errEmpty'), 'error');
  });

  const copyBtn = drawer.querySelector('[data-cart-copy]');
  copyBtn.addEventListener('click', async () => {
    if (!items.length) return setStatus(t('cart.errEmpty'), 'error');
    const { text } = buildMailBody(readContact());
    try {
      await navigator.clipboard.writeText(text);
      setStatus(t('cart.copied'), 'ok');
    } catch {
      window.prompt(t('cart.copy'), text);
    }
  });

  dom.form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!items.length) return setStatus(t('cart.errEmpty'), 'error');

    const contact = readContact();
    if (!contact.name) {
      setStatus(t('cart.errName'), 'error');
      return dom.form.elements.name.focus();
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      setStatus(t('cart.errEmail'), 'error');
      return dom.form.elements.email.focus();
    }

    const { url, truncated } = buildMailtoUrl(contact);
    window.location.href = url;
    setStatus(
      truncated
        ? `${t('cart.mailOpened', { email: RECIPIENT })} ${t('cart.longList')}`
        : t('cart.mailOpened', { email: RECIPIENT }),
      'ok'
    );
  });

  onLangChange(() => {
    render();
    setStatus('');
  });

  render();
  // A list saved on an earlier visit needs prices before the catalogue is reached.
  if (items.length) loadPrices().then(render);
}
