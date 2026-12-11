export type CategorySlug =
  | 'cleansers'
  | 'serums'
  | 'moisturisers'
  | 'sunscreens'
  | 'toners'
  | 'body-care';

export type SkinConcern =
  | 'dryness'
  | 'uneven-tone'
  | 'dullness'
  | 'excess-oil'
  | 'blemish-prone'
  | 'dehydrated-skin';

export type SkinType =
  | 'normal'
  | 'dry'
  | 'oily'
  | 'combination'
  | 'sensitive';

export interface ProductVariant {
  name: string; // e.g. "Size" or "Shade"
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  currency: 'NGN';
  category: CategorySlug;
  categoryLabel: string;
  tagline: string;
  description: string;
  size: string;
  images: string[];
  keyIngredients: string[];
  benefits: string[];
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  howToUse: string;
  precaution?: string;
  variants?: ProductVariant[];
  inStock: boolean;
  /** Raw store_products.stock_status, e.g. in_stock | low_stock | out_of_stock */
  stockStatus?: string;
  /** Human label for the stock state, e.g. "In stock" */
  stockLabel?: string;
  featured: boolean;
  collections: string[]; // e.g. ['morning-essentials', 'new-arrivals']
}

export interface CartItem {
  lineId: string; // unique per product+variant combo
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  selectedOptions?: Record<string, string>; // variant name -> chosen option
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  notes: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface SkinConcernInfo {
  slug: SkinConcern;
  name: string;
  description: string;
}
