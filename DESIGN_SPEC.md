# Design Specification — Cafe Pink (Hauz Khas Village)

*Derived from live DOM/CSS inspection of `https://thehungryfamily.com/bon-bouquet-cafe/` and adapted for Cafe Pink, Building No. 21, Hauz Khas Village, New Delhi.*

---

## 1. Layout & Section Architecture

- **Floating Fixed Header (`position: fixed; top: 0; left: 0; right: 0; z-index: 10000`)**:
  - **Left Zone**: Dual-layer circular botanical seal (`130px` desktop / `100px` tablet / `76px` mobile). Outer rotating scalloped blossom ring + inner centered Cafe Pink medallion that scales `1.2x` on hover.
  - **Right Zone**: Five circular icon-medallion quick links (`Concept`, `Menu`, `Visit`, `Contact`, `Full Menu`) that rotate `360deg` on hover, transitioning to a subtle frosted backdrop (`backdrop-filter: blur(10px)`) once scrolled past `80px`.
  - **Max Container Width**: `1140px` (`1024px` tablet, fluid `100%` mobile with `20px` side gutters).
- **Section 1 — Full-Viewport Hero (`#hero`, `min-height: 100vh`)**:
  - Full-bleed cross-fading photography slideshow (`5000ms` duration, `500ms` crossfade).
  - Bottom-left typography lockup with 2-line animated flip-headline (`C` + rotating `afe` / `ozy`, `P` + rotating `ink` / `aris`) and primary emerald gradient pill CTA (`Menu`, `border-radius: 50px`, `padding: 20px 30px`).
- **Section 2 — Concept Header Banner (`#concept`)**:
  - Full-width emerald canvas (`#00966C`), centered oversized `"Concept"` display heading.
- **Section 3 — Concept Editorial Storytelling (`#concept-story`)**:
  - Emerald canvas (`#00966C`) with fixed floral vector line-art overlay (`background-attachment: fixed`).
  - **Desktop 2-Column Split (`50% / 50%`)**:
    - Left: Vertical sticky `1 / 2 / 3` Remote Scroll indicator (`sticky; top: 160px`) + 3 full-height narrative chapters (`min-height: 85vh` each) with scroll-parallax botanical illustrations (`translateY` + `rotateZ`).
    - Right: Sticky `3:4` portrait image container (`sticky; top: 120px`, `border-radius: 20px`) that crossfades smoothly as each chapter enters the viewport.
  - **Mobile (`<= 767px`)**: Collapses into stacked photo-plus-prose narrative cards (`fadeInLeft` / `fadeInRight`).
- **Section 4 — Menu & Signature Dishes Marquee (`#menu`)**:
  - Blush pink canvas (`#FFCADE`) with subtle floral overlay.
  - 4 horizontal kinetic text rows (`translateX` scroll-linked parallax alternating right/left) + 5 signature square (`1:1`) dish showcase cards (`z-index: 20` hover lift) + centered `"Explore Menu"` CTA.
- **Wave Transition Divider (`#wave-top`)**:
  - Seamless `6400px` repeating SVG wave (`height: 60px`, `14s` infinite horizontal translation) bridging `#FFCADE` into `#00966C`.
- **Section 5 — Location & Hours (`#lieu`, `min-height: 100vh`)**:
  - Emerald `#00966C` with green/white botanical pattern (`padding: 120px 40px 80px`).
  - Centered `"Location"` display heading.
  - **Interactive Expanding Content Cards**: Dual expandable panels (`800ms cubic-bezier(0.05, 0.61, 0.41, 0.95)`) for **Address & Directions** (`#EC85AD`) and **Hours & Dining Info** (`#FFCADE`). Inactive panel rotates title vertically (`writing-mode: vertical-rl`).
  - **2-Up Venue Carousel**: Autoplaying (`5000ms`), `500ms` slide transition, `20px` gap, prev/next arrows, `2` visible slides on desktop (`1` on tablet/mobile), plus click-to-zoom lightbox.
- **Section 6 — Instagram Polaroid Collage (`#instagram`)**:
  - Ice-aqua & pink floral parallax backdrop (`#BDFBFF`, `background-attachment: fixed`).
  - 3 cards (`gap: 28px`): Left card (`+9deg`, `#00966C`), Center card (`0deg`, `#004F3C` with `@cafepink.hkv` & shimmering emerald `"Follow"` button), Right card (`-4deg`, `#00966C`).
- **Wave Transition Divider (`#wave-bottom`)**:
  - Seamless repeating wave bridging into Contact & FAQ.
- **Section 7 — Contact & FAQ (`#contact`)**:
  - 2-column desktop split (`50% / 50%`, `gap: 32px`):
    - Left Card (`#00966C`, `1px solid #EC8FE5`, `border-radius: 20px`, `padding: 40px`): Single-open smooth FAQ Accordion (`400ms` transition).
    - Right Card (`#FFFFFF`, `6px solid #EC85AD`, `border-radius: 20px`, `padding: 40px`): 2-step interactive Table & Event Inquiry form with numbered step circles, validation, and confirmation feedback.
- **Section 8 — Deep Forest Footer (`#footer`)**:
  - Deep forest green (`#004F3C`) with botanical line-art overlay.
  - Brand lockup, Hauz Khas Village highlights, relative links to `pages/menu.html`, `pages/about.html`, `pages/contact.html`, social icons, and copyright.

---

## 2. Typography

- **Display / Section Headings** (closest Google Fonts match to *Gastromond*): **`Fraunces`** (Optical Size `9..144`, Soft `100`, Weights `700, 800, 900`)
  - Hero flip headline: `clamp(3.25rem, 7.6vw, 6.875rem)`, `line-height: 0.85`
  - Section H2 (`Concept`, `Location`, `Instagram`, `Contact`): `clamp(2.5rem, 6.5vw, 6.25rem)`, `line-height: 1.05`
  - Chapter H3: `clamp(1.75rem, 3.8vw, 3.5rem)`, `line-height: 1.05`
- **Hand-lettered Marquee Accent**: **`Kalam`** (`700`, `clamp(2.5rem, 5.5vw, 5rem)`, `line-height: 1em`)
- **Body Prose & UI Labels** (closest Google Fonts match to *Clash Grotesk*): **`Plus Jakarta Sans`** (`300, 400, 500, 600, 700`)
  - Body copy: `18px–20px` desktop / `14px` mobile, `line-height: 1.5`, `letter-spacing: 0.03em`
  - CTA buttons: `18px–22px`, `font-weight: 600`, `text-transform: uppercase`, `letter-spacing: 0.07em`

---

## 3. Exact Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-emerald` | `#00966C` | Primary section canvas, active cards, primary accents |
| `--color-forest` | `#004F3C` | Deep structural surfaces, center IG card, footer |
| `--color-mint` | `#7DD7BE` | Gradient button highlights, shimmer stops |
| `--color-aqua` | `#BDFBFF` | Instagram section floral canvas |
| `--color-blush` | `#FFCADE` | Menu marquee background, secondary expanding card |
| `--color-rose` | `#EC85AD` | Primary expanding card, contact card 6px border |
| `--color-orchid` | `#EC8FE5` | FAQ card hairline border |
| `--color-pink-soft` | `#F29BBC` | Secondary floral accents |
| `--color-white` | `#FFFFFF` | Primary light text on emerald, contact card surface |
| `--color-ink` | `#090909` | Dark body text on light surfaces |
| `--color-muted` | `#858585` | Subtle form hints and secondary metadata |

---

## 4. Imagery Style & Animations

- **Photography**: Sunlit Parisian-bohemian pink interior & Hauz Khas lakeside greenery, rounded corners (`10px` cards, `20px` featured frames), `object-fit: cover`, soft white ambient glow (`0 0 12px rgba(255,255,255,0.45)`).
- **Motion System**:
  - Hero background crossfade (`5000ms` cycle, `500ms` ease)
  - Flip headline rotation (`2500ms` cycle, 3D rotateX flip)
  - Scroll-linked `translateX` / `translateY` / `rotateZ` via `requestAnimationFrame` (respecting `prefers-reduced-motion`)
  - Remote scroll `IntersectionObserver` chapter sync
  - Expanding cards (`800ms cubic-bezier(0.05, 0.61, 0.41, 0.95)`)
  - Infinite CSS wave divider (`14s` cycle) & emerald button shimmer (`3.5s` cycle)

---

## 5. Responsive Breakpoints

- **Desktop (`>= 1025px`)**: Full `1140px` boxed content, 2-col sticky Concept, horizontal Expanding Cards, 2-up carousel, 3-card tilted Instagram grid, 2-col FAQ/Contact.
- **Tablet (`768px – 1024px`)**: Scaled headings (`72px` H2, `35px` H3), `100px` logo badge, 1-up carousel.
- **Mobile (`<= 767px`)**: `76px` logo badge, stacked Concept photo-cards, grid-stacked Expanding Cards (horizontal labels), un-tilted or gently angled Instagram cards, stacked FAQ & Contact form.
