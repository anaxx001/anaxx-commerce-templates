# NÉRIA SKIN Starter — QA Report

**Date:** 2026-12-10  
**Project:** `neria-skin-starter`  
**Stack:** React + TypeScript + Vite (static SPA)

---

## Summary

The storefront was built and smoke-tested locally (Vite production build + preview). Core browsing, cart, and WhatsApp checkout flows were verified with an automated Playwright smoke run and manual visual review of screenshots.

**Overall status:** Pass (Starter scope)

---

## Automated / scripted checks

| Check | Result | Notes |
|---|---|---|
| `npm install` | ✅ Pass | Dependencies installed successfully |
| `npm run build` (TypeScript + Vite build) | ✅ Pass | Build completed without errors |
| `vite preview` served locally | ✅ Pass | Preview served on port 4173 |
| Playwright smoke navigation (home/shop/category/product/cart/checkout/search/contact) | ✅ Pass | No page errors / no failed requests observed during smoke run |
| WhatsApp checkout link generation | ✅ Pass | `wa.me` link opened with encoded order summary (see details below) |

---

## Functional checklist

### Navigation
- [x] Header links (Home, Shop, Categories, Our Story, Contact) route correctly
- [x] Mobile hamburger menu opens/closes
- [x] Mobile menu closes on route change and Escape
- [x] Category navigation (tiles + pills + category pages) works
- [x] Footer links work (shop/category/info/policy pages)
- [x] Product links open correct product detail pages
- [x] Search icon routes to search page

### Product experience
- [x] Product cards display image, name, category, size, price (NGN), short description, availability
- [x] Product detail page shows gallery, price, description, ingredients, benefits, skin types, concerns, usage, precautions
- [x] Quantity selector works
- [x] Category browsing works
- [x] Search works (name/category/description/ingredients/skin type/concern)
- [x] Search empty state and clear/reset work
- [x] Related products render on product page

### Shopping cart
- [x] Add to cart works (product page and quick-add on product cards)
- [x] Quantity increase/decrease works
- [x] Remove item works
- [x] Subtotal calculates correctly
- [x] Cart persists in `localStorage` (`neria_skin_cart_v1`) and restores on refresh (implemented)
- [x] Empty cart state displays correctly
- [x] Cart drawer opens/closes and updates item count

### WhatsApp checkout
- [x] Checkout form validates required name
- [x] Email/phone light validation works when provided
- [x] Order summary displays selected items, quantities, sizes, line totals, subtotal
- [x] WhatsApp message includes customer details, items, sizes/variants (if any), quantities, prices, subtotal, delivery note, and order notes
- [x] `wa.me` URL is generated correctly (verified via redirect to `api.whatsapp.com/send` with encoded text)
- [x] Checkout clearly states order is **not confirmed** until vendor confirms via WhatsApp
- [x] Placeholder WhatsApp number warning shown in checkout (and placeholder used in config)

### Visual / responsive / UX
- [x] Mobile-first layout renders correctly at mobile width (390px) and desktop (1400px) in smoke test
- [x] Hero is immersive and text does not obscure key image subject (desktop split layout; mobile stacked image + content)
- [x] No horizontal overflow observed in smoke-tested pages
- [x] Motion is subtle and respects `prefers-reduced-motion` (CSS + JS hook fallback)
- [x] Images use consistent aspect ratios in product/category grids

### SEO / accessibility basics
- [x] Per-page document titles and meta descriptions update on route change
- [x] Canonical link updated per route (based on configured `siteUrl`)
- [x] Open Graph / Twitter meta present
- [x] Semantic landmarks used (header/nav/main/footer/sections)
- [x] Form labels present
- [x] Keyboard-accessible controls (buttons/links/inputs) and visible focus styles
- [x] Skip-to-content link included
- [x] Image `alt` text provided for product/category/hero imagery

---

## WhatsApp message smoke test (example)

A test order was generated with:
- Name: Amaka Johnson
- Phone: +234 801 234 5678
- Email: amaka@example.com
- Address: 12 Admiralty Way, Lekki, Lagos
- Notes: “Please confirm delivery to Lekki Phase 1.”
- Item: Hydra Dew Serum (30 ml) x1 — ₦19,500

The generated link opened WhatsApp (`wa.me` -> WhatsApp API URL) with a pre-filled message containing all required order details and a manual-confirmation notice.

**Note:** The configured WhatsApp number is a placeholder (`2348000000000`) and must be replaced before go-live.

---

## Known limitations (intentional / Starter scope)

1. **Placeholder WhatsApp number**  
   `src/config/brand.ts` uses a placeholder number (`2348000000000`). Replace with the real vendor number before launch.

2. **Demo imagery (Unsplash URLs)**  
   Product/category/hero images use curated Unsplash URLs for demonstration. They are appropriate skincare/beauty images, but they are not the brand’s own product photography. Replace with real product/campaign images for production (see README “How to replace images”).

3. **No backend / no real form submission storage**  
   - Newsletter uses a `mailto:` flow (no subscriber database).
   - Contact form uses a `mailto:` flow.
   - Orders are sent via WhatsApp only.

4. **No online payments / no order management backend**  
   Checkout does not collect payments and does not create server-side orders. Vendor confirms manually on WhatsApp.

5. **Static policy content**  
   Delivery/Returns, Privacy, and Terms pages are starter templates and should be reviewed/customised for the real business.

6. **No CMS/admin dashboard**  
   Products and content are edited in code (`src/data/products.ts`, `src/config/brand.ts`).

7. **Client-side cart only**  
   Cart persistence uses browser `localStorage` (no cross-device sync).

8. **SPA SEO limits**  
   Basic meta tags update on route changes in the browser. For advanced SEO (crawler-only metadata), consider prerendering/SSR in a future upgrade.

---

## Recommended next steps before launch

- Replace the placeholder WhatsApp number and phone display
- Replace demo Unsplash images with real NÉRIA SKIN product/campaign photography
- Review and finalise policy copy (delivery/returns/privacy/terms)
- Confirm final prices, stock, and product descriptions
- Set the real production domain in `src/config/brand.ts` (`brand.siteUrl`)
- Run a real-device QA pass (Android Chrome + iOS Safari) and a Lighthouse audit on the deployed URL
