import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategoryBySlug, getProductsByCategory, categories } from '../data/products';
import { useCatalogue } from '../lib/catalogue';
import { CatalogueGate } from '../components/catalogue/CatalogueStates';
import ProductCard from '../components/product/ProductCard';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [sort, setSort] = useState<SortKey>('featured');
  const { products, status, error, reload } = useCatalogue();

  usePageMeta({
    title: category ? category.name : 'Category not found',
    description: category
      ? `Shop ${category.name.toLowerCase()} from NÉRIA SKIN. ${category.description}`
      : 'Category not found.',
    canonicalPath: `/category/${slug || ''}`,
  });
  useScrollReveal([slug, sort]);

  const items = useMemo(() => {
    if (!slug) return [];
    const list = getProductsByCategory(slug);
    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      case 'featured':
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [slug, sort, products]);

  if (!category) {
    return (
      <div className="shop-layout">
        <div className="container">
          <div className="no-results">
            <h1 className="no-results__title">Category not found</h1>
            <p className="no-results__text">The category you’re looking for doesn’t exist or may have been moved.</p>
            <Link to="/shop" className="btn btn--primary">Shop all products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <Link to="/shop">Shop</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">{category.name}</span>
          </nav>
          <div className="page-hero__row">
            <div>
              <p className="eyebrow page-hero__eyebrow">Category</p>
              <h1 className="page-hero__title">{category.name}</h1>
              <p className="page-hero__desc">{category.description}</p>
            </div>
            <p className="page-hero__count">{items.length} {items.length === 1 ? 'product' : 'products'}</p>
          </div>
        </div>
      </div>

      <div className="shop-layout">
        <div className="container">
          <div className="category-pills" aria-label="Browse categories">
            <Link to="/shop" className="category-pill">All</Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`category-pill${c.slug === category.slug ? ' is-active' : ''}`}
              >
                {c.name}
              </Link>
            ))}
          </div>

          <div className="shop-toolbar" style={{ justifyContent: 'flex-end' }}>
            <div className="shop-toolbar__right">
              <div className="filter-group">
                <label className="filter-label" htmlFor="cat-sort">Sort by</label>
                <select
                  id="cat-sort"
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
            <div className="product-grid">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </CatalogueGate>
        </div>
      </div>
    </>
  );
}
