import './styles.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initI18n, onLangChange } from './i18n.js';
import { initCart, closeCart } from './cart.js';
import { initCatalog } from './catalog.js';
import { registerScrollLock } from './scroll-lock.js';
import { initHeroVideo, initGallery } from './hero-video.js';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
  smoothTouch: false,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

lenis.on('scroll', ScrollTrigger.update);

registerScrollLock((locked) => (locked ? lenis.stop() : lenis.start()));

function lenisLoop(time) {
  lenis.raf(time);
  requestAnimationFrame(lenisLoop);
}
requestAnimationFrame(lenisLoop);

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const href = link.getAttribute('href');
  if (href.length < 2) return;
  const target = document.querySelector(href);
  if (!target) return;

  event.preventDefault();
  closeCart();
  closeNav();
  lenis.scrollTo(target, { offset: 0 });
});

const navToggle = document.querySelector('[data-nav-toggle]');

function closeNav() {
  if (!navToggle) return;
  document.body.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle?.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

function splitHeadline(el) {
  const fragment = document.createDocumentFragment();

  const wrap = (inner) => {
    const word = document.createElement('span');
    word.className = 'word';
    word.appendChild(inner);
    return word;
  };

  Array.from(el.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(' '));
          return;
        }
        const inner = document.createElement('span');
        inner.className = 'word__inner';
        inner.textContent = part;
        fragment.appendChild(wrap(inner));
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const inner = node.cloneNode(true);
      inner.classList.add('word__inner');
      fragment.appendChild(wrap(inner));
    }
  });

  el.replaceChildren(fragment);
}

let headlineCtx;

function buildHeadlines() {
  headlineCtx?.revert();
  document.querySelectorAll('.headline--split').forEach(splitHeadline);

  headlineCtx = gsap.context(() => {
    gsap.utils.toArray('.headline--split').forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll('.word__inner'),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.045,
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });
  });
}

const ctx = gsap.context(() => {
  gsap.utils.toArray('.reveal-text').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true,
        },
      }
    );
  });

  gsap.utils.toArray('.reveal-img').forEach((figure) => {
    const img = figure.querySelector('img');
    gsap.fromTo(
      figure,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.5,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: figure, start: 'top 85%', once: true },
      }
    );
    gsap.fromTo(
      img,
      { scale: 1.25 },
      {
        scale: 1,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: figure, start: 'top 85%', once: true },
      }
    );
  });

  gsap.utils.toArray('.parallax-img').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.media'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      }
    );
  });

  gsap.utils.toArray('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => {
        el.textContent = Math.round(counter.value);
      },
    });
  });

  gsap.utils.toArray('.section--linen').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 48px',
      end: 'bottom 48px',
      onToggle: ({ isActive }) => document.body.classList.toggle('nav-on-light', isActive),
    });
  });
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    ctx.revert();
    headlineCtx?.revert();
  });
}

window.addEventListener('load', () => ScrollTrigger.refresh());

initI18n();
buildHeadlines();
initCart();
initCatalog();
initHeroVideo();
initGallery();

onLangChange(() => {
  buildHeadlines();
  ScrollTrigger.refresh();
});

let refreshTimer;
document.addEventListener('catalog:layout', () => {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 160);
});
