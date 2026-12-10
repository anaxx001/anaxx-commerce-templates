import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories } from '../data/products';
import type { Product } from '../types';
import { useCatalogue } from '../lib/catalogue';
import { CatalogueGate } from '../components/catalogue/CatalogueStates';
import ProductCard from '../components/product/ProductCard';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

function matchesQuery(product: Product, q: string): boolean {
  const hay = [
    product.name,
    product.categoryLabel,
    product.description,
    product.tagline,
    ...product.keyIngredients,
    ...product.benefits,
    ...product.skinTypes,
    ...product.concerns,
    product.size,
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const qParam = params.get('q') || '';
  const [input, setInput] = useState(qParam);
  const { products, status, error, reload } = useCatalogue();

  useEffect(() => {
    setInput(qParam);
  }, [qParam]);

  usePageMeta({
    title: qParam ? `Search: ${qParam}` : 'Search',
    description: 'Search NÉRIA SKIN products by name, category, ingredient, skin type, or concern.',
    canonicalPath: '/search',
  });
  useScrollReveal([qParam]);

  const results = useMemo(() => {
    const q = qParam.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => matchesQuery(p, q));
  }, [qParam, products]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(params);
    const trimmed = input.trim();
    if (trimmed) next.set('q', trimmed);
    else next.delete('q');
    setParams(next);
  };

  const clear = () => {
    setInput('');
    setParams({});
  };

  const hasQuery = qParam.trim().length > 0;

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Search</span>
          </nav>
          <p className="eyebrow page-hero__eyebrow">Find your ritual</p>
          <h1 className="page-hero__title">Search</h1>
          <p className="page-hero__desc">
            Look for products by name, category, ingredient, skin type, or concern.
          </p>

          <form className="search-bar" onSubmit={onSubmit} role="search">
            <div className="search-bar__input-wrap">
              <svg className="search-bar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <label htmlFor="site-search" className="sr-only">Search products</label>
              <input
                id="site-search"
                className="search-bar__input"
                type="search"
                placeholder="Try “vitamin C”, “cleanser”, “dryness”…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
              />
            </div>
            <button type="submit" className="btn btn--primary">Search</button>
          </form>
        </div>
      </div>

      <div className="shop-layout">
        <div className="container">
          <CatalogueGate status={status} error={error} reload={reload} skeletonCount={4}>
          {!hasQuery ? (
            <div>
              <p style={{ fontSize: '0.88rem', color: '#666A66', marginBottom: '24px' }}>
                Or browse by category:
              </p>
              <div className="category-pills">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/category/${c.slug}`} className="category-pill">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline', marginBottom: '24px', flexWrap: 'wrap' }}>
                <p style={{ fontSize: '0.9rem', color: '#5A5E59' }}>
                  {results.length === 0
                    ? <>No results for <strong style={{ color: 'var(--forest)' }}>“{qParam}”</strong></>
                    : <>{results.length} {results.length === 1 ? 'result' : 'results'} for <strong style={{ color: 'var(--forest)' }}>“{qParam}”</strong></>
                  }
                </p>
                <button
                  type="button"
                  onClick={clear}
                  style={{ fontSize: '0.72rem', color: '#727670', textDecoration: 'underline', textUnderlineOffset: '3px', padding: '6px 0' }}
                >
                  Clear search
                </button>
              </div>

              {results.length > 0 ? (
                <div className="product-grid">
                  {results.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <h2 className="no-results__title">Nothing matched your search</h2>
                  <p className="no-results__text">
                    Try a different word, or browse by category to find what you’re looking for.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn--outline" onClick={clear}>Clear search</button>
                    <Link to="/shop" className="btn btn--primary">Shop all</Link>
                  </div>
                </div>
              )}
            </>
          )}
          </CatalogueGate>
        </div>
      </div>
    </>
  );
}
