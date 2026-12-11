import type { Product } from '../types';

/**
 * Runtime product snapshot.
 *
 * The storefront used to ship a hardcoded catalogue. Products now come from
 * Supabase (public.store_products) at boot; the catalogue provider writes them
 * here so the synchronous helpers in `data/products.ts` keep working for pages,
 * search and related-product rules without threading a hook everywhere.
 *
 * Staying a module-level snapshot also means no import cycle between the data
 * helpers and the provider that fills them.
 */
let snapshot: Product[] = [];

export const setProductSnapshot = (products: Product[]): void => {
  snapshot = products;
};

export const getProductSnapshot = (): Product[] => snapshot;
