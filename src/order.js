// Order terms: from this many pieces in the whole list, every price drops by the rate.
export const DISCOUNT_FROM = 1000;
export const DISCOUNT_RATE = 0.2;

const cents = (value) => Math.round(value * 100) / 100;
const scale = (range, factor) => range.map((value) => cents(value * factor));

/**
 * Prices a request list. Every amount is a [min, max] pair, because a line with
 * no colour or size chosen may only have a price range.
 *
 * The net unit price is rounded first and multiplied after, so the lines of an
 * exported sheet always add up to its total.
 */
export function priceOrder(items, priceOf) {
  const units = items.reduce((sum, it) => sum + it.qty, 0);
  const discounted = units >= DISCOUNT_FROM;

  const lines = items.map((it) => {
    const list = priceOf(it);
    if (!list) return null;
    const net = discounted ? scale(list, 1 - DISCOUNT_RATE) : list;
    return { list, net, listTotal: scale(list, it.qty), total: scale(net, it.qty) };
  });

  const priced = lines.filter(Boolean);
  const sum = (key) =>
    priced.reduce(([min, max], line) => [cents(min + line[key][0]), cents(max + line[key][1])], [0, 0]);

  const subtotal = sum('listTotal');
  const total = sum('total');
  return {
    units,
    discounted,
    missingUnits: Math.max(0, DISCOUNT_FROM - units),
    lines,
    hasPrices: priced.length > 0,
    unpriced: lines.length - priced.length,
    subtotal,
    discount: [cents(subtotal[0] - total[0]), cents(subtotal[1] - total[1])],
    total,
  };
}
