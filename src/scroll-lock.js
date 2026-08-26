/* ==================================================================
   scroll-lock — one place to freeze the page behind an overlay.

   The smooth-scroll instance lives in script.js; overlays live in
   catalog.js and cart.js. Rather than passing Lenis around, script.js
   registers a handler here and the overlays just count locks.
================================================================== */

const handlers = new Set();
let depth = 0;

/** script.js calls this once with a fn(locked) that stops/starts Lenis. */
export function registerScrollLock(handler) {
  handlers.add(handler);
  if (depth > 0) handler(true);
  return () => handlers.delete(handler);
}

export function lockScroll() {
  depth += 1;
  if (depth === 1) {
    document.body.classList.add('is-scroll-locked');
    handlers.forEach((fn) => fn(true));
  }
}

export function unlockScroll() {
  if (depth === 0) return;
  depth -= 1;
  if (depth === 0) {
    document.body.classList.remove('is-scroll-locked');
    handlers.forEach((fn) => fn(false));
  }
}
