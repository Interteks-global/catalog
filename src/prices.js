import { getLocale } from './i18n.js';
import { DISCOUNT_FROM, DISCOUNT_RATE } from './order.js';

const DATA_URL = 'data/prices.json';

let data = null;
let pending = null;

// A failed load leaves every model "on request" rather than breaking the catalogue.
export function loadPrices() {
  pending ??= fetch(new URL(DATA_URL, document.baseURI))
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((json) => {
      data = json;
    })
    .catch((error) => {
      console.error('[prices]', error);
      pending = null;
    });
  return pending;
}

/**
 * Sale price as [min, max], narrowed by colour and size when they are chosen.
 * null means the panel holds no price for the model.
 */
export function priceRange(id, colourEn = '', size = '') {
  const entry = data?.models[id];
  if (entry === undefined) return null;
  if (typeof entry === 'number') return [entry, entry];

  const found = [];
  for (const [colour, value] of Object.entries(entry.v)) {
    if (colourEn && colour !== colourEn) continue;
    if (typeof value === 'number') found.push(value);
    else if (!size) found.push(...Object.values(value));
    else if (value[size] !== undefined) found.push(value[size]);
  }
  return (colourEn || size) && found.length ? [Math.min(...found), Math.max(...found)] : entry.r;
}

export function formatPrice(value) {
  return new Intl.NumberFormat(getLocale(), {
    style: 'currency',
    currency: 'TRY',
    currencyDisplay: 'narrowSymbol',
  }).format(value);
}

export function formatRange([min, max]) {
  return min === max ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`;
}

/** The order terms, formatted for the current language. */
export function discountTerms() {
  return {
    min: DISCOUNT_FROM.toLocaleString(getLocale()),
    rate: new Intl.NumberFormat(getLocale(), { style: 'percent' }).format(DISCOUNT_RATE),
  };
}

export function pricesUpdated() {
  if (!data?.updated) return '';
  return new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(data.updated)
  );
}
