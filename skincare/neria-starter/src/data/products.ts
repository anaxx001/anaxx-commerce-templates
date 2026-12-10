import type { Product, CategoryInfo, SkinConcernInfo } from '../types';

/**
 * NÉRIA SKIN — Product Catalogue
 * -------------------------------
 * This file is the single source of truth for all products, categories,
 * and skin-concern definitions. Edit here to add, remove, or update products.
 *
 * IMAGE NOTES:
 * - Images use curated Unsplash URLs for demonstration. Replace with your own
 *   product photography for production (local paths like '/images/products/...' or hosted URLs).
 * - Recommended product image size: 1200 x 1500px (4:5 portrait).
 * - Keep images consistent in aspect ratio for a polished grid.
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

export const products: Product[] = [
  // -------------------------
  // CLEANSERS (3)
  // -------------------------
  {
    id: 'ns-cln-001',
    slug: 'gentle-cloud-cleanser',
    name: 'Gentle Cloud Cleanser',
    price: 14500,
    currency: 'NGN',
    category: 'cleansers',
    categoryLabel: 'Cleansers',
    tagline: 'A soft, cushiony cleanse that leaves skin feeling calm.',
    description:
      'A low-lather gel cleanser that lifts away daily buildup without leaving skin feeling tight. Its cloud-like texture glides over the skin, making the first step of your routine feel like a small moment of care. Ideal for morning and evening use.',
    size: '150 ml',
    images: [
      'https://images.unsplash.com/photo-1556227834-09f1de7a7d14?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Glycerin', 'Green Tea Extract', 'Panthenol (Pro-Vitamin B5)', 'Allantoin'],
    benefits: [
      'Gently cleanses without stripping',
      'Leaves skin feeling soft and comfortable',
      'Supports a calm, refreshed complexion',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'sensitive'],
    concerns: ['dryness', 'dehydrated-skin'],
    howToUse:
      'Apply 2–3 pumps to damp skin. Massage gently in circular motions for 60 seconds, then rinse thoroughly with lukewarm water. Use morning and evening.',
    precaution: 'For external use only. Avoid direct contact with eyes. Patch test before first use.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials', 'evening-routine', 'daily-hydration'],
  },
  {
    id: 'ns-cln-002',
    slug: 'soft-melt-cleansing-balm',
    name: 'Soft Melt Cleansing Balm',
    price: 18000,
    originalPrice: 21000,
    currency: 'NGN',
    category: 'cleansers',
    categoryLabel: 'Cleansers',
    tagline: 'A nourishing balm-to-oil cleanse for a luxurious first step.',
    description:
      'This rich cleansing balm melts on contact, dissolving makeup, sunscreen, and the day\'s impurities while cushioning the skin with a silky feel. Rinses clean without a greasy residue, leaving the complexion soft and comfortable.',
    size: '100 ml',
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552693673-1bf958298935?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Sunflower Seed Oil', 'Shea Butter', 'Chamomile Extract', 'Vitamin E'],
    benefits: [
      'Melts away makeup and daily sunscreen',
      'Nourishes while it cleanses',
      'Leaves skin feeling supple, not stripped',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'sensitive'],
    concerns: ['dryness', 'dullness'],
    howToUse:
      'Scoop a small amount onto dry hands and massage over dry face. Add a little water to emulsify, then rinse thoroughly. Follow with a water-based cleanser if desired.',
    precaution: 'For external use only. Avoid direct contact with eyes. Discontinue use if irritation occurs.',
    inStock: true,
    featured: false,
    collections: ['evening-routine'],
  },
  {
    id: 'ns-cln-003',
    slug: 'clarifying-gel-wash',
    name: 'Clarifying Gel Wash',
    price: 12500,
    currency: 'NGN',
    category: 'cleansers',
    categoryLabel: 'Cleansers',
    tagline: 'A refreshing gel wash for skin that craves balance.',
    description:
      'A lightweight clarifying cleanser that helps lift excess oil and impurities while keeping skin feeling fresh. Formulated with gentle exfoliating and balancing ingredients, it\'s a refreshing daily wash for combination and oily-feeling skin.',
    size: '150 ml',
    images: [
      'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1598662972299-5408ddb8a3dc?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Salicylic Acid (BHA)', 'Niacinamide', 'Zinc PCA', 'Aloe Vera'],
    benefits: [
      'Helps cleanse excess oil and buildup',
      'Leaves skin feeling fresh and balanced',
      'Supports a clearer-looking complexion',
    ],
    skinTypes: ['oily', 'combination'],
    concerns: ['excess-oil', 'blemish-prone'],
    howToUse:
      'Massage a small amount onto damp skin, avoiding the eye area. Rinse well with lukewarm water. Use once or twice daily as tolerated.',
    precaution:
      'For external use only. Contains a BHA exfoliant — introduce gradually if new to acids. Use sunscreen during the day. Avoid contact with eyes.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials'],
  },

  // -------------------------
  // SERUMS (3)
  // -------------------------
  {
    id: 'ns-srm-001',
    slug: 'radiance-vitamin-c-serum',
    name: 'Radiance Vitamin C Serum',
    price: 22000,
    currency: 'NGN',
    category: 'serums',
    categoryLabel: 'Serums',
    tagline: 'A daily glow booster for a brighter-looking complexion.',
    description:
      'A silky, fast-absorbing serum formulated with stabilised vitamin C and antioxidant-rich botanicals. Designed to support a more radiant, even-looking complexion and help defend against the dulling effects of daily environmental stressors.',
    size: '30 ml',
    images: [
      'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Vitamin C (Ascorbyl Glucoside)', 'Ferulic Acid', 'Vitamin E', 'Licorice Root Extract'],
    benefits: [
      'Helps brighten the look of dull skin',
      'Supports a more even-looking tone',
      'Provides antioxidant-rich daily care',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'oily'],
    concerns: ['dullness', 'uneven-tone'],
    howToUse:
      'Apply 3–4 drops to clean, dry skin in the morning. Gently press into face and neck, then follow with moisturiser and sunscreen.',
    precaution:
      'For external use only. Patch test before first use. Store away from direct sunlight to preserve potency.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials'],
  },
  {
    id: 'ns-srm-002',
    slug: 'hydra-dew-serum',
    name: 'Hydra Dew Serum',
    price: 19500,
    currency: 'NGN',
    category: 'serums',
    categoryLabel: 'Serums',
    tagline: 'A drink of water for thirsty, tight-feeling skin.',
    description:
      'A lightweight, water-gel serum that floods the skin with layers of hydration. Multi-weight hyaluronic acid and soothing botanicals help skin feel plump, dewy, and comfortably hydrated throughout the day.',
    size: '30 ml',
    images: [
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1629732047847-50219e9c5aef?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Hyaluronic Acid (Multi-weight)', 'Beta-Glucan', 'Aloe Vera', 'Tremella Mushroom Extract'],
    benefits: [
      'Delivers lasting, lightweight hydration',
      'Helps skin feel plump and comfortable',
      'Layers beautifully under moisturiser and makeup',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'oily', 'sensitive'],
    concerns: ['dehydrated-skin', 'dryness', 'dullness'],
    howToUse:
      'Apply 2–3 drops to slightly damp skin after cleansing or toning. Press gently into the skin, then seal with your moisturiser.',
    precaution: 'For external use only. Avoid direct contact with eyes.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials', 'evening-routine', 'daily-hydration'],
  },
  {
    id: 'ns-srm-003',
    slug: 'balance-niacinamide-serum',
    name: 'Balance Niacinamide Serum',
    price: 17500,
    currency: 'NGN',
    category: 'serums',
    categoryLabel: 'Serums',
    tagline: 'A balancing daily serum for calm, refined-looking skin.',
    description:
      'A gentle, everyday serum that helps balance the look of excess oil while supporting a smoother, more even-looking complexion. Niacinamide works alongside zinc and soothing extracts to keep skin feeling comfortable and cared for.',
    size: '30 ml',
    images: [
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Niacinamide (5%)', 'Zinc PCA', 'Centella Asiatica', 'Green Tea Extract'],
    benefits: [
      'Helps balance the look of excess oil',
      'Supports a smoother, more refined-looking texture',
      'Comforts and soothes the feel of stressed skin',
    ],
    skinTypes: ['normal', 'combination', 'oily'],
    concerns: ['excess-oil', 'blemish-prone', 'uneven-tone'],
    howToUse:
      'Apply 2–3 drops to clean skin morning or evening. Follow with moisturiser. Can be used alongside most other serums.',
    precaution: 'For external use only. Patch test before first use. Avoid contact with eyes.',
    inStock: true,
    featured: false,
    collections: ['evening-routine'],
  },

  // -------------------------
  // MOISTURISERS (3)
  // -------------------------
  {
    id: 'ns-mst-001',
    slug: 'daily-comfort-moisturiser',
    name: 'Daily Comfort Moisturiser',
    price: 16500,
    currency: 'NGN',
    category: 'moisturisers',
    categoryLabel: 'Moisturisers',
    tagline: 'Everyday softness in a beautifully light cream.',
    description:
      'A velvety daily moisturiser that wraps skin in lasting comfort without feeling heavy. Its balanced formula softens, smooths, and helps maintain a healthy-looking moisture barrier — the kind of cream you\'ll reach for every single day.',
    size: '50 ml',
    images: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Ceramides', 'Squalane', 'Shea Butter', 'Vitamin E'],
    benefits: [
      'Provides comfortable daily hydration',
      'Helps support the skin\'s moisture barrier',
      'Leaves skin feeling soft and smooth',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'sensitive'],
    concerns: ['dryness', 'dehydrated-skin'],
    howToUse:
      'Apply a generous amount to clean face and neck after serum. Massage gently until absorbed. Use morning and evening.',
    precaution: 'For external use only. Patch test before first use.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials', 'evening-routine', 'daily-hydration'],
  },
  {
    id: 'ns-mst-002',
    slug: 'barrier-silk-cream',
    name: 'Barrier Silk Cream',
    price: 21000,
    currency: 'NGN',
    category: 'moisturisers',
    categoryLabel: 'Moisturisers',
    tagline: 'Rich, cocooning comfort for dry-feeling skin.',
    description:
      'A nourishing cream with a silky, cushiony finish designed for skin that needs extra comfort. Packed with barrier-loving ingredients, it helps seal in moisture and leaves dry-feeling skin soft, supple, and beautifully cared for.',
    size: '50 ml',
    images: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Ceramide Complex', 'Peptides', 'Oat Extract', 'Murumuru Butter'],
    benefits: [
      'Deeply comforts dry-feeling skin',
      'Helps reinforce the skin\'s moisture barrier',
      'Leaves a smooth, nourished finish',
    ],
    skinTypes: ['normal', 'dry', 'sensitive'],
    concerns: ['dryness', 'dehydrated-skin'],
    howToUse:
      'Warm a small amount between fingertips and press into clean skin as the final step of your evening routine, or whenever skin needs extra comfort.',
    precaution: 'For external use only. Avoid direct contact with eyes.',
    inStock: true,
    featured: false,
    collections: ['evening-routine', 'daily-hydration'],
  },
  {
    id: 'ns-mst-003',
    slug: 'lightweight-gel-moisturiser',
    name: 'Lightweight Gel Moisturiser',
    price: 15000,
    currency: 'NGN',
    category: 'moisturisers',
    categoryLabel: 'Moisturisers',
    tagline: 'Weightless hydration with a fresh, breathable finish.',
    description:
      'A refreshing gel-cream that delivers hydration without heaviness. It absorbs quickly, leaving a clean, breathable finish that makes it a perfect match for oily and combination skin — or anyone who prefers a lighter touch.',
    size: '50 ml',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Hyaluronic Acid', 'Niacinamide', 'Cucumber Extract', 'Pro-Vitamin B5'],
    benefits: [
      'Hydrates without a heavy or greasy feel',
      'Absorbs quickly for a fresh finish',
      'Helps keep skin feeling balanced through the day',
    ],
    skinTypes: ['normal', 'combination', 'oily'],
    concerns: ['excess-oil', 'dehydrated-skin', 'blemish-prone'],
    howToUse:
      'Apply an even layer to clean skin after serum. Use morning and evening. Works well under sunscreen and makeup.',
    precaution: 'For external use only. Patch test before first use.',
    inStock: true,
    featured: false,
    collections: ['morning-essentials'],
  },

  // -------------------------
  // SUNSCREENS (3)
  // -------------------------
  {
    id: 'ns-spf-001',
    slug: 'invisible-shield-spf-50',
    name: 'Invisible Shield SPF 50',
    price: 18500,
    currency: 'NGN',
    category: 'sunscreens',
    categoryLabel: 'Sunscreens',
    tagline: 'High-protection sunscreen that disappears into skin.',
    description:
      'A lightweight, broad-spectrum SPF 50 sunscreen designed to sit beautifully under makeup with no heavy white cast. The comfortable, non-greasy finish makes daily sun protection feel effortless — the step your future skin will thank you for.',
    size: '60 ml',
    images: [
      'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Broad-spectrum UV filters', 'Niacinamide', 'Hyaluronic Acid', 'Vitamin E'],
    benefits: [
      'Broad-spectrum SPF 50 daily protection',
      'Lightweight, comfortable finish with no heavy cast',
      'Layers well under makeup',
    ],
    skinTypes: ['normal', 'combination', 'oily', 'dry'],
    concerns: ['uneven-tone', 'dullness'],
    howToUse:
      'Apply generously as the last step of your morning routine, 15 minutes before sun exposure. Reapply every 2 hours when outdoors, and after sweating or towel drying.',
    precaution:
      'For external use only. Avoid contact with eyes. Sun protection is one part of a sun-safe routine; limit prolonged sun exposure.',
    inStock: true,
    featured: true,
    collections: ['morning-essentials', 'sun-protection-essentials'],
  },
  {
    id: 'ns-spf-002',
    slug: 'glow-guard-spf-30',
    name: 'Glow Guard SPF 30',
    price: 15500,
    currency: 'NGN',
    category: 'sunscreens',
    categoryLabel: 'Sunscreens',
    tagline: 'Everyday SPF with a soft, natural glow.',
    description:
      'A moisturising SPF 30 that protects and leaves skin looking naturally luminous. Its creamy, blendable texture makes it an easy everyday choice for those who want sun protection with a healthy-looking finish.',
    size: '60 ml',
    images: [
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1567721913486-6585f069b332?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Broad-spectrum UV filters', 'Vitamin C', 'Glycerin', 'Tocopherol'],
    benefits: [
      'Broad-spectrum SPF 30 daily protection',
      'Leaves a soft, natural-looking glow',
      'Comfortable, moisturising wear',
    ],
    skinTypes: ['normal', 'dry', 'combination'],
    concerns: ['dullness', 'dryness', 'uneven-tone'],
    howToUse:
      'Apply evenly to face and neck as the final step of your morning routine. Reapply during the day when spending extended time outdoors.',
    precaution: 'For external use only. Avoid contact with eyes. Reapply as needed for continued protection.',
    inStock: true,
    featured: false,
    collections: ['morning-essentials', 'sun-protection-essentials'],
  },
  {
    id: 'ns-spf-003',
    slug: 'mineral-veil-spf-50',
    name: 'Mineral Veil SPF 50',
    price: 20000,
    currency: 'NGN',
    category: 'sunscreens',
    categoryLabel: 'Sunscreens',
    tagline: 'Gentle mineral protection with a smooth, calming finish.',
    description:
      'A mineral-based SPF 50 formulated for those who prefer a physical sunscreen. Its gentle, calming formula is designed to feel comfortable on sensitive-feeling skin while providing reliable daily broad-spectrum protection.',
    size: '50 ml',
    images: [
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Zinc Oxide', 'Centella Asiatica', 'Allantoin', 'Squalane'],
    benefits: [
      'Mineral broad-spectrum SPF 50 protection',
      'Gentle, comfortable feel for sensitive-feeling skin',
      'Smooth, blendable finish',
    ],
    skinTypes: ['normal', 'dry', 'sensitive', 'combination'],
    concerns: ['uneven-tone', 'dryness'],
    howToUse:
      'Apply generously to face and neck as the last step of your morning routine. Blend evenly. Reapply every 2 hours when exposed to the sun.',
    precaution:
      'For external use only. Avoid contact with eyes. Apply generously for adequate protection.',
    inStock: true,
    featured: false,
    collections: ['sun-protection-essentials'],
  },

  // -------------------------
  // TONERS (2)
  // -------------------------
  {
    id: 'ns-tnr-001',
    slug: 'rose-petal-toning-essence',
    name: 'Rose Petal Toning Essence',
    price: 13500,
    currency: 'NGN',
    category: 'toners',
    categoryLabel: 'Toners',
    tagline: 'A petal-soft essence that preps and comforts the skin.',
    description:
      'A gentle, hydrating toning essence that sweeps away the last traces of cleanser while drenching skin in comforting moisture. The delicate rose-infused formula leaves skin feeling soft, refreshed, and ready for the next step.',
    size: '150 ml',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Rose Water', 'Glycerin', 'Hyaluronic Acid', 'Allantoin'],
    benefits: [
      'Refreshes and preps skin after cleansing',
      'Adds a soft layer of hydration',
      'Leaves skin feeling calm and comfortable',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'sensitive'],
    concerns: ['dryness', 'dehydrated-skin', 'dullness'],
    howToUse:
      'After cleansing, pour a small amount into palms or onto a cotton pad. Gently sweep or press into skin. Follow with serum and moisturiser.',
    precaution: 'For external use only. Avoid direct contact with eyes.',
    inStock: true,
    featured: false,
    collections: ['morning-essentials', 'evening-routine', 'daily-hydration'],
  },
  {
    id: 'ns-tnr-002',
    slug: 'balancing-mist-toner',
    name: 'Balancing Mist Toner',
    price: 11500,
    currency: 'NGN',
    category: 'toners',
    categoryLabel: 'Toners',
    tagline: 'A refreshing mist that resets and rebalances.',
    description:
      'A fine, refreshing mist toner that helps rebalance the feel of skin after cleansing. With witch hazel and niacinamide, it offers a light, clarifying touch that feels especially welcome on warm days or oily-feeling skin.',
    size: '150 ml',
    images: [
      'https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1594125311687-3b1b3eafa9f4?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Witch Hazel Extract', 'Niacinamide', 'Cucumber Water', 'Panthenol'],
    benefits: [
      'Refreshes and helps rebalance the feel of skin',
      'Provides a light, non-sticky hydration boost',
      'Perfect as a midday pick-me-up mist',
    ],
    skinTypes: ['normal', 'combination', 'oily'],
    concerns: ['excess-oil', 'blemish-prone', 'dehydrated-skin'],
    howToUse:
      'Mist onto clean skin from arm\'s length, or apply with a cotton pad. Use after cleansing and whenever skin needs a refreshing lift.',
    precaution: 'For external use only. Avoid spraying directly into eyes.',
    inStock: true,
    featured: false,
    collections: ['morning-essentials'],
  },

  // -------------------------
  // BODY CARE (2)
  // -------------------------
  {
    id: 'ns-bdy-001',
    slug: 'velvet-body-butter',
    name: 'Velvet Body Butter',
    price: 16000,
    currency: 'NGN',
    category: 'body-care',
    categoryLabel: 'Body Care',
    tagline: 'Rich, whipped comfort for beautifully soft skin.',
    description:
      'A decadently whipped body butter that melts into the skin, delivering deep nourishment and a velvety-soft finish. The comforting shea and cocoa blend turns your post-shower routine into a moment worth lingering over.',
    size: '200 ml',
    images: [
      'https://images.unsplash.com/photo-1607006483224-73ce0729e22a?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Shea Butter', 'Cocoa Butter', 'Coconut Oil', 'Vitamin E'],
    benefits: [
      'Deeply nourishes and softens body skin',
      'Leaves a velvety, comfortable finish',
      'Helps relieve the feeling of dryness',
    ],
    skinTypes: ['normal', 'dry', 'combination', 'sensitive'],
    concerns: ['dryness'],
    howToUse:
      'Massage generously onto clean, slightly damp skin after bathing. Focus on dry areas such as elbows, knees, and heels.',
    precaution: 'For external use only. Store in a cool, dry place.',
    inStock: true,
    featured: false,
    collections: ['daily-hydration'],
  },
  {
    id: 'ns-bdy-002',
    slug: 'nourishing-body-oil',
    name: 'Nourishing Body Oil',
    price: 19000,
    currency: 'NGN',
    category: 'body-care',
    categoryLabel: 'Body Care',
    tagline: 'A golden finishing touch for radiant-looking skin.',
    description:
      'A luxurious, lightweight body oil that sinks in beautifully, leaving skin with a soft sheen and a silky feel. The blend of nourishing botanical oils makes it perfect for sealing in moisture after a bath or adding a natural-looking glow.',
    size: '100 ml',
    images: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=1200&h=1500&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1575410229391-19b4da01cc94?w=1200&h=1500&fit=crop&auto=format&q=80',
    ],
    keyIngredients: ['Jojoba Oil', 'Sweet Almond Oil', 'Rosehip Oil', 'Vitamin E'],
    benefits: [
      'Nourishes and softens with a lightweight feel',
      'Leaves skin with a healthy-looking glow',
      'Locks in moisture when applied to damp skin',
    ],
    skinTypes: ['normal', 'dry', 'combination'],
    concerns: ['dryness', 'dullness'],
    howToUse:
      'Apply a few drops to damp skin after bathing and massage in circular motions. Can also be used on dry areas throughout the day for added softness.',
    precaution: 'For external use only. Avoid contact with eyes. Patch test before first use.',
    inStock: true,
    featured: false,
    collections: ['evening-routine', 'daily-hydration'],
  },
];

/** Helper lookups */
export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter((p) => p.category === category);

export const getFeaturedProducts = (): Product[] => products.filter((p) => p.featured);

export const getProductsByConcern = (concern: string): Product[] =>
  products.filter((p) => p.concerns.includes(concern as any));

export const getProductsByCollection = (collection: string): Product[] =>
  products.filter((p) => p.collections.includes(collection));

export const getCategoryBySlug = (slug: string): CategoryInfo | undefined =>
  categories.find((c) => c.slug === slug);

export const getRelatedProducts = (product: Product, limit = 4): Product[] =>
  products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .filter((p, idx, arr) => arr.findIndex((x) => x.id === p.id) === idx)
    .slice(0, limit);
