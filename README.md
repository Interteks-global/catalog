# Interteks Global — wholesale textile catalogue

A light-editorial site for Interteks Global — the textile group that started as a family
workshop in Adıyaman in 1998 and now runs a 90,000 m² integrated mill, four fashion labels
(**Grimelange**, **Urban Beat**, **Ethiquet**, **Naellé**), a head office in Istanbul and a
design studio in Barcelona. Its catalogue chapter carries **3,692 models**.

The hero is the group's own factory film. Below it, seven chapters alternate between three
paper tones with scroll-driven image unfurls, masked headline reveals, parallax and counters.
Chapter IV is a retail gallery; Chapter V is the catalogue itself: brand tabs, filters, a
request list, and Excel/CSV/e-mail hand-off.

Copy and corporate figures are taken from interteksglobal's own site rather than invented.

Built with Vite 5, Lenis and GSAP — vanilla JavaScript modules and plain CSS. No frameworks,
no carousel library, no spreadsheet library.

![Hero preview](preview.png)
![Section overview](preview-sections.jpg)

## What it does not show

Two rules run through the whole build:

- **No prices, anywhere.** The source export carries no price field, and none is invented,
  parsed or displayed. `tools/build-catalog.mjs` refuses to write its output if a
  price- or weight-shaped key appears in it.
- **No weights.** Unit weight was dropped from the data and from every surface that showed
  it, on the same principle.
- **No stock figures.** Stock is used *once*, at build time, to sort the product array —
  highest stock first — and is then discarded. "Featured" order therefore *is* stock order,
  but the number itself never reaches the browser. Grep the generated
  `public/data/products.json` for `stock` and you get nothing.

## Features

- **Video hero** — the group's factory film, deferred, paused off-screen and off-tab, with a
  visible control and full `prefers-reduced-motion` respect. See [The hero](#the-hero).
- **Store gallery** — a scroll-snapped strip of retail photography, native `overflow-x` rather
  than a carousel library. See [The store gallery](#the-store-gallery).
- **Scroll-driven motion** — Lenis is the single scroll source, and `ScrollTrigger` reads from
  the same event.
- **Sticky hero + sliding page** — the content stack slides up over the pinned hero.
- **Light only** — three paper tones (paper, linen, mélange) and one madder accent. There is
  no dark palette and no theme toggle; `color-scheme: light` keeps native controls light even
  on a dark OS.
- **English / Turkish** — a switch in the header, English by default, choice remembered in
  `localStorage`. Static copy comes from `src/i18n.js`; product copy comes from the data file,
  which ships both languages per field.
- **Catalogue** — brand tabs, live search, category / line / size filters, three sort orders,
  24-at-a-time paging, and a product detail overlay with a gallery, colours and sizes.
- **Colour swatches** — every card lists its colours by name with a hex dot beside each, four
  on the card and the full set in the detail overlay. See [Colours](#colours).
- **Request list** — add models with a quantity, then download the list as `.xlsx` or `.csv`,
  copy it as text, or open it pre-filled in your own mail client. Persists in `localStorage`.
- **Section animations** (all below the hero, all fire once):
  - masked word-by-word headline reveals (`.headline--split`)
  - fade-up text, rows, cards, steps, contact (`.reveal-text`)
  - image unfurl from the bottom + settle-scale (`.reveal-img`)
  - scrubbed image parallax inside every frame (`.parallax-img`)
  - counters for the house stats (`[data-count]`)
  - sticky side images in Practice and Approach
  - CSS marquee of the four labels
  - IntersectionObserver stagger on catalogue cards (kept off the GSAP timeline, since the
    grid re-renders on every filter change)
- **LCP-friendly** — the hero film is `preload="none"` until `requestIdleCallback` fires, and
  the ~890 kB (gzipped) catalogue payload is not fetched until the visitor is within 600 px of
  the catalogue section.

## Install

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build    # production build → dist/
npm run preview  # serve the build locally
```

Requires Node 18+.

## Catalogue data

The product data is extracted once, offline, from the catalogue export:

```bash
node tools/build-catalog.mjs "C:/path/to/catalog_.html"
```

It reads the `<script id="catalog-raw-data">` JSON island out of that file and writes
`public/data/products.json` — sorted by stock (descending), with stock and every image URL
prefix stripped, descriptions and categories de-duplicated into lookup tables, and at most six
gallery images per model. Re-run it whenever the export changes; nothing else in the build
touches the source file.

### Colours

The export's colour names needed work before they could be shown. The build step title-cases
them (BEYAZ, beyaz and Beyaz all become Beyaz), drops the placeholders the source used for
"not recorded" (`nan`, `Standard`), and de-duplicates what is left per model.

About 15% of names had been left untranslated in the English field, and most of those were
compounds of words the export *had* translated elsewhere — Açık Bej, Siyah - Beyaz, Mavi
Çizgili. `colourToEnglish()` translates whole phrases first, then falls back to word-by-word
over a modifier/base dictionary, which takes the untranslated share from 15.6% to 0.4%.

`src/colours.js` turns a name into a swatch. It maps roughly a hundred colour words to hex,
splits compounds on `/` and `-` to render a conic-gradient dot with one band per part, and
strips pattern qualifiers so "Pembe Baskılı" still reads as pink. **A name it cannot place
gets no dot at all** — 97.7% of colour instances get one, and the rest are pattern
descriptors (Desenli, Çok Renkli, Leopar Desenli) where a single flat colour would be a lie.
The name is always printed beside the dot, so the swatch is a convenience and never the only
information.

Images are served from the source CDN with an `mnresize/` prefix — `500/750` in the grid,
`1000/1500` in the detail overlay — so a card costs ~45 kB instead of ~250 kB. The sixteen
files in `public/images/` are the only ones stored locally; they feed the editorial frames,
the brand cards and the store gallery.

## Sending a request list

There is no backend, so the e-mail step hands the list to the visitor's own mail client via a
`mailto:` URL addressed to **bilgiislem@internettekstil.com.tr**. Mail clients and Windows both
truncate very long `mailto:` URLs, so the body carries the contact block, the totals and as
many item lines as fit inside `MAILTO_BODY_BUDGET` (`src/cart.js`); past that it says so and
points at the Excel download, which the visitor attaches by hand. "Copy list as text" always
copies the complete, untruncated list.

To move to real server-side delivery later, replace `buildMailtoUrl()` in `src/cart.js` with a
`fetch()` to EmailJS, Formspree or a serverless endpoint — `buildMailBody()` already returns
the full text, and `tableHeaders()` / `tableRows()` return the full table.

### Excel without a library

`src/xlsx.js` writes a real `.xlsx` in about 200 lines: an `.xlsx` is a ZIP of five small XML
parts, and using the ZIP "stored" method means the only machinery needed is a CRC-32 table.
Strings are written inline, so there is no shared-string table to maintain. Excel,
LibreOffice, Numbers and Google Sheets all open the result.

## Project structure

```
.
├── index.html            markup only — no inline JS or styles
├── package.json
├── vite.config.js
├── .gitignore
├── tools/
│   └── build-catalog.mjs  one-off extractor → public/data/products.json
├── public/
│   ├── logo.png           ITG Interteks Global wordmark (transparent)
│   ├── media/
│   │   └── factory.mp4    hero film, 480p
│   ├── data/
│   │   └── products.json  3,692 models — no price, no stock, no weight
│   └── images/
│       ├── store-1.jpg … store-5.jpg  the retail gallery
│       ├── hero-poster.jpg        first frame of the hero film
│       ├── manifesto.jpg          side image, chapter I
│       ├── practice.jpg           sticky image, chapter II
│       ├── brand-grimelange.jpg   card 01 — Grimelange
│       ├── brand-urbanbeat.jpg    card 02 — Urban Beat
│       ├── brand-ethiquet.jpg     card 03 — Ethiquet
│       └── approach.jpg           sticky image, chapter V
└── src/
    ├── script.js         entry: Lenis, GSAP section motion, boot order
    ├── hero-video.js     hero film playback + the store gallery
    ├── i18n.js           EN/TR dictionary + data-i18n application
    ├── catalog.js        data load, brand tabs, filters, grid, product overlay
    ├── cart.js           request list, .xlsx / .csv export, mailto: hand-off
    ├── xlsx.js           dependency-free .xlsx writer (ZIP + XML)
    ├── scroll-lock.js    overlays freeze Lenis without importing it
    └── styles.css        tokens, section tones, hero, catalogue, drawer, responsive
```

Brand facts in the copy carry over from the previous build of this site and have not been
re-verified against a primary source — check the founding date, the certifications and the
postal address before this goes live. Product photography comes from the catalogue export.

## The hero

The hero used to be a Three.js helix of catalogue tiles driven by scroll velocity. It is now
the group's own factory film, `public/media/factory.mp4` — the 480p rendition, 7.6 MB, muted
and looping behind the headline.

`src/hero-video.js` keeps it cheap and polite. The element ships `preload="none"`; the real
load is deferred to `requestIdleCallback` so it never competes with the first paint. An
`IntersectionObserver` pauses it the moment the hero scrolls away and resumes on the way back,
`visibilitychange` pauses it on a hidden tab, and `prefers-reduced-motion` means it never
autoplays at all — the poster frame stands in. A control in the corner toggles it either way,
and its `aria-pressed` state follows the element rather than the click, so it stays honest if
the browser refuses to autoplay.

Dropping the helix took `three` out of the dependency list with it: the JavaScript bundle went
from 694 kB to 106 kB, and a production build from 2.1 s to under 1 s.

The paper veil over the video (`.hero::after`) is heavier than the one the helix needed — a
film has mid-tones where the spiral had mostly white — and every piece of hero type carries its
own halo on top of that.

## The store gallery

Chapter IV is a horizontal, scroll-snapped strip of retail photography with prev/next controls
(`src/hero-video.js`, `initGallery`). It is a native `overflow-x` scroller, so trackpad, touch
and keyboard all work without a carousel library; the buttons only add a click target and
disable themselves at either end.

## How it works

### Section motion

Section animation lives in two `gsap.context()`s in `src/script.js`, both reverted on HMR.
`.reveal-img` figures animate `clip-path` from `inset(100% 0 0 0)` to `inset(0)` while the
image settles from `scale: 1.25`; `.parallax-img` is scrubbed from `yPercent: −7` to `7`
across the figure's time in the viewport; `[data-count]` spans count up on entry. Every
trigger uses `once: true`.

Headlines get their own context because they also carry translated copy. Switching language
rewrites their `innerHTML` and throws the word masks away, so `buildHeadlines()` reverts the
context, re-splits every `.headline--split` into `<span class="word">` masks (preserving the
`<em>` accent word) and rebuilds the tweens. A rebuilt `ScrollTrigger` fires immediately if
its start is already scrolled past, so headlines above the fold stay visible rather than
snapping back into their masks.

Catalogue cards are deliberately *not* on the GSAP timeline — the grid is rebuilt on every
filter change, and registering hundreds of triggers per keystroke would be wasteful. They use
a single shared `IntersectionObserver` and a CSS transition instead. Loading a page of
products does change the document height, so `renderMore()` dispatches a `catalog:layout`
event and `script.js` debounces a `ScrollTrigger.refresh()` off it, keeping the scrubbed
parallax and the sticky frames below in register.

### Replacing media

- **Hero film**: `public/media/factory.mp4`, with `public/images/hero-poster.jpg` as the first
  frame. Keep it muted and loopable; anything much over ~8 MB starts to hurt on mobile data.
- **Store gallery**: `public/images/store-1.jpg` … `store-5.jpg`, portrait, any 2:3-ish ratio.
- **Sections and brand cards**: the named files in `public/images/` — frames are
  `aspect-ratio: 3 / 4` or `4 / 5` and images are `object-fit: cover`.
- **Catalogue**: not stored locally. Cards and the detail overlay build CDN URLs from the path
  fragments in `products.json`; re-run `tools/build-catalog.mjs` to change them.

## Credits

Type: Instrument Serif + Manrope (Google Fonts). Logo: ITG Interteks Global, keyed to
transparency from the supplied JPEG. Copy, corporate figures, the factory film and the store
photography come from interteksglobal's own site; product photography and catalogue data come
from the catalogue export.
