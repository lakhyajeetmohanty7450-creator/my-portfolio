# Implementation Report — Lakhyajeet Mohanty Portfolio

## 1. Tech Stack Implemented
- **React 18** + **Vite 6**
- **GSAP 3** (`ScrollTrigger`, `CustomEase`)
- **Lenis** (`v1.1.20`) synced to `gsap.ticker` with `lagSmoothing(0)` and `ResizeObserver`
- **SplitType** (`v0.3.4`) for character and line splitting
- **Lucide React** (`v0.469.0`) for UI/social icons
- **CSS3** custom properties (`src/styles/tokens.css`, `src/styles/global.css`)

---

## 2. Architecture & Component Mapping

| Reference Component | Implemented React Component | Key Behaviour Preserved |
| :--- | :--- | :--- |
| `Loader.astro` | `src/components/Loader.jsx` | `CustomEase("loader", "0.65, 0.01, 0.05, 0.99")`, bottom `scaleX` bar, clip-path wordmark reveal, SplitType `"Hold tight"` -> `"Hi there!"`, upward curtain exit, `sessionStorage.loaderPlayed` skip. |
| `Navbar.astro` & `NavbarMobile.astro` | `src/components/Navbar.jsx` | 3-zone `2fr 4fr 2fr` desktop grid, CSS counter `01.`–`05.`, 3D `[data-hover-char]` character flip on hover, Web Audio API mute toggle, mobile fixed bottom glassmorphic pill bar. |
| `HomeHero.astro` + `HomeHeroOdometer.astro` | `src/components/Hero.jsx` | 8-column `.grid-box` matrix, overlaid mixed-italic `h1`, `.hero-bio` line reveal, `elastic.out(1, 0.75)` random-staggered special cells, `2026` mechanical odometer with hover re-spin, `-90deg` rotated role label, spinning pixel star, social cells, and Snake modal trigger. |
| `ModalSnakeGame.astro` | `src/components/SnakeGameModal.jsx` | Playable 16x16 pixel Snake game modal with keyboard controls, score counter, and Lenis scroll lock. |
| `HomeProjects.astro` | `src/components/FeaturedProjects.jsx` + `ProjectModal.jsx` | Asymmetric `span 3` / `span 4` grid, `clipPath` scroll reveal, parallax images (`yPercent: -16.66 -> 0`), hover overlay + scaled preview card, SplitType title reveal, and Case Study modal for Kaafila, Swiggy Autopilot, Student Study Assistant, and Personal Portfolio. |
| `HomeMoreProjects.astro` | `src/components/MoreProjects.jsx` | Direction-aware (`top` vs `bottom`) hover background tile & `clip-path` thumbnail preview on desktop (`> 1280px`), scroll-center expansion on `<= 1280px`. |
| `HomeAbout.astro` | `src/components/AboutMe.jsx` | `main-grid-8` layout with `( About Me )` mono label and SplitType line-by-line scroll reveal. |
| `HomeServices.astro` | `src/components/ServicesSection.jsx` | Desktop (`>= 769px`) pinned 4-panel horizontal scroll (`theme-2` -> `theme-3`), arcing/rotating `.transition-box`, radial-staggered `elastic.out` skill tiles; mobile vertical fallback. |
| `/contact` | `src/components/ContactSection.jsx` | Topic pills, validated inquiry form, direct placeholder email copy, and placeholder GitHub/LinkedIn/X links. |
| `Footer.astro` & `FooterMiddle.astro` | `src/components/Footer.jsx` | `Let's work together` + `.btn-primary` dual-mask arrow, pinned `footer-middle` with `--fill-progress: 0% -> 100%` stroke-to-fill name, `To top` Lenis scroll, and live `IST` clock. |
| `FloatingScrollbar` | `src/components/FloatingScrollbar.jsx` | Right-edge custom pill scrollbar synced with Lenis. |

---

## 3. Documented Substitutions & Placeholders
1. **Fonts:** Proprietary `PPEditorialNew`, `PPNeueMontreal`, and `PPSupplyMono` were substituted with Google Fonts `Instrument Serif`, `Plus Jakarta Sans`, and `Space Mono`.
2. **Project Visuals:** Custom original SVG data-URI illustrations were authored in `src/data/portfolioData.js` instead of external stock photos or Sanity CDN videos.
3. **Contact & Social URLs:** Clearly labeled placeholders (`placeholder.lakhyajeet@example.com`, `github.com/placeholder-lakhyajeet`, `linkedin.com/in/placeholder-lakhyajeet`, `x.com/placeholder-lakhyajeet`) are used until real links are provided.
4. **Audio SFX:** Synthesized via Web Audio API in `src/utils/sfx.js` instead of external audio files.
