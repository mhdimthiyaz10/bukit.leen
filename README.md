# NOIRÉ — Haute Parfumerie Landing Page

A pixel-faithful, responsive, quiet-luxury e-commerce landing page crafted for niche fragrance house **NOIRÉ**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

---

## ✨ Features & Architecture

- **Pixel-Faithful Design**: Matches the reference art direction with warm shadows, dark chiaroscuro lighting, and serene cream sections.
- **Dynamic Color System**:
  - `--ink`: `#0E0B09` (Warm near-black background)
  - `--ink-soft`: `#1A1411`
  - `--cream`: `#E9E0D2` (Editorial warm cream background)
  - `--cream-dark`: `#DDD2C0`
  - `--gold`: `#C9965B` (Warm amber gold for italics, badges, and accents)
  - `--text-light`: `#F3EBDD`
  - `--text-muted-dark`: `#8C8272`
  - `--text-muted-light`: `#6F6657`
- **Typography**:
  - Google Serif: `Cormorant Garamond` (Weights 400-700, elegant italics)
  - Geometric Sans: `Jost` (clean, wide tracking for labels and UI)
- **Component-Based Hierarchy**:
  - `components/Navbar.tsx`: Transparent sticky navbar with blur backdrop on scroll, search trigger, bag counter, and mobile menu button.
  - `components/Hero.tsx`: Full-bleed cinematic slider with Ken Burns crossfade, gold italic accents, slide navigation (`01 02 03 →`), and "Watch The Story" trigger.
  - `components/Collections.tsx`: 4 portrait cards (`DAY`, `EVENING`, `SIGNATURE`, `LIMITED`) with hover zoom and animated underlines.
  - `components/Philosophy.tsx`: Three-part editorial layout featuring dramatic chiaroscuro male portrait with gold quote overlay, brand story, and botanical architectural study.
  - `components/Bestsellers.tsx`: 3 bestseller packshots (`Éclat`, `Solstice`, `Obsidian`) with black rectangular `ADD TO CART` buttons, price tags, and the 4th volcanic rock quote card.
  - `components/Newsletter.tsx`: Poolside villa terrace at dusk with underline email subscription input and 3 luxury trust badges.
  - `components/Footer.tsx`: Complete haute parfumerie footer with Maison links, concierge details, INR currency selector, and copyright.
  - `components/CartDrawer.tsx`: Slide-over shopping bag with real-time quantity adjustments, free shipping progress bar, and subtotal calculation.
  - `components/VideoModal.tsx`: High-definition video modal presenting the brand's artistic story film.
  - `components/SearchModal.tsx`: Real-time fragrance search modal with fragrance notes filter.
  - `components/MobileMenu.tsx`: Fullscreen mobile overlay with large serif links.
- **Centralized Data Layer**:
  - `/data/collections.ts`: Easy editing of collection series, counts, and images.
  - `/data/products.ts`: Easy editing of products, prices in INR (`₹`), olfactory notes, and descriptions.
  - `/data/heroSlides.ts`: Hero slides content and images.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.17 or higher, tested on v25.0)
- npm or pnpm

### Installation

```bash
# Clone or navigate to the project directory
cd "c:\Users\Mohammed Imthiyaz\Documents\BUKIT LEEN"

# Install dependencies (already installed)
npm install
```

### Running Locally

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Create an optimized production build
npm run build

# Start production server
npm start
```

---

## 🖼️ Media & Assets

All images were generated in high-resolution editorial luxury fashion and studio lighting style matching the niche fragrance house mood (Le Labo, Byredo, Tom Ford), and are saved in `/public/images/`:
- `hero-perfume.jpg`: Amber flacon on raw rock pedestal with sandstone arched window at golden hour
- `hero-slide-2.jpg`: Solstice flacon on volcanic rock with sunset haze
- `hero-slide-3.jpg`: Obsidian flacon in minimalist desert courtyard at twilight
- `collection-day.jpg`: DAY series on white limestone block in morning light
- `collection-evening.jpg`: EVENING series on rough dark stone with warm glow
- `collection-signature.jpg`: SIGNATURE series on architectural stone
- `collection-limited.jpg`: LIMITED series under slit golden lighting
- `philosophy-man.jpg`: Man in profile holding perfume flacon under chin in chiaroscuro lighting
- `philosophy-plant.jpg`: Mediterranean botanical branch casting shadow silhouettes
- `product-eclat.jpg`: Packshot of Éclat Eau de Parfum on travertine plinth
- `product-solstice.jpg`: Packshot of Solstice Eau de Parfum on limestone
- `product-obsidian.jpg`: Packshot of Obsidian Eau de Parfum on dark granite
- `rock-texture.jpg`: Macro volcanic basalt rock with warm raking sunlight
- `newsletter-villa.jpg`: Poolside terrace at dusk overlooking twilight mountain horizon

