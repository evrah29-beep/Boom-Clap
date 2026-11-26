# Ella-Store — Fashion for every you

A modern, frontend-only women's fashion storefront built with React, TypeScript, Tailwind CSS, and Motion. Features an interactive cursor-reactive hero section with dance transitions, an energy meter, beat-synced party-popper moments, and a complete e-commerce browsing, bag, and demo checkout experience.

---

## Features

- **Interactive Dancing Hero**:
  - Cursor/touch-drag interaction smoothly switches between the idle portrait and dancing state, returning to idle ~600ms after movement pauses.
  - Subtle 3D tilt, cursor parallax, warm pulsing spotlight glow, custom rose cursor with blush trail, and sparkle/heart particles.
  - **Energy Meter & BOOM Moment**: Movement charges the energy meter (`Warm up` → `Groove` → `On fire` → `BOOM`). Reaching 100% or clicking **BOOM** fires twin corner confetti cannons, screen shake, flash, and kinetic typography.
  - **Audio & Beat Sync**: Optional music toggle with volume slider and animated equalizer; automatically triggers BOOM bursts at timestamps defined in `beatTimes`.
  - **3-Slide Carousel**: Auto-advances while idle and pauses during user interaction or music playback.
- **Editorial Storefront**:
  - Blush announcement bar, sticky navigation with animated active underline, category dropdowns, instant search modal, and wishlist/orders account drawer.
  - Category circle row (`Dresses`, `Tops`, `Pants`, `Jackets`, `Bags`, `Shoes`).
  - Product cards with discount badges, wishlist heart toggle, rating stars, interactive color swatches, hover zoom, and Quick Add.
  - Seasonal offer banner with a gently swinging *"Good Vibes Only ♡"* hanging tag.
- **Full Shopping Flow (Mock Data + `localStorage`)**:
  - **Shop Page**: 14 curated items with category, price range, size, color palette, sorting, and live search filters.
  - **Product Detail Page**: Zoomable gallery, colorway & size pickers, fly-to-cart animation, details/fabric/shipping tabs, and related products.
  - **Slide-Over Cart Drawer**: Quantity steppers, item removal, `$50` free-shipping progress bar, and `localStorage` persistence.
  - **Demo Checkout & Pages**: Validated shipping form, Cash on Delivery or Card preview, confetti order confirmation, plus **About**, **Contact**, and **404** pages.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: `motion` (Framer Motion) + `canvas-confetti`
- **Routing**: `react-router-dom`
- **Icons**: `lucide-react`

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (port 3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production
npm run build
```

---

## Customization

All core store branding, theme settings, hero media paths, and beat timings live in **`src/config/storeConfig.ts`**:

- **Brand & Storefront**: Edit `brandName`, `tagline`, `email`, `currencySymbol`, `freeShippingThreshold`, and `colors`.
- **Hero Idle Image & Dance Video**:
  1. Place your files at `public/hero/model.png` and `public/hero/dance.mp4`.
  2. Or update `heroAssets.idleImage` and `heroAssets.danceVideo` in `src/config/storeConfig.ts`.
  *(If these files are omitted, the built-in editorial portrait and motion fallback activate automatically without console errors.)*
- **Hero Music & Beat Timestamps**:
  1. Place your audio file at `public/audio/boom-clap.mp3` (or update `heroAssets.audioTrack`).
  2. Adjust the `beatTimes` array (in seconds) inside `src/config/storeConfig.ts` to sync automatic BOOM party-poppers with your track's beats.

---

## Project Structure

```text
src/
├── assets/images/        # Generated editorial & product photography
├── components/           # Navbar, HeroSection, ProductCard, Drawers, Footer
├── config/
│   └── storeConfig.ts    # Centralized brand, asset paths, beatTimes & theme config
├── context/
│   └── StoreContext.tsx  # Cart, wishlist, mock orders & fly-to-cart state
├── data/
│   └── products.ts       # 14 mock fashion products & 6 categories
├── hooks/
│   ├── useMediaAssetCheck.ts
│   └── usePrefersReducedMotion.ts
├── pages/                # HomePage, ShopPage, ProductDetailPage, CheckoutPage, About, Contact, 404
├── App.tsx
└── index.css
```
