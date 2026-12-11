# NÉRIA SKIN — Starter Edition

Premium skincare e-commerce storefront for **NÉRIA SKIN** (fictional premium contemporary skincare brand).

This is a complete, production-quality Starter storefront built with **React + TypeScript + Vite**. It includes a full product catalogue, category browsing, product detail pages, search, a persistent shopping cart, and WhatsApp-based checkout (no payment gateway).

---

## What’s included

- **Immersive homepage** with editorial hero, category grid, featured products, brand story, shop-by-skin-concern, curated routines, promo banner, newsletter section, and footer
- **Product catalogue**: 16 realistic skincare products across 6 categories (Cleansers, Serums, Moisturisers, Sunscreens, Toners, Body Care)
- **Product detail pages** with image gallery, ingredients, cosmetic benefits, skin types/concerns, how-to-use, precautions, quantity selector, and add-to-cart
- **Search** (by name, category, description, ingredient, skin type, concern) + category browsing
- **Shopping cart** (add/remove/update quantity, subtotal, persistent via `localStorage`)
- **WhatsApp checkout** with customer details form and pre-filled order summary message (`wa.me` link)
- **Responsive, mobile-first** layout with premium motion (respects `prefers-reduced-motion`)
- **SEO basics**: per-page titles/descriptions, Open Graph/Twitter meta, canonical, semantic HTML, accessible labels/focus states
- **SPA routing support** for Netlify/Cloudflare Pages (`public/_redirects`)

---

## Tech stack

- React 18
- TypeScript
- Vite 5
- React Router DOM 6
- Modern CSS (custom properties / design tokens, no UI framework)

No paid APIs. No backend required.

---

## Project structure

```text
neria-skin-starter/
├── public/
│   ├── favicon.svg
│   ├── _redirects            # SPA fallback for Netlify/Cloudflare Pages
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── home/             # Homepage sections (Hero, Categories, Routines, etc.)
│   │   ├── layout/           # Header, Footer, AnnouncementBar, CartDrawer, Layout
│   │   ├── product/          # ProductCard
│   │   └── ui/               # ScrollToTop
│   ├── config/
│   │   └── brand.ts          # CENTRAL CONFIG (brand, contact, WhatsApp, hero, socials, etc.)
│   ├── context/
│   │   ├── CartContext.tsx    # Cart state + localStorage persistence
│   │   └── ToastContext.tsx   # Small toast notifications
│   ├── data/
│   │   └── products.ts       # PRODUCT CATALOGUE (edit products/categories here)
│   ├── hooks/
│   │   ├── usePageMeta.ts    # Per-page title/meta/canonical updates
│   │   └── useScrollReveal.ts
│   ├── pages/                # Route pages (Home, Shop, Category, Product, Cart, Checkout, ...)
│   ├── styles/
│   │   ├── tokens.css        # Design tokens (colours, type, spacing)
│   │   └── globals.css       # Global styles + component styles
│   ├── types/
│   │   └── index.ts          # Shared TypeScript types
│   ├── utils/
│   │   ├── currency.ts       # NGN formatting
│   │   └── whatsapp.ts       # WhatsApp message builder + wa.me URL
│   ├── App.tsx               # Routes
│   ├── main.tsx              # Entry point
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── QA-REPORT.md
└── README.md
```

---

## Setup & local development

### Prerequisites
- **Node.js 18+** (Node 20 LTS recommended)
- npm (comes with Node)

### Install
```bash
npm install
```

### Run locally (development)
```bash
npm run dev
```
This starts Vite on `http://localhost:4173` (configured to bind to `0.0.0.0` for easy preview).

### Build for production
```bash
npm run build
```
The production build is output to `dist/`.

### Preview the production build locally
```bash
npm run preview
```

### Type check
```bash
npm run lint
```

---

## Deployment

The app is a static SPA build (Vite) and is compatible with **Cloudflare Pages** and **Netlify**.

### Netlify
1. Push the project to a Git repository (GitHub/GitLab/Bitbucket) **or** use Netlify manual deploy.
2. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. SPA routing: `public/_redirects` is included and will be copied into `dist/` automatically. It contains:
   ```
   /*    /index.html   200
   ```
   This ensures deep links like `/product/hydra-dew-serum` work on refresh.

### Cloudflare Pages
1. Create a new Pages project and connect your repo (or direct upload).
2. Build settings:
   - **Framework preset:** Vite (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. SPA routing: the included `public/_redirects` file is also supported by Cloudflare Pages for SPA fallback. (Alternatively you can configure a Pages "Single-page application" fallback in the dashboard.)

### After deployment
- Update the canonical/OG URL in `src/config/brand.ts` (`brand.siteUrl`) to your real domain.
- Update `public/robots.txt` sitemap URL if you add a sitemap.
- Replace the placeholder WhatsApp number (see below).

---

## How to change the WhatsApp number

**File:** `src/config/brand.ts`

```ts
export const contact = {
  // WhatsApp number in international format, digits only (no +, no spaces).
  // Example for Nigeria: 2348012345678
  whatsappNumber: '2348000000000', // <-- REPLACE THIS
  phoneDisplay: '+234 800 000 0000', // <-- display version shown on the site
  // ...
};
```

- `whatsappNumber` is used to build the `https://wa.me/<number>?text=...` checkout link.
- Use **international format with no `+`, spaces, or dashes** (digits only).
- Also update `phoneDisplay` so the number shown in the footer/contact page matches.

The checkout page shows a reminder when the placeholder number is still in use.

---

## How to edit products

**File:** `src/data/products.ts`

This file contains:
- `categories` — the 6 category tiles/definitions
- `skinConcerns` — concern filters used on the homepage and shop
- `products` — the full product catalogue (array)

### Add or edit a product
Each product follows this shape:

```ts
{
  id: 'ns-cln-001',                 // unique ID
  slug: 'gentle-cloud-cleanser',    // URL slug (unique)
  name: 'Gentle Cloud Cleanser',
  price: 14500,                     // NGN (number)
  originalPrice: 16000,             // optional (shows strike-through)
  currency: 'NGN',
  category: 'cleansers',            // must match a category slug
  categoryLabel: 'Cleansers',
  tagline: 'Short one-line description shown on cards.',
  description: 'Longer product description...',
  size: '150 ml',
  images: [                         // 1+ images (first is the main image)
    'https://.../image-1.jpg',
    'https://.../image-2.jpg',
  ],
  keyIngredients: ['Glycerin', 'Green Tea Extract'],
  benefits: ['Gently cleanses without stripping'],
  skinTypes: ['normal', 'dry', 'sensitive'],
  concerns: ['dryness', 'dehydrated-skin'],
  howToUse: 'Apply 2–3 pumps...',
  precaution: 'For external use only...', // optional
  variants: [                       // optional
    { name: 'Size', options: ['100 ml', '150 ml'] }
  ],
  inStock: true,
  featured: true,                   // appears in "Featured products" on home
  collections: ['morning-essentials', 'daily-hydration'] // used by routine cards
}
```

### Tips
- **Prices** are numbers in NGN (no symbols). The UI formats them as `₦14,500`.
- **Slugs** must be unique (they become the product URL).
- **Category** must be one of: `cleansers`, `serums`, `moisturisers`, `sunscreens`, `toners`, `body-care`.
- **Concerns** must be from: `dryness`, `uneven-tone`, `dullness`, `excess-oil`, `blemish-prone`, `dehydrated-skin`.
- **featured: true** controls which products appear in the homepage "Featured products" section.
- The cart and WhatsApp checkout read directly from this data.

---

## How to replace images

The storefront uses image URLs (Unsplash demo images) so it works out of the box. You can replace them with your own product photography.

### Option A — Use hosted image URLs (quickest)
Replace the `src` URLs in:
- `src/config/brand.ts` (hero, promo banner, brand story images)
- `src/data/products.ts` (category images and product `images[]`)

### Option B — Use local images (recommended for production)
1. Add your images to `public/images/` (create folders as you like), for example:
   ```text
   public/
     images/
       hero.jpg
       categories/
         cleansers.jpg
       products/
         gentle-cloud-cleanser-1.jpg
   ```
2. Reference them with absolute paths from the public root:
   ```ts
   image: { src: '/images/hero.jpg', alt: '...' }
   // or in products:
   images: ['/images/products/gentle-cloud-cleanser-1.jpg']
   ```

### Image recommendations
- **Hero:** ~1800 × 2200 px (portrait), high quality editorial/campaign photo
- **Category tiles:** ~900 × 1200 px (portrait 3:4)
- **Product images:** ~1200 × 1500 px (portrait 4:5), consistent aspect ratio across products
- **Brand story / promo:** landscape or portrait depending on placement (see current config for aspect guidance)
- Use compressed images (WebP/JPEG) for performance
- Keep `alt` text meaningful and product-specific

---

## Customising brand content

Most editable content lives in **`src/config/brand.ts`**:
- Brand name, tagline, site URL
- WhatsApp number & contact details
- Social links
- Announcement bar message
- Hero copy and images
- Promo banner
- Brand story teaser
- Newsletter settings
- Navigation labels/links
- SEO defaults

Design tokens (colours, fonts) are in **`src/styles/tokens.css`**.

---

## WhatsApp checkout (how it works)

1. Customer adds products to cart
2. Customer proceeds to checkout and enters their details (name required)
3. Customer clicks **"Place Order via WhatsApp"**
4. The site generates a pre-filled order message (items, quantities, sizes, prices, subtotal, notes)
5. A `https://wa.me/<number>?text=...` link opens WhatsApp with the message
6. **The vendor confirms availability, delivery, and final total manually in WhatsApp**

> No online payment is collected by the site. Orders are not automatically confirmed.

---

## Notes / limitations

See `QA-REPORT.md` for the test checklist and known limitations.
