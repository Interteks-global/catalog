const handlers = new Set();
let depth = 0;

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
