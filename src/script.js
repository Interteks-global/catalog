/* ==================================================================
   Interteks Global — entry
   Three.js spiral archive · Lenis smooth scroll · GSAP section motion
   plus the catalogue, request list and language switch.
================================================================== */

import './styles.css';
import * as THREE from 'three';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { vertexShader, fragmentShader } from './shaders.js';
import { initI18n, onLangChange } from './i18n.js';
import { initCart, closeCart } from './cart.js';
import { initCatalog } from './catalog.js';
import { registerScrollLock } from './scroll-lock.js';

const CONFIG = {
  totalImages: 10,
  tilesPerRevolution: 15,
  revolutions: 5,
  startRadius: 5,
  endRadius: 3.5,
  tileHeightRatio: 1.1,
  tileSegments: 24,
  spiralGap: 0.35,
  tileOverlap: 0.005,
  cameraZ: 12,
  cameraSmoothing: 0.075,
  baseRotationSpeed: 0.001,
  scrollRotationMultiplier: 0.0035,
  rotationDecay: 0.9,
  scrollMultiplier: 1.25,
  cameraYMultiplier: 0.2,
  parallaxStrength: 0.1,
  spiralOffsetY: -2.0,
};

/* ------------------------------------------------------------------
   1. DOM + state
------------------------------------------------------------------ */
const hero = document.querySelector('.hero');

const state = {
  isMobile: window.innerWidth < 768,
  width: hero.clientWidth,
  height: hero.clientHeight,
  scrollProgress: 0,
  scrollVelocity: 0,
  spinVelocity: 0,
  targetCameraY: 0,
  currentCameraY: 0,
  mouseX: 0,
  mouseY: 0,
  targetTiltX: 0,
  targetTiltZ: 0,
  currentTiltX: 0,
  currentTiltZ: 0,
};

/* ------------------------------------------------------------------
   2. Lenis — sole scroll source
------------------------------------------------------------------ */
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
  smoothTouch: false,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

lenis.on('scroll', ({ scroll, limit, velocity }) => {
  state.scrollProgress = Math.min(scroll / Math.max(limit, 1), 1);
  state.scrollVelocity = velocity;
  state.spinVelocity +=
    velocity * CONFIG.scrollRotationMultiplier * CONFIG.scrollMultiplier;
});

lenis.on('scroll', ScrollTrigger.update);

// Overlays (product detail, request list) freeze the page behind them.
registerScrollLock((locked) => (locked ? lenis.stop() : lenis.start()));

function lenisLoop(time) {
  lenis.raf(time);
  requestAnimationFrame(lenisLoop);
}
requestAnimationFrame(lenisLoop);

// In-page anchors go through Lenis so the hero/camera stay in sync.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const href = link.getAttribute('href');
  if (href.length < 2) return;
  const target = document.querySelector(href);
  if (!target) return;

  event.preventDefault();
  // An overlay holds a scroll lock; let go of it before moving the page.
  closeCart();
  closeNav();
  lenis.scrollTo(target, { offset: 0 });
});

/* ------------------------------------------------------------------
   2b. Nav — mobile menu
------------------------------------------------------------------ */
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

/* ------------------------------------------------------------------
   3. Headline splitting — wraps each word in a masked span so the
      lines can rise out of a clip on scroll. <em> is kept intact.
------------------------------------------------------------------ */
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

/* Headlines carry translated copy, so switching language rewrites their
   innerHTML and throws the word spans away. Split and animate them in
   their own context that can be reverted and rebuilt. A rebuilt
   ScrollTrigger fires straight away if its start is already scrolled
   past, so headlines above the fold stay visible. */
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

/* ------------------------------------------------------------------
   4. GSAP scroll motion — everything below the hero
------------------------------------------------------------------ */
const ctx = gsap.context(() => {
  // a. Text fade-up (labels, paragraphs, rows, cards, contact)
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

  // b. Headlines — see buildHeadlines() above; they live in their own
  //    context so a language switch can rebuild them.

  // c. Images — unfurl from the bottom like cloth coming off a roll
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

  // d. Image parallax — scrubbed to Lenis scroll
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

  // e. Counters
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

  // f. Nav colour follows the section under it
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

/* ------------------------------------------------------------------
   4b. Catalogue, request list, language

   Order matters: the dictionary has to be on the page before the
   headlines are split, or the word masks would be built around the
   English copy and then thrown away on the first render.
------------------------------------------------------------------ */
initI18n();
buildHeadlines();
initCart();
initCatalog();

onLangChange(() => {
  buildHeadlines();
  ScrollTrigger.refresh();
});

// Loading a page of products makes the document taller; every scrubbed
// parallax and sticky frame below has to remeasure.
let refreshTimer;
document.addEventListener('catalog:layout', () => {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 160);
});

/* ------------------------------------------------------------------
   5. Geometry — curved tile (a slice of a cylinder wall)
------------------------------------------------------------------ */
function createCurvedTileGeometry(radius, arcAngle, tileHeight, segments) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const halfHeight = tileHeight / 2;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = (t - 0.5) * arcAngle; // centred on the tile's own axis
    const x = Math.sin(theta) * radius;
    const z = Math.cos(theta) * radius;

    positions.push(x, halfHeight, z); // top
    uvs.push(t, 1);
    positions.push(x, -halfHeight, z); // bottom
    uvs.push(t, 0);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c);
    indices.push(b, d, c);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/* ------------------------------------------------------------------
   6. Textures
------------------------------------------------------------------ */
function createFallbackTexture() {
  const data = new Uint8Array([226, 221, 212, 255]);
  const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function loadTextures(renderer) {
  const loader = new THREE.TextureLoader();
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  const load = (index) =>
    new Promise((resolve) => {
      loader.load(
        `/images/img${index}.jpg`,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = maxAnisotropy;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = true;
          resolve(texture);
        },
        undefined,
        () => resolve(createFallbackTexture())
      );
    });

  return Promise.all(
    Array.from({ length: CONFIG.totalImages }, (_, i) => load(i + 1))
  );
}

/* ------------------------------------------------------------------
   7. WebGL setup — deferred so the headline paints first (LCP)
------------------------------------------------------------------ */
function initWebGL() {
  const scene = new THREE.Scene();

  // Distant tiles wash out into the hero's paper, read straight off the
  // stylesheet so the two can never drift apart.
  const fogColor = new THREE.Color(
    getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#f7f5f1'
  );
  fogColor.convertSRGBToLinear();

  const camera = new THREE.PerspectiveCamera(45, state.width / state.height, 0.1, 100);
  camera.position.set(0, 0, CONFIG.cameraZ + (state.isMobile ? 3 : 0));

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(state.width, state.height);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.classList.add('hero__canvas');
  renderer.domElement.setAttribute('aria-hidden', 'true');
  hero.appendChild(renderer.domElement);

  const spiral = new THREE.Group();
  spiral.position.y = CONFIG.spiralOffsetY;
  scene.add(spiral);

  function buildSpiral(textures) {
    const totalTiles = CONFIG.tilesPerRevolution * CONFIG.revolutions;
    const angleStep = (Math.PI * 2) / CONFIG.tilesPerRevolution;
    const arcAngle = angleStep + CONFIG.tileOverlap;
    const chord = 2 * CONFIG.startRadius * Math.sin(angleStep / 2);
    const tileHeight = chord * CONFIG.tileHeightRatio;
    const startY = ((totalTiles - 1) * CONFIG.spiralGap) / 2;

    for (let i = 0; i < totalTiles; i++) {
      const t = i / (totalTiles - 1);
      const radius = THREE.MathUtils.lerp(CONFIG.startRadius, CONFIG.endRadius, t);

      const geometry = createCurvedTileGeometry(radius, arcAngle, tileHeight, CONFIG.tileSegments);

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uMap: { value: textures[i % CONFIG.totalImages] },
          uCameraPosition: { value: camera.position },
          uFogColor: { value: fogColor },
        },
        side: THREE.DoubleSide,
        transparent: true,
      });

      const tile = new THREE.Mesh(geometry, material);
      tile.position.y = startY - i * CONFIG.spiralGap;
      tile.rotation.y = i * angleStep;
      spiral.add(tile);
    }
  }

  window.addEventListener('mousemove', (e) => {
    if (state.isMobile) return;
    state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    state.targetTiltX = state.mouseY * CONFIG.parallaxStrength;
    state.targetTiltZ = state.mouseX * CONFIG.parallaxStrength * -0.5;
  });

  function onResize() {
    state.isMobile = window.innerWidth < 768;
    state.width = hero.clientWidth;
    state.height = hero.clientHeight;

    camera.aspect = state.width / state.height;
    camera.updateProjectionMatrix();
    camera.position.z = CONFIG.cameraZ + (state.isMobile ? 3 : 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(state.width, state.height);

    if (state.isMobile) {
      state.targetTiltX = 0;
      state.targetTiltZ = 0;
    }
  }
  window.addEventListener('resize', onResize);

  function tick() {
    spiral.rotation.y += CONFIG.baseRotationSpeed + state.spinVelocity;
    state.spinVelocity *= CONFIG.rotationDecay;

    if (!state.isMobile) {
      state.currentTiltX += (state.targetTiltX - state.currentTiltX) * CONFIG.cameraSmoothing;
      state.currentTiltZ += (state.targetTiltZ - state.currentTiltZ) * CONFIG.cameraSmoothing;
      spiral.rotation.x = state.currentTiltX;
      spiral.rotation.z = state.currentTiltZ;
    }

    state.targetCameraY = -state.scrollProgress * CONFIG.cameraYMultiplier * 10;
    state.currentCameraY += (state.targetCameraY - state.currentCameraY) * CONFIG.cameraSmoothing;
    camera.position.y = state.currentCameraY;
    camera.lookAt(0, state.currentCameraY * 0.4, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }

  loadTextures(renderer).then((textures) => {
    buildSpiral(textures);
    onResize();
    requestAnimationFrame(tick);
    renderer.domElement.classList.add('hero__canvas--ready');
  });
}

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(initWebGL, { timeout: 1500 });
} else {
  requestAnimationFrame(() => requestAnimationFrame(initWebGL));
}
