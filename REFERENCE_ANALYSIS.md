# Reference Website Analysis — `https://rekhchandsahu.com/`

> **Inspection Method:** Fallback static & bundle inspection (HTML, CSS, and compiled Astro JS modules fetched directly from `https://rekhchandsahu.com/`). Live Chrome DevTools inspection and visual screenshots were blocked by a macOS `EPERM` permission error on `DevToolsActivePort` and are deferred until browser access is restored.

---

## 1. Architecture & Technology Stack (Observed)

- **Framework:** Astro with ClientRouter (`astro-view-transitions-enabled`, `view-transition-name` on project thumbnails).
- **Smooth Scroll:** Lenis (`v1.3.25`, `duration: 1.2`, `smoothWheel: true`, `easing: Math.min(1, 1.001 - 2**(-10 * t))`), synced to `gsap.ticker` with `lagSmoothing(0)`.
- **Animation Engine:** GSAP + `ScrollTrigger` + `SplitText` + `CustomEase` (`loader`: `0.65, 0.01, 0.05, 0.99`).
- **Styling:** CSS custom properties driven by `--box-size` and 4 `data-theme` palettes (`theme-1` through `theme-4`).
- **Icons / Assets:** Custom pixel-art SVG icons (close, volume/mute, expand arrows, stars, diagonal arrow) and Sanity CDN images/videos.

---

## 2. Color Palette & Theme System

The site uses a light-mode architectural palette with 4 dynamic themes switched via `data-theme` on `<html>` (`themeController` + `HomeServices` ScrollTrigger progress):

| Token | `theme-1` (Default) | `theme-2` (Services: Design) | `theme-3` (Services: Dev) | `theme-4` (Alt) |
| :--- | :--- | :--- | :--- | :--- |
| `--color-primary` | `#030303` | `#2b5164` | `#90211d` | `#244c20` |
| `--color-primary-2` | `#232323` | `#346279` | `#90211d` | `#2f7928` |
| `--color-white` / `--color-secondary` | `#ffffff` | `#efeeeb` | `#f2ebde` | `#ffffff` |
| `--color-box` | `#fdfdfd` | `#f6f5f4` | `#f9f6f0` | `#fef0f3` |
| `--color-border` | `rgba(0,0,0,0.07)` | `rgba(43,81,100,0.1)` | `rgba(144,33,29,0.1)` | `#d3ead0` |
| `--color-border-light` | `rgba(0,0,0,0.04)` | `#efeeeb` | `#f2ebde` | `#d3ead0` |

Body transitions `background-color`, `color`, and `border-color` over `0.5s cubic-bezier(0.2, 1, 0.36, 1)`.

---

## 3. Typography & Spacing System

- **Display Font:** `"Editorial New", serif` (weight `200`, normal & italic).
  - *Implementation Note:* `PPEditorialNew` is a commercial font; our recreation will use `Instrument Serif` (Google Fonts) as an open-source editorial serif equivalent and document this substitution.
- **Body Font:** `"Neue Montreal", sans-serif` (weights `300`, `400`).
  - *Implementation Note:* Substituted with `Plus Jakarta Sans` / `Inter` (Google Fonts).
- **Mono Font:** `"Supply Mono", monospace` (weight `400`, uppercase, `letter-spacing: -0.02em`).
  - *Implementation Note:* Substituted with `Space Mono` / `JetBrains Mono` (Google Fonts).
- **Grid & Sizing Tokens:**
  - `--container-spacing`: `2.5rem` (desktop), `1.5rem` (`<= 1080px`), `1rem` (`<= 480px`).
  - `--box-size`: `calc((100vw - var(--container-spacing) * 2) / 8)` (8 columns desktop; 10 at `>= 2400px`; 6 at `<= 1080px`; 4 at `<= 768px`; 3 at `<= 480px`).
  - `--font-s-h1`: `var(--box-size)` (desktop), `calc(var(--box-size) * 2/3)` (`<= 1080px` & `<= 480px`), `calc(var(--box-size) * 0.7)` (`<= 768px`).
  - `--font-s-h2`: `2.25rem` (`2rem` at `<= 1080px`).
  - `--font-s-mono`: `0.875rem` (`0.75rem` at `<= 768px`, `0.6875rem` at `<= 480px`).
  - `.container.pad-120`: `7.5rem` vertical padding (`6.25rem` at `<= 1080px`, `5rem` at `<= 768px`).

---

## 4. Section-by-Section & Animation Breakdown

### A. Initial Loader (`Loader`)
- Full-screen `100dvh` overlay with `--color-primary` background (`#030303`).
- Bottom `0.125rem` white progress bar (`scaleX: 0 -> 1` over `3s` with CustomEase `0.65, 0.01, 0.05, 0.99`).
- Centered wordmark/logo revealed via `clip-path: inset(0% 100% 0% 0%) -> inset(0% 0% 0% 0%)`.
- Two sequential mono text phrases (`Hold tight` -> `Hi there!`) split into characters, sliding up from `yPercent: 125` to `0` and exiting to `-125` (`stagger: 0.02`).
- Curtain exits upward (`yPercent: -101`, `1s`), sets `sessionStorage.loaderPlayed`, and dispatches `loaderComplete`. Skipped on internal navigation or `prefers-reduced-motion`.

### B. Navigation (`Navbar` & `NavbarMobile`)
- **Desktop (`> 768px`):** Sticky `6.25rem` header with `2fr 4fr 2fr` grid:
  - Left: `01. Home`
  - Middle: `02. Projects`, `03. About me`, `04. Contact me` (numbered via CSS `counter(nav-item, decimal-leading-zero)`).
  - Right: Pixelated audio/mute toggle button (`.btn-volume`).
  - Hover interaction (`[data-hover-char]`): Splits text into two stacked lines (`is-primary`, `is-secondary`) and flips characters in 3D (`yPercent: -100, rotationX: 90` / `yPercent: 100, rotationX: -90 -> 0`, `0.45s`, `power3.inOut`, `stagger: 0.02`).
- **Mobile (`<= 768px`):** Fixed bottom glassmorphic floating pill bar (`.nav-mobile`) with active dot indicator, Projects popover drawer, and volume button.

### C. Hero Section (`hero-home-sec`)
- **Structure:** `.hero-texts` (absolute-positioned `h1.hero-h1` at `top: calc(var(--box-size) * 1.1)` with mixed upright + italic `<em>` characters, and `p.hero-bio` at `top: 2.1 * box-size, left: 5.1 * box-size`) overlaid on `.hero-boxes.main-grid-8` (32 square `.grid-box` cells on desktop).
- **Interactive Grid Cells:**
  - `type-snake`: Opens interactive Snake Game modal (`data-modal-open="snake-game"`) with expanding corner arrows.
  - `type-ig`, `type-linkedin`, `type-email`: Social cells with grayscale-to-color hover + `scale(1.15) rotate(-5deg)`.
  - `type-stars` (4 cells): 2x2 grid of pixel stars rotating `360deg` on hover.
  - `type-odometer`: 4-digit year reel (`2026`) rolling on load and re-spinning on `mouseenter`.
  - `type-role`: Vertical `-90deg` rotated mono label (`Design & Development` / tailored to Lakhyajeet).
  - `type-arrow` & `type-star` (`10s linear infinite` spin).
- **Entrance Timeline:** `h1` `.hero-word` slides up `yPercent: 110 -> 0` (`0.8s, stagger: 0.1`), `.hero-bio` lines slide up `100 -> 0`, `.grid-box.type-*` pop in with `elastic.out(1, 0.75)` (`scale: 0.4 -> 1`, `stagger: { amount: 0.5, from: "random" }`), followed by empty grid cells and `--border-opacity: 1`.

### D. Featured Projects (`cases-sec`)
- Asymmetric `main-grid-8` layout (`row-gap: 7.5rem`), alternating `grid-column: span 3` and `span 4` (with `nth-child(2n)` right-aligned via `grid-column-end: -1`).
- Each `.case-card` has a `3/2` `.case-card-thumb` with:
  - Scroll-triggered `clipPath: inset(0% 0% 100% 0%) -> inset(0% 0% 0% 0%)` (`1s, power3.inOut`).
  - Parallax image (`120%` height, scrubbed `yPercent: -16.66 -> 0`).
  - Hover overlay (`rgba(0,0,0,0.5)`) + scaled preview layer (`scale(0.95) translateY(25%) -> scale(1) translateY(0)`).
  - Split-line `h2.case-card-title` + slash-separated mono tags.

### E. More Projects / Archive List (`more-projects-sec`)
- `( More projects )` mono tag followed by `.more-project-item` rows (`grid-template-columns: 3fr 5fr`).
- Top/bottom `1px` borders animate `scaleX(0 -> 1)` on scroll.
- **Desktop (`> 1280px`):** Direction-aware hover (`top` vs `bottom` cursor entry) slides `.mp-bg-tile` from `-100%` or `100%` to `0%` and clips `.mp-thumb` preview on the right (`inset(0 0 60% 0) -> inset(0 0 0 0)`).
- **Tablet/Mobile (`<= 1280px`):** Scroll-center activation expands `.mp-thumb-wrap` (`grid-template-rows: 0fr -> 1fr`) for the item closest to viewport center.

### F. About Me (`about-me-sec`)
- `main-grid-8` with `( About Me )` mono heading (`span 3`) and `2rem` body statement (`span 4`) revealed line-by-line via `[data-split-scroll]`.

### G. Services / Skills Horizontal Scroll (`services-sec`)
- **Desktop (`>= 769px`):** `100vh` pinned horizontal track (`.services-wrapper`, 4 × `100vw` panels):
  1. Panel 1 (`( Design )` / `( AI & ML )` headline with `.slot-1` inline `.transition-box`)
  2. Panel 2 (8-column `.grid-box` skill tiles popping in with `elastic.out(1, 0.75)` radial stagger)
  3. Panel 3 (`( Development )` / `( Full-Stack )` headline with `.slot-3`)
  4. Panel 4 (8-column `.grid-box` skill tiles)
- `.transition-box` arcs between `.slot-1 -> .slot-2 -> .slot-3 -> .slot-4`, rotating `180deg` per hop and swapping icon + switching `theme-2` -> `theme-3` at `progress === 0.5`.
- **Mobile (`<= 768px`):** Stacks vertically with scrubbed arc animation on the `.transition-box` and scroll-triggered grid reveals.

### H. Footer (`footer`) & Contact
- **Footer Top:** `Let's work together` (`6.75rem` display) + bio + `.btn-primary` with dual-mask diagonal pixel arrow swap on hover.
- **Footer Middle:** Giant display name over `.grid-box` matrix, pinned at `bottom bottom` for `700px` scrub, filling `.text-fill` over `.text-stroke` via `--fill-progress: 0% -> 100%`.
- **Footer Bottom:** Copyright, social links (`[data-hover-char]`), `To top` smooth Lenis scroll, and live `IST - HH:MM:SS` clock.
- **Floating Scrollbar:** Right-edge vertical track/thumb synced with Lenis scroll progress.

---

## 5. What Could Not Be Verified Without Live Chrome
- Pixel-accurate visual rendering, font kerning, and sub-pixel alignment at `1440px`, `1280px`, `768px`, `390px`, and `360px` (pending Chrome DevTools TCC permissions).
- Exact runtime audio files used by `sfx.DQZIolaf.js` (we will implement clean Web Audio API synthesized subtle UI clicks that respect the mute button).
- Proprietary font files (`PPEditorialNew`, `PPNeueMontreal`, `PPSupplyMono`) are not redistributable; open-source Google Fonts (`Instrument Serif`, `Plus Jakarta Sans`, `Space Mono`) are used as structural equivalents.
