import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { storeConfig, supabaseConfig } from '../config/store-config';
import { categories } from '../data/products';
import type { CategorySlug, Product, SkinConcern } from '../types';
import { setProductSnapshot } from './snapshot';

/* ────────────────────────────────────────────────────────────────
 * Row shapes exactly as public.store_products returns them.
 * ──────────────────────────────────────────────────────────────── */
interface StoreRow {
  id: string;
  slug?: string;
}

interface ProductRow {
  id: string;
  name: string;
  description: string | null;
  price: number | string | null;
  price_was: number | string | null;
  currency: string | null;
  category: string | null;
  image_url: string | null;
  images: string[] | null;
  stock_status: string | null;
  is_visible: boolean | null;
  sort_order: number | null;
}

export type CatalogueStatus = 'loading' | 'ready' | 'error';

interface CatalogueState {
  products: Product[];
  status: CatalogueStatus;
  error: string | null;
  reload: () => void;
  lastUpdated: number | null;
}

const CatalogueContext = createContext<CatalogueState>({
  products: [],
  status: 'loading',
  error: null,
  reload: () => {},
  lastUpdated: null,
});

/* ────────────────────────────────────────────────────────────────
 * Mapping helpers: database row → storefront Product
 * ──────────────────────────────────────────────────────────────── */

const toNumber = (value: number | string | null | undefined): number | undefined => {
  if (value === null || value === undefined || value === '') return undefined;
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : undefined;
};

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Editorial taxonomy for the template: a category implies the skin concerns
 * it is normally bought for. store_products has no concerns column, so this
 * keeps the concern filters and the homepage "shop by concern" band honest
 * without inventing per-product claims.
 */
const CATEGORY_CONCERNS: Record<string, SkinConcern[]> = {
  cleansers: ['excess-oil', 'blemish-prone'],
  serums: ['dullness', 'uneven-tone'],
  moisturisers: ['dryness', 'dehydrated-skin'],
  sunscreens: ['uneven-tone', 'dullness'],
  toners: ['excess-oil', 'dehydrated-skin'],
  'body-care': ['dryness'],
};

const resolveCategory = (raw: string | null): { slug: CategorySlug; label: string } => {
  const value = (raw || '').trim();
  if (!value) return { slug: 'cleansers', label: 'Cleansers' };

  const key = slugify(value);
  const match = categories.find((c) => c.slug === key || slugify(c.name) === key);
  if (match) return { slug: match.slug, label: match.name };

  // Unknown category text still renders: label it as given, route by its slug.
  const label = value.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  return { slug: key as CategorySlug, label };
};

const STOCK_LABELS: Record<string, string> = {
  in_stock: 'In stock',
  low_stock: 'Low stock',
  out_of_stock: 'Out of stock',
  sold_out: 'Sold out',
  preorder: 'Pre-order',
};

const firstSentence = (text: string, max = 120): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const cut = clean.match(/^.*?[.!?](\s|$)/);
  const sentence = (cut ? cut[0] : clean).trim();
  return sentence.length > max ? `${sentence.slice(0, max - 1).trimEnd()}…` : sentence;
};

const mapRow = (row: ProductRow): Product => {
  const { slug: category, label } = resolveCategory(row.category);
  const description = (row.description || '').trim();
  const gallery = [row.image_url, ...(Array.isArray(row.images) ? row.images : [])]
    .filter((img): img is string => typeof img === 'string' && img.trim().length > 0)
    .filter((img, index, all) => all.indexOf(img) === index);

  const stockStatus = (row.stock_status || 'in_stock').toLowerCase();
  const stockLabel = STOCK_LABELS[stockStatus] || 'In stock';

  return {
    id: row.id,
    slug: slugify(row.name) || row.id,
    name: row.name,
    price: toNumber(row.price) ?? 0,
    originalPrice: toNumber(row.price_was),
    currency: 'NGN',
    category,
    categoryLabel: label,
    tagline: firstSentence(description),
    description: description || firstSentence(description),
    size: '',
    images: gallery,
    keyIngredients: [],
    benefits: [],
    skinTypes: [],
    concerns: CATEGORY_CONCERNS[category] ?? [],
    howToUse: '',
    variants: [],
    inStock: stockStatus !== 'out_of_stock' && stockStatus !== 'sold_out',
    featured: false,
    collections: [],
    stockStatus,
    stockLabel,
  };
};

const bySortThenName = (a: ProductRow, b: ProductRow): number => {
  const order = (a.sort_order ?? 0) - (b.sort_order ?? 0);
  if (order !== 0) return order;
  return (a.name || '').localeCompare(b.name || '', storeConfig.locale);
};

/* ────────────────────────────────────────────────────────────────
 * Fetch layer
 * ──────────────────────────────────────────────────────────────── */

const REST = `${supabaseConfig.url}/rest/v1`;
const HEADERS = {
  apikey: supabaseConfig.anonKey,
  Authorization: `Bearer ${supabaseConfig.anonKey}`,
  Accept: 'application/json',
};

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(`${REST}${path}`, { headers: HEADERS, signal });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Supabase ${res.status} ${res.statusText}${body ? `: ${body.slice(0, 160)}` : ''}`);
  }
  return (await res.json()) as T;
}

async function fetchCatalogue(signal: AbortSignal): Promise<Product[]> {
  const slug = encodeURIComponent(storeConfig.slug);
  const stores = await getJson<StoreRow[]>(
    `/stores?select=id,slug&slug=eq.${slug}&status=eq.live&limit=1`,
    signal
  );

  const store = stores[0];
  if (!store) {
    throw new Error(
      `No live store is registered for the slug "${storeConfig.slug}". Check public.stores.`
    );
  }

  const select = [
    'id',
    'name',
    'description',
    'price',
    'price_was',
    'currency',
    'category',
    'image_url',
    'images',
    'stock_status',
    'is_visible',
    'sort_order',
  ].join(',');

  const rows = await getJson<ProductRow[]>(
    `/store_products?select=${select}&store_id=eq.${store.id}&is_visible=eq.true` +
      '&order=sort_order.asc.nullslast,name.asc',
    signal
  );

  return [...rows].sort(bySortThenName).map(mapRow);
}

/* ────────────────────────────────────────────────────────────────
 * Provider
 * ──────────────────────────────────────────────────────────────── */

const TIMEOUT_MS = 15000;

export function CatalogueProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<CatalogueStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const inFlight = useRef<AbortController | null>(null);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    setStatus('loading');
    setError(null);

    fetchCatalogue(controller.signal)
      .then((list) => {
        if (controller.signal.aborted) return;
        setProducts(list);
        setProductSnapshot(list);
        setStatus('ready');
        setLastUpdated(Date.now());
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.name === 'AbortError'
              ? 'The product feed took too long to respond.'
              : err.message
            : 'The product feed could not be reached.';
        setError(message);
        setStatus('error');
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  const value = useMemo<CatalogueState>(
    () => ({ products, status, error, reload, lastUpdated }),
    [products, status, error, reload, lastUpdated]
  );

  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>;
}

export function useCatalogue(): CatalogueState {
  return useContext(CatalogueContext);
}

/** Bucket products by category, one entry per category, in catalogue order. */
export interface CategoryGroup {
  slug: CategorySlug;
  label: string;
  products: Product[];
}

export function groupByCategory(products: Product[]): CategoryGroup[] {
  const groups = new Map<string, CategoryGroup>();
  products.forEach((product) => {
    const key = product.category;
    const existing = groups.get(key);
    if (existing) {
      existing.products.push(product);
      return;
    }
    groups.set(key, {
      slug: product.category,
      label: product.categoryLabel,
      products: [product],
    });
  });
  return [...groups.values()];
}
