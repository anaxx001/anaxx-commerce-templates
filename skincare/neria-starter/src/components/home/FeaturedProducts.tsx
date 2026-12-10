import { Link } from 'react-router-dom';
import { useCatalogue } from '../../lib/catalogue';
import { CatalogueGate } from '../catalogue/CatalogueStates';
import ProductCard from '../product/ProductCard';

export default function FeaturedProducts() {
  const { products, status, error, reload } = useCatalogue();
  const featured = products.slice(0, 4);

  return (
    <section className="section section--white" aria-labelledby="featured-heading">
      <div className="container">
        <div className="routines-header reveal">
          <div className="section-heading">
            <p className="eyebrow">The Essentials</p>
            <h2 className="section-heading__title" id="featured-heading">
              A considered edit for every routine.
            </h2>
            <p className="section-heading__desc">
              Discover our most-loved skincare essentials, chosen for the way they feel and the confidence they bring.
            </p>
          </div>
          <Link to="/shop" className="link-arrow">
            View all products
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <CatalogueGate status={status} error={error} reload={reload} isEmpty={products.length === 0}>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </CatalogueGate>
      </div>
    </section>
  );
}
