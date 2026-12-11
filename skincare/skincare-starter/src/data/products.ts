import type { CategoryInfo, Product, SkinConcernInfo } from '../types';
import { getProductSnapshot } from '../lib/snapshot';

/**
 * NÉRIA SKIN — Catalogue taxonomy & product helpers
 * -------------------------------------------------
 * Products are no longer written here. They load at boot from Supabase
 * (`public.store_products`, scoped to the store whose slug lives in
 * `config/store-config.ts`) inside `lib/catalogue.tsx`, which writes the
 * result into the runtime snapshot these helpers read from.
 *
 * What stays in this file is the editorial taxonomy: category definitions
 * (label, description, hero image) and skin-concern definitions, plus the
 * small query helpers pages use.
 *
 * CATEGORY MATCHING: a product row's `category` text is matched case- and
 * dash-insensitively against the slugs and names below (so "Cleansers",
 * "cleansers" and "Cleansing" all resolve). Anything unrecognised still
 * renders, labelled as given in the database.
 */

export const categories: CategoryInfo[] = [
  {
    slug: 'cleansers',
    name: 'Cleansers',
    description: 'Gentle beginnings for every ritual. Cleanse without stripping.',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=900&h=1200&fit=crop&auto=format&q=80',
  },
  {
    slug: 'serums',
    name: 'Serums',
    description: 'Concentrated formulas designed to target your skin goals.',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&h=1200&fit=crop&auto=format&q=80',
  },
  {
    slug: 'moisturisers',
    name: 'Moisturisers',
    description: 'Comforting hydration that leaves skin soft and supple.',
    image:
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=900&h=1200&fit=crop&auto=format&q=80',
  },
  {
    slug: 'sunscreens',
    name: 'Sunscreens',
    description: 'Daily protection, beautifully light. The essential final step.',
    image:
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=900&h=1200&fit=crop&auto=format&q=80',
  },
  {
    slug: 'toners',
    name: 'Toners',
    description: 'A refreshing layer that preps skin for what comes next.',
    image:
      'https://images.unsplash.com/photo-1531895861208-8504b98fe814?w=900&h=1200&fit=crop&auto=format&q=80',
  },
  {
    slug: 'body-care',
    name: 'Body Care',
    description: 'Extend your ritual beyond the face with nourishing body essentials.',
    image:
      'https://images.unsplash.com/photo-1552046122-03184de85e08?w=900&h=1200&fit=crop&auto=format&q=80',
  },
];

export const skinConcerns: SkinConcernInfo[] = [
  {
    slug: 'dryness',
    name: 'Dryness',
    description: 'Comforting formulas that help replenish and soften dry-feeling skin.',
  },
  {
    slug: 'uneven-tone',
    name: 'Uneven-looking tone',
    description: 'Products chosen to support a brighter, more even-looking complexion.',
  },
  {
    slug: 'dullness',
    name: 'Dullness',
    description: 'Reviving picks that help skin look fresher and more radiant.',
  },
  {
    slug: 'excess-oil',
    name: 'Excess oil',
    description: 'Lightweight, balancing options for skin that feels oily through the day.',
  },
  {
    slug: 'blemish-prone',
    name: 'Blemish-prone skin',
    description: 'Gentle, clarifying choices for skin that is prone to breakouts.',
  },
  {
    slug: 'dehydrated-skin',
    name: 'Dehydrated skin',
    description: 'Hydration-focused layers for skin that feels tight or thirsty.',
  },
];

/* ────────────────────────────────────────────────────────────────
 * Queries over the live catalogue snapshot
 * ──────────────────────────────────────────────────────────────── */

export const getAllProducts = (): Product[] => getProductSnapshot();

export const getProductBySlug = (slug: string): Product | undefined =>
  getProductSnapshot().find((p) => p.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  getProductSnapshot().find((p) => p.id === id);

export const getProductsByCategory = (slug: string): Product[] =>
  getProductSnapshot().filter((p) => p.category === slug);

export const getFeaturedProducts = (limit = 4): Product[] =>
  getProductSnapshot().slice(0, limit);

export const getProductsByConcern = (concern: string): Product[] =>
  getProductSnapshot().filter((p) => p.concerns.includes(concern as never));

export const getProductsByCollection = (collection: string): Product[] =>
  getProductSnapshot().filter((p) => p.collections.includes(collection));

export const getCategoryBySlug = (slug: string): CategoryInfo | undefined =>
  categories.find((c) => c.slug === slug);

export const getRelatedProducts = (product: Product, limit = 4): Product[] => {
  const all = getProductSnapshot().filter((p) => p.id !== product.id);
  const sameCategory = all.filter((p) => p.category === product.category);
  const rest = all.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
};

