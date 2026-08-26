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

export function initGallery() {
  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  const track = gallery.querySelector('[data-gallery-track]');
  const prev = gallery.querySelector('[data-gallery-prev]');
  const next = gallery.querySelector('[data-gallery-next]');

  const step = () => {
    const item = track.querySelector('.gallery__item');
    if (!item) return track.clientWidth * 0.8;
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return item.getBoundingClientRect().width + gap;
  };

  const sync = () => {
    const max = track.scrollWidth - track.clientWidth - 1;
    prev.disabled = track.scrollLeft <= 0;
    next.disabled = track.scrollLeft >= max;
  };

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
}
