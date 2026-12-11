import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, skinConcerns } from '../data/products';
import { useCatalogue, groupByCategory } from '../lib/catalogue';
import { CatalogueGate } from '../components/catalogue/CatalogueStates';
import ProductCard from '../components/product/ProductCard';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') || 'all';
  const activeConcern = params.get('concern') || 'all';
  const [sort, setSort] = useState<SortKey>('featured');
  const [query, setQuery] = useState('');
  const { products, status, error, reload } = useCatalogue();

  usePageMeta({
    title: 'Shop All',
    description: 'Shop all NÉRIA SKIN skincare essentials. Discover cleansers, serums, moisturisers, sunscreens, toners and body care curated for your daily ritual.',
    canonicalPath: '/shop',
  });
  useScrollReveal([activeCategory, activeConcern, sort, query]);

  /* Unfiltered shop view: one section per category so a heading never repeats. */
  const isBrowsingAll =
    activeCategory === 'all' && activeConcern === 'all' && !query.trim() && sort === 'featured';
  const grouped = useMemo(() => groupByCategory(products), [products]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (activeConcern !== 'all') {
      list = list.filter((p) => p.concerns.includes(activeConcern as any));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => {
        const hay = [
          p.name,
          p.categoryLabel,
          p.description,
          p.tagline,
          ...p.keyIngredients,
          ...p.skinTypes,
          ...p.concerns,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name));
        break;
    }
    return list;
  }, [activeCategory, activeConcern, sort, query, products]);

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(params);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setParams(next);
  };

  const setConcern = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete('concern');
    else next.set('concern', value);
    setParams(next);
  };

  const clearAll = () => {
    setParams({});
    setQuery('');
    setSort('featured');
  };

  const hasFilters = activeCategory !== 'all' || activeConcern !== 'all' || query.trim().length > 0;

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>
          <div className="page-hero__row">
            <div>
              <p className="eyebrow page-hero__eyebrow">The Collection</p>
              <h1 className="page-hero__title">Shop All Skincare</h1>
              <p className="page-hero__desc">
                Thoughtfully selected essentials for every step of your ritual — from cleanse to protect.
              </p>
            </div>
            <p className="page-hero__count">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
          </div>
        </div>
      </div>

      <div className="shop-layout">
        <div className="container">
          <div className="category-pills" aria-label="Filter by category">
            <button
              type="button"
              className={`category-pill${activeCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={`category-pill${activeCategory === c.slug ? ' is-active' : ''}`}
                onClick={() => setCategory(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="shop-toolbar">
            <div className="shop-toolbar__left">
              <div className="filter-group" style={{ minWidth: 'min(280px, 100%)' }}>
                <label className="filter-label" htmlFor="shop-search">Search</label>
                <input
                  id="shop-search"
                  type="search"
                  className="filter-input"
                  placeholder="Search products, ingredients..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="shop-concern">Skin concern</label>
                <select
                  id="shop-concern"
                  className="filter-select"
                  value={activeConcern}
                  onChange={(e) => setConcern(e.target.value)}
                >
                  <option value="all">All concerns</option>
                  {skinConcerns.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="shop-toolbar__right">
              <div className="filter-group">
                <label className="filter-label" htmlFor="shop-sort">Sort by</label>
                <select
                  id="shop-sort"
                  className="filter-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
          </div>

          <CatalogueGate
            status={status}
            error={error}
            reload={reload}
            isEmpty={products.length === 0}
            skeletonCount={8}
          >
          {filtered.length > 0 && isBrowsingAll ? (
            <div className="shop-groups">
              {grouped.map((group) => (
                <section
                  className="shop-group"
                  key={group.slug}
                  aria-labelledby={`shop-group-${group.slug}`}
                >
                  <div className="shop-group__head">
                    <h2 className="shop-group__title" id={`shop-group-${group.slug}`}>
                      {group.label}
                    </h2>
                    <Link to={`/shop?category=${group.slug}`} className="link-arrow">
                      View {group.label.toLowerCase()}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                  <div className="product-grid">
                    {group.products.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h2 className="no-results__title">Nothing found</h2>
              <p className="no-results__text">
                We couldn't find products matching your filters. Try adjusting your search or browse the full collection.
              </p>
              {hasFilters && (
                <button type="button" className="btn btn--outline" onClick={clearAll}>
                  Clear filters
                </button>
              )}
            </div>
          )}
          </CatalogueGate>
        </div>
      </div>
    </>
  );
}
