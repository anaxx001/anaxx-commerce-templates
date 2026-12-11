/**
 * ─────────────────────────────────────────────────────────────
 * STORE CONFIG — the only file you edit per customer.
 * ─────────────────────────────────────────────────────────────
 * Everything that makes this storefront "this store" lives here:
 * identity, WhatsApp number, currency, palette, logo, and the
 * Supabase link. Nothing else in the codebase should hardcode a
 * store-specific value.
 */

export const storeConfig = {
  /** Must match public.stores.slug exactly. */
  slug: 'neria-skin-starter',

  /** Display identity. */
  name: 'NÉRIA SKIN',
  legalName: 'NÉRIA SKIN',
  wordmark: 'NÉRIA',
  wordmarkAccent: 'SKIN',
  tagline: 'Premium contemporary skincare',
  shortDescription:
    'Thoughtfully selected skincare essentials for a routine that feels as good as it looks.',
  description:
    'NÉRIA SKIN is a premium contemporary skincare destination offering thoughtfully selected essentials for everyday rituals.',

  /** Canonical site URL (used for SEO metadata). */
  siteUrl: 'https://neria-skin-starter.pages.dev',

  /** Logo: path under /public, or '' to fall back to the text wordmark. */
  logo: '/favicon.svg',
  logoAlt: 'NÉRIA SKIN',
  logoWidth: 36,
  logoHeight: 36,

  /**
   * WhatsApp ordering number, international format, digits only.
   * No "+", no spaces, no leading zero.
   */
  whatsappNumber: '2347036637197',
  whatsappDisplay: '+234 703 663 7197',
  whatsappNote: 'Orders are confirmed manually via WhatsApp during business hours.',

  /** Money. */
  currency: 'NGN',
  currencySymbol: '₦',
  locale: 'en-NG',

  /** Contact details shown on the contact page. */
  email: 'hello@neriaskin.com',
  address: 'Lagos, Nigeria',
  hours: 'Monday – Saturday, 9:00 AM – 6:00 PM (WAT)',

  social: {
    instagram: 'https://www.instagram.com/neriaskin',
    facebook: 'https://www.facebook.com/neriaskin',
    x: 'https://x.com/neriaskin',
    tiktok: 'https://www.tiktok.com/@neriaskin',
  },

  /**
   * Palette tokens. These are written onto :root as CSS custom
   * properties at boot, so the whole design follows this object.
   * Forest / ivory / beige is the original NÉRIA identity.
   */
  palette: {
    forest: '#193D32',
    forestDeep: '#102B23',
    forestSoft: '#234a3d',
    ivory: '#F8F6F0',
    ivoryWarm: '#F3F0E8',
    beige: '#EAE5D9',
    sage: '#B8C4B1',
    sageLight: '#D5DDD1',
    charcoal: '#292D29',
    charcoalSoft: '#4A4E4A',
    champagne: '#C5AD7A',
    champagneMuted: '#D4C6A3',
    white: '#FFFFFF',
    line: '#DDD8CC',
    lineLight: '#E8E4D9',
  },
} as const;

/**
 * Supabase project. The anon/publishable key is safe to ship:
 * Row Level Security is what protects the data, not secrecy.
 * Public reads allowed by RLS: stores where status = 'live',
 * and visible products belonging to those stores.
 */
export const supabaseConfig = {
  url: 'https://rartqeehwlaonuwibrzf.supabase.co',
  anonKey: 'sb_publishable_F5knW-qKqBUis1Rr1sh-Fw_ZMGiF0YS',
} as const;

/**
 * Write the palette onto :root as CSS custom properties so tokens.css
 * defaults are overridden at boot by this single source of truth.
 */
export function applyPalette(): void {
  if (typeof document === 'undefined') return;
  const map: Record<string, string> = {
    forest: '--forest',
    forestDeep: '--forest-deep',
    forestSoft: '--forest-soft',
    ivory: '--ivory',
    ivoryWarm: '--ivory-warm',
    beige: '--beige',
    sage: '--sage',
    sageLight: '--sage-light',
    charcoal: '--charcoal',
    charcoalSoft: '--charcoal-soft',
    champagne: '--champagne',
    champagneMuted: '--champagne-muted',
    white: '--white',
    line: '--line',
    lineLight: '--line-light',
  };
  const root = document.documentElement;
  Object.entries(storeConfig.palette).forEach(([key, value]) => {
    const cssVar = map[key];
    if (cssVar) root.style.setProperty(cssVar, value);
  });
}

export type StoreConfig = typeof storeConfig;
