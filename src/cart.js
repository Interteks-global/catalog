/* ==================================================================
   cart — the request list.

   A buyer collects models, sets quantities, then either downloads the
   list (.xlsx / .csv) or hands it to their own mail client.

   Nothing price- or stock-related exists here: the catalogue data
   carries neither, so neither can leak into an export or an e-mail.
================================================================== */

import { t, getLang, onLangChange } from './i18n.js';
import { lockScroll, unlockScroll } from './scroll-lock.js';
import { buildXlsx } from './xlsx.js';

const RECIPIENT = 'bilgiislem@internettekstil.com.tr';

const STORAGE_KEY = 'itg-request-list';
/* Mail clients and Windows both choke on very long mailto: URLs, so the
   body carries at most this many characters of item lines; anything
   past it becomes a "download the file and attach it" note. */
const MAILTO_BODY_BUDGET = 1400;

/** @type {Array<{key,id,name,brand,cat,gender,moq,weight,colour,size,qty,image}>} */
let items = [];

let dom = null;

/* ------------------------------------------------------------------
   Persistence
------------------------------------------------------------------ */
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
    /* quota or private mode — the list still works for this session */
  }
}

function emit() {
  save();
  render();
}

/* ------------------------------------------------------------------
   Items
------------------------------------------------------------------ */
const totalUnits = () => items.reduce((sum, it) => sum + it.qty, 0);

const itemKey = (id, colour, size) => `${id}|${colour || ''}|${size || ''}`;

/**
 * @param {object} entry  id, name, brand, cat: [en, tr], gender: [en, tr],
 *                        moq, weight, colour: [en, tr], size, image
 * @param {number} qty
 */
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
      weight: entry.weight || 0,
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

/* ------------------------------------------------------------------
   Export — table shared by .xlsx and .csv
------------------------------------------------------------------ */
const localised = (pair) => (Array.isArray(pair) ? pair[getLang() === 'tr' ? 1 : 0] || pair[0] : pair || '');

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
    t('col.weight'),
    t('col.image'),
  ];
}

function tableRows() {
  return items.map((it, index) => [
    index + 1,
    it.brand,
    it.name,
    it.id,
    localised(it.cat),
    localised(it.gender),
    localised(it.colour) || '—',
    it.size || '—',
    it.qty,
    it.moq || '',
    it.weight || '',
    it.image || '',
  ]);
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
    widths: [5, 14, 26, 16, 24, 10, 18, 12, 9, 11, 15, 46],
  });
  download(blob, `interteks-global-request-${stamp()}.xlsx`);
  return true;
}

const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

function exportCsv() {
  if (!items.length) return false;
  const lines = [tableHeaders(), ...tableRows()].map((row) => row.map(csvCell).join(','));
  /* BOM so Excel reads the Turkish characters as UTF-8 */
  const blob = new Blob(['﻿' + lines.join('\r\n') + '\r\n'], {
    type: 'text/csv;charset=utf-8',
  });
  download(blob, `interteks-global-request-${stamp()}.csv`);
  return true;
}

/* ------------------------------------------------------------------
   E-mail — handed to the visitor's own mail client
------------------------------------------------------------------ */
function contactBlock(contact) {
  return [
    `${t('cart.name')}: ${contact.name}`,
    contact.company && `${t('cart.company')}: ${contact.company}`,
    `${t('cart.email')}: ${contact.email}`,
    contact.phone && `${t('cart.phone')}: ${contact.phone}`,
    contact.country && `${t('cart.country')}: ${contact.country}`,
  ].filter(Boolean);
}

function itemLine(it, index) {
  const parts = [
    it.brand,
    it.name,
    it.id,
    localised(it.cat),
    localised(it.colour),
    it.size,
  ].filter(Boolean);
  return `${index + 1}. ${parts.join(' · ')} — ${t('col.qty')}: ${it.qty}`;
}

/** The full, untruncated plain-text list — used by "copy as text". */
function buildMailBody(contact, { budget = Infinity } = {}) {
  const head = [
    t('export.title'),
    `${t('export.date')}: ${stamp()}`,
    '',
    ...contactBlock(contact),
    '',
    `${t('cart.items')}: ${items.length}   ${t('cart.totalUnits')}: ${totalUnits()}`,
    '',
    '------------------------------------------------------------',
  ];

  const lines = [];
  let used = 0;
  let truncated = false;

  items.forEach((it, index) => {
    const line = itemLine(it, index);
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

/* ------------------------------------------------------------------
   Drawer UI
------------------------------------------------------------------ */
function itemNode(it) {
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.key = it.key;

  const meta = [localised(it.cat), localised(it.colour), it.size].filter(Boolean).join(' · ');

  li.innerHTML = `
    <div class="cart-item__thumb">
      ${it.image ? `<img src="${it.image}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : ''}
    </div>
    <div class="cart-item__body">
      <p class="cart-item__brand"></p>
      <h4 class="cart-item__name"></h4>
      <p class="cart-item__meta"></p>
      <p class="cart-item__code"></p>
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
  li.querySelector('.qty__input').value = it.qty;
  li.querySelector('.qty__input').setAttribute('aria-label', `${t('cart.qty')} — ${it.name}`);
  li.querySelector('[data-remove]').textContent = t('cart.remove');

  return li;
}

function render() {
  if (!dom) return;

  const count = items.length;
  const units = totalUnits();

  dom.badge.textContent = count ? String(count) : '';
  dom.badge.hidden = count === 0;
  dom.trigger.setAttribute('aria-label', `${t('nav.cartOpen')} — ${count}`);

  dom.summary.textContent = count
    ? `${count} ${count === 1 ? t('cart.item') : t('cart.items')} · ${t('cart.totalUnits')}: ${units}`
    : '';

  dom.empty.hidden = count > 0;
  dom.body.hidden = count === 0;

  dom.list.replaceChildren(...items.map(itemNode));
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

  /* quantity, removal — delegated so re-renders need no rebinding */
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
      /* clipboard blocked (insecure origin, permission) — show the text
         so the visitor can select and copy it by hand */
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
}
