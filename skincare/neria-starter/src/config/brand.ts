/**
 * NÉRIA SKIN — Central Brand & Storefront Configuration
 * ------------------------------------------------------
 * Edit this file to update brand details, contact information,
 * hero content, promotional messages, navigation, and social links.
 * Changes here propagate across the entire storefront.
 */

export const brand = {
  name: 'NÉRIA SKIN',
  legalName: 'NÉRIA SKIN',
  tagline: 'Premium contemporary skincare',
  shortDescription:
    'Thoughtfully selected skincare essentials for a routine that feels as good as it looks.',
  longDescription:
    'NÉRIA SKIN is a premium contemporary skincare destination offering thoughtfully selected essentials for everyday rituals. We believe caring for your skin should feel calm, considered, and beautifully personal.',
  /** Canonical site URL (used for SEO metadata). Update when deploying. */
  siteUrl: 'https://neriaskin.com',
  /** Locale / currency */
  currency: 'NGN' as const,
  currencySymbol: '₦',
  locale: 'en-NG',
};

export const contact = {
  /**
   * WhatsApp number in international format, digits only (no +, no spaces).
   * REPLACE THIS with the real vendor WhatsApp number before going live.
   * Example for a Nigerian number: 2348012345678
   */
  whatsappNumber: '2348000000000',
  /** Display-friendly phone number shown on the site */
  phoneDisplay: '+234 800 000 0000',
  email: 'hello@neriaskin.com',
  address: 'Lagos, Nigeria',
  /** Business hours shown on contact page */
  hours: 'Monday – Saturday, 9:00 AM – 6:00 PM (WAT)',
  /** Short note shown near WhatsApp CTA */
  whatsappNote: 'Orders are confirmed manually via WhatsApp during business hours.',
};

export const social = {
  instagram: 'https://www.instagram.com/neriaskin',
  facebook: 'https://www.facebook.com/neriaskin',
  x: 'https://x.com/neriaskin',
  tiktok: 'https://www.tiktok.com/@neriaskin',
};

export const announcement = {
  /** Set to false to hide the announcement bar entirely */
  enabled: true,
  message: 'Discover the latest skincare essentials for your daily ritual.',
  /** Optional small link shown after the message */
  linkLabel: 'Shop now',
  linkHref: '/shop',
};

export const hero = {
  eyebrow: 'Your Skin. Your Ritual.',
  headline: 'A Little More Care.\nA Lot More Confidence.',
  subtext:
    'Thoughtfully selected skincare essentials to help you build a routine that feels as good as it looks.',
  primaryCta: { label: 'Explore the Collection', href: '/shop' },
  secondaryCta: { label: 'Discover Your Routine', href: '/#routines' },
  /**
   * Hero image. Use a high-quality editorial skincare photograph.
   * Recommended: at least 1600px wide. Replace with a local path (e.g. '/images/hero.jpg')
   * or a trusted hosted URL.
   */
  image: {
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1800&h=2200&fit=crop&crop=entropy&auto=format&q=80',
    alt: 'A woman gently applying skincare, revealing naturally radiant skin',
  },
  /** Optional secondary image used on larger layouts (decorative/detail). */
  detailImage: {
    src: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&h=1100&fit=crop&auto=format&q=80',
    alt: 'Premium skincare products arranged on a clean surface with natural light',
  },
};

export const promoBanner = {
  enabled: true,
  eyebrow: 'The Everyday Edit',
  heading: 'Build a routine you\'ll look forward to.',
  text: 'From gentle cleansers to daily protection, explore essentials chosen for the way you actually live.',
  ctaLabel: 'Shop the Collection',
  ctaHref: '/shop',
  image: {
    src: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1600&h=1000&fit=crop&auto=format&q=80',
    alt: 'Skincare product texture and botanical elements arranged in a calm, minimal composition',
  },
};

export const brandStory = {
  eyebrow: 'Our Philosophy',
  heading: 'A More Thoughtful Approach to Skincare.',
  paragraphs: [
    'NÉRIA SKIN was created around a simple belief: skincare should feel considered, not complicated. We bring together a curated selection of essentials designed to fit naturally into your daily routine.',
    'Every product in our collection is chosen with care — for how it feels, how it fits, and how it supports the quiet confidence that comes from looking after yourself well.',
  ],
  ctaLabel: 'Read Our Story',
  ctaHref: '/our-story',
  image: {
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=1500&fit=crop&auto=format&q=80',
    alt: 'A woman enjoying a calm skincare moment with naturally radiant skin',
  },
};

export const newsletter = {
  eyebrow: 'Stay in Touch',
  heading: 'A little care, in your inbox.',
  text: 'Be the first to hear about new arrivals, curated edits, and skincare notes from NÉRIA SKIN.',
  /**
   * Newsletter mode:
   * - 'mailto' opens the user's email client with a pre-filled subscription request (works without a backend).
   * - 'disabled' hides the form and shows a contact prompt instead.
   * To connect a real provider (e.g. Mailchimp, ConvertKit), replace the form handler
   * in src/components/home/Newsletter.tsx.
   */
  mode: 'mailto' as 'mailto' | 'disabled',
  recipientEmail: 'hello@neriaskin.com',
  successNote: 'Your email app will open to confirm your subscription request.',
  privacyNote: 'No spam, ever. Just thoughtful skincare notes.',
};

export const seo = {
  defaultTitle: 'NÉRIA SKIN — Premium Skincare Essentials',
  titleTemplate: '%s | NÉRIA SKIN',
  defaultDescription:
    'Discover thoughtfully selected skincare essentials at NÉRIA SKIN. Shop cleansers, serums, moisturisers, sunscreens and more — curated for your daily ritual.',
  defaultOgImage:
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200&h=630&fit=crop&auto=format&q=80',
};

export const navigation = {
  main: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Categories', href: '/#categories' },
    { label: 'Our Story', href: '/our-story' },
    { label: 'Contact', href: '/contact' },
  ],
  footerShop: [
    { label: 'Shop All', href: '/shop' },
    { label: 'Cleansers', href: '/category/cleansers' },
    { label: 'Serums', href: '/category/serums' },
    { label: 'Moisturisers', href: '/category/moisturisers' },
    { label: 'Sunscreens', href: '/category/sunscreens' },
    { label: 'Toners', href: '/category/toners' },
    { label: 'Body Care', href: '/category/body-care' },
  ],
  footerInfo: [
    { label: 'Our Story', href: '/our-story' },
    { label: 'Contact', href: '/contact' },
    { label: 'Delivery & Returns', href: '/policies/delivery-returns' },
    { label: 'Privacy Policy', href: '/policies/privacy' },
    { label: 'Terms & Conditions', href: '/policies/terms' },
  ],
};

export const freeShippingNote = 'Complimentary product guidance available via WhatsApp.';
