const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initHeroVideo() {
  const video = document.querySelector('[data-hero-video]');
  const toggle = document.querySelector('[data-video-toggle]');
  if (!video || !toggle) return;

  let wanted = !REDUCED.matches;

  const sync = () => {
    const playing = !video.paused && !video.ended;
    toggle.setAttribute('aria-pressed', String(!playing));
    toggle.dataset.state = playing ? 'playing' : 'paused';
  };

  const play = () => {
    video.play().then(sync).catch(sync);
  };

  const pause = () => {
    video.pause();
    sync();
  };

  toggle.addEventListener('click', () => {
    wanted = video.paused;
    if (wanted) play();
    else pause();
  });

  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);

  REDUCED.addEventListener('change', (event) => {
    if (event.matches) pause();
    else if (wanted) play();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (wanted) play();
  });

  const stopWhenOffscreen = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (wanted) play();
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.05 }
  );

  const start = () => {
    video.preload = 'auto';
    video.load();
    stopWhenOffscreen.observe(video);
    if (wanted) play();
    else sync();
  };

  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 2000 });
  else setTimeout(start, 400);
}

const DRIFT_PX_PER_SECOND = 26;
const RESUME_AFTER_MS = 2600;

export function initGallery() {
  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  const track = gallery.querySelector('[data-gallery-track]');
  const prev = gallery.querySelector('[data-gallery-prev]');
  const next = gallery.querySelector('[data-gallery-next]');

  const originals = [...track.children];
  if (!originals.length) return;

  // A second copy of the strip means the drift can jump back by exactly
  // one strip width at the seam, which lands on an identical frame and
  // so is invisible.
  originals.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
    track.appendChild(clone);
  });

  // The distance from the first original to its clone, which is the exact
  // loop length. scrollWidth would be wrong here: it also counts the
  // track's horizontal padding.
  const stripWidth = () => {
    const first = track.children[0];
    const firstClone = track.children[originals.length];
    if (!first || !firstClone) return 0;
    return firstClone.getBoundingClientRect().left - first.getBoundingClientRect().left;
  };

  const step = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return originals[0].getBoundingClientRect().width + gap;
  };

  let paused = false;
  let resumeTimer;

  const holdFor = (ms) => {
    paused = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      paused = false;
    }, ms);
  };

  gallery.addEventListener('pointerenter', () => {
    paused = true;
    clearTimeout(resumeTimer);
  });
  gallery.addEventListener('pointerleave', () => {
    paused = false;
  });
  gallery.addEventListener('focusin', () => {
    paused = true;
    clearTimeout(resumeTimer);
  });
  gallery.addEventListener('focusout', () => {
    paused = false;
  });

  // A wheel or a drag is the visitor taking over; give them a moment
  // before the drift starts pulling again.
  track.addEventListener('wheel', () => holdFor(RESUME_AFTER_MS), { passive: true });
  track.addEventListener('pointerdown', () => holdFor(RESUME_AFTER_MS));
  track.addEventListener('touchstart', () => holdFor(RESUME_AFTER_MS), { passive: true });

  const nudge = (direction) => {
    holdFor(RESUME_AFTER_MS);
    track.scrollBy({ left: direction * step(), behavior: 'smooth' });
  };
  prev.addEventListener('click', () => nudge(-1));
  next.addEventListener('click', () => nudge(1));

  if (REDUCED.matches) return;

  // scrollLeft is rounded to whole pixels on write, so a per-frame
  // increment of well under 1px would round away to nothing every time.
  // Carry the position in a float and assign it outright instead.
  let position = track.scrollLeft;
  let last = null;

  track.addEventListener(
    'scroll',
    () => {
      if (paused) position = track.scrollLeft;
    },
    { passive: true }
  );

  const drift = (now) => {
    requestAnimationFrame(drift);

    if (last === null) last = now;
    const elapsed = Math.min(now - last, 100);
    last = now;

    if (paused || document.hidden) return;

    const width = stripWidth();
    if (width <= 0) return;

    position += (DRIFT_PX_PER_SECOND * elapsed) / 1000;
    if (position >= width) position -= width;
    track.scrollLeft = position;
  };
  requestAnimationFrame(drift);
}
