# Interteks Global — wholesale textile catalogue

A light-editorial catalogue site for Interteks Global, the Adıyaman textile house (since 1993,
own labels since 2020, GOTS organic cotton, fully integrated cotton → thread → cloth line).
It carries all three of the house's labels — **Grimelange**, **Urban Beat** and **Ethiquet** —
as one browsable catalogue of **3,692 models**.

The hero is a full-screen Three.js helix of ten pieces from the current season, driven by
scroll velocity and mouse parallax. Below it, six chapters alternate between three paper tones
with scroll-driven image unfurls, masked headline reveals, parallax and counters. Chapter IV is
the catalogue itself: brand tabs, filters, a request list, and Excel/CSV/e-mail hand-off.

Built with Vite 5, Three.js, Lenis and GSAP — vanilla JavaScript modules, plain CSS, custom
GLSL shaders. No frameworks, no post-processing libraries, no spreadsheet library.

![Hero preview](preview.png)
![Section overview](preview-sections.jpg)

## What it does not show

Two rules run through the whole build:

- **No prices, anywhere.** The source export carries no price field, and none is invented,
  parsed or displayed. `tools/build-catalog.mjs` refuses to write its output if a
  price-shaped key appears in it.
- **No stock figures.** Stock is used *once*, at build time, to sort the product array —
  highest stock first — and is then discarded. "Featured" order therefore *is* stock order,
  but the number itself never reaches the browser. Grep the generated
  `public/data/products.json` for `stock` and you get nothing.

## Features

- **3D spiral hero** — 75 curved tiles (slices of a cylinder wall, not flat planes) stacked
  into a gently tapering helix, rendered with a custom `ShaderMaterial`.
- **Custom GLSL** — per-tile edge vignette and camera-distance depth fade, both washing out
  toward the page's paper colour so far tiles recede into the background.
- **Scroll-driven motion** — Lenis is the single scroll source. Its velocity spins the helix;
  its progress lowers the camera. `ScrollTrigger` reads from the same event.
- **Mouse parallax** — the whole spiral tilts toward the cursor (desktop only).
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
  - CSS marquee of the three labels
  - IntersectionObserver stagger on catalogue cards (kept off the GSAP timeline, since the
    grid re-renders on every filter change)
- **LCP-friendly** — WebGL is deferred behind `requestIdleCallback`; the canvas fades in when
  all textures are loaded; the ~890 kB (gzipped) catalogue payload is not fetched until the
  visitor is within 600 px of the catalogue section.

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
files in `public/images/` are the only ones stored locally; they feed the hero helix and the
editorial frames.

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
│   ├── data/
│   │   └── products.json  3,692 models — no price, no stock
│   └── images/
│       ├── img1.jpg … img10.jpg   the ten pieces in the spiral
│       ├── manifesto.jpg          side image, chapter I
│       ├── practice.jpg           sticky image, chapter II
│       ├── brand-grimelange.jpg   card 01 — Grimelange
│       ├── brand-urbanbeat.jpg    card 02 — Urban Beat
│       ├── brand-ethiquet.jpg     card 03 — Ethiquet
│       └── approach.jpg           sticky image, chapter V
└── src/
    ├── script.js         entry: CONFIG, Lenis, GSAP motion, Three.js scene, boot order
    ├── shaders.js        named exports: vertexShader, fragmentShader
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

## CONFIG

Everything that shapes the hero lives in one object at the top of `src/script.js`:

| Key | Default | What it does |
| --- | --- | --- |
| `totalImages` | `10` | How many `/images/imgN.jpg` files to load. Tiles cycle through them. |
| `tilesPerRevolution` | `15` | Tiles in one full turn of the helix. Sets the angle step (360° / n). |
| `revolutions` | `5` | Number of turns. `tilesPerRevolution × revolutions` = total tiles (75). |
| `startRadius` | `5` | Radius at the top of the helix. |
| `endRadius` | `3.5` | Radius at the bottom. Different from `startRadius` → cone-like taper. |
| `tileHeightRatio` | `1.1` | Tile height as a multiple of its chord width. >1 = portrait tiles. |
| `tileSegments` | `24` | Subdivisions along each tile's arc. More = smoother curve. |
| `spiralGap` | `0.35` | Vertical drop between consecutive tiles. |
| `tileOverlap` | `0.005` | Extra arc (radians) so neighbouring tiles touch without a hairline gap. |
| `cameraZ` | `12` | Camera distance from the helix axis (+3 on mobile). |
| `cameraSmoothing` | `0.075` | Lerp factor for camera Y and tilt. Lower = lazier, dreamier. |
| `baseRotationSpeed` | `0.001` | Idle rotation per frame (radians). |
| `scrollRotationMultiplier` | `0.0035` | How much Lenis velocity is converted into spin. |
| `rotationDecay` | `0.9` | Per-frame multiplier on spin velocity. Closer to 1 = longer coast. |
| `scrollMultiplier` | `1.25` | Extra gain on the scroll → spin path. |
| `cameraYMultiplier` | `0.2` | Camera descends `progress × this × 10` units over the whole page. |
| `parallaxStrength` | `0.1` | Max tilt (radians) from the mouse. |
| `spiralOffsetY` | `-2.0` | Vertical offset of the whole helix in the frame. |

## How it works

### Geometry

Each tile is a `BufferGeometry` built by `createCurvedTileGeometry(radius, arcAngle,
tileHeight, segments)`. It walks `segments + 1` slices along an arc of `arcAngle` radians and
at each slice pushes two vertices — top and bottom — at

```
x = sin(theta) · radius
z = cos(theta) · radius
y = ±tileHeight / 2
```

with UVs `u = t` (0 → 1 across the arc) and `v = 1 / 0` (top / bottom). Adjacent slices are
stitched into two triangles, then `computeVertexNormals()` runs. The result is a thin slice
of a cylinder wall, so the tiles sit flush against each other and form an unbroken ring.

The build step derives everything from `CONFIG`:

```
angleStep  = 2π / tilesPerRevolution
arcAngle   = angleStep + tileOverlap
chord      = 2 · startRadius · sin(angleStep / 2)
tileHeight = chord · tileHeightRatio
```

Tile `i` is placed at `y = startY − i · spiralGap` and rotated `i · angleStep` around Y. Its
radius is a linear lerp from `startRadius` to `endRadius` along the helix, which gives the
spiral its taper. All tiles go into one `THREE.Group` (`spiral`) offset by `spiralOffsetY`,
and the group is what rotates and tilts.

### Material and shaders

Every tile gets its own `ShaderMaterial` with three uniforms — `uMap`, `uCameraPosition`
(a live reference to `camera.position`) and `uFogColor` — plus `side: DoubleSide` and
`transparent: true`. The fragment shader samples the texture, then mixes twice toward
`uFogColor`: once by an edge vignette (`1 − smoothstep(0.34, 0.86, |uv − 0.5|)` remapped to
`0.78 … 1`) and once by a depth term (`1 − smoothstep(8, 22, dist)` remapped to `0.42 … 1`),
pulling far tiles slightly toward their luma on the way. Output goes through Three's
`colorspace_fragment` so sRGB textures display correctly.

`uFogColor` is read out of the `--paper` custom property at start-up and converted to linear,
so retinting the page in `styles.css` retints the helix's falloff with it — on a light page,
mixing toward black would have left a dirty halo around the spiral.

### Scroll → camera

Lenis emits `{ scroll, limit, velocity }`. The script stores `scrollProgress = scroll /
limit`. Each render tick sets

```
targetCameraY  = −scrollProgress · cameraYMultiplier · 10
currentCameraY += (targetCameraY − currentCameraY) · cameraSmoothing
camera.position.y = currentCameraY
camera.lookAt(0, currentCameraY · 0.4, 0)
```

so the camera drifts downward as you read, lagging behind the scrollbar.

### Scroll velocity → spin

The same Lenis event adds `velocity · scrollRotationMultiplier · scrollMultiplier` to
`state.spinVelocity`. In the render loop:

```
spiral.rotation.y += baseRotationSpeed + spinVelocity
spinVelocity *= rotationDecay
```

A fast scroll injects angular momentum that decays 10 % per frame, so the helix spins up with
your wheel and coasts to a stop.

### Mouse parallax

On desktop, `mousemove` normalises the cursor to `−1 … 1` and sets
`targetTiltX = mouseY · parallaxStrength`, `targetTiltZ = mouseX · parallaxStrength · −0.5`.
The render loop eases the current tilt toward those targets and applies it to
`spiral.rotation.x / .z`.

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

### Replacing images

- **Spiral**: `public/images/img1.jpg … img10.jpg`, ~1000 × 1500 (portrait). Tiles cycle with
  `i % totalImages`; change `CONFIG.totalImages` if you use a different count.
- **Sections**: the named files in `public/images/` — any portrait ratio works; frames are
  `aspect-ratio: 3 / 4` or `4 / 5` and images are `object-fit: cover`.
- **Catalogue**: not stored locally. Cards and the detail overlay build CDN URLs from the
  path fragments in `products.json`; re-run `tools/build-catalog.mjs` to change them.

### Which CONFIG keys tune what

- **Denser / looser ring** — `tilesPerRevolution`.
- **Taller / shorter spiral** — `revolutions`, `spiralGap`.
- **Taper** — `startRadius` vs `endRadius` (equal = cylinder).
- **Tile shape** — `tileHeightRatio`, `tileSegments`.
- **Wheel response** — `scrollRotationMultiplier`, `scrollMultiplier`.
- **Coast length** — `rotationDecay`.
- **Idle drift** — `baseRotationSpeed`.
- **Camera descent** — `cameraYMultiplier`; **lag** — `cameraSmoothing`.
- **Parallax** — `parallaxStrength`; **framing** — `cameraZ`, `spiralOffsetY`.

## Credits

Type: Instrument Serif + Manrope (Google Fonts). Logo: ITG Interteks Global, keyed to
transparency from the supplied JPEG. Product photography and copy: the catalogue export.
