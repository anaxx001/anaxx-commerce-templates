import { Link } from 'react-router-dom';
import { categories } from '../../data/products';

export default function ShopByCategory() {
  return (
    <section className="section section--ivory" id="categories" aria-labelledby="categories-heading">
      <div className="container">
        <div className="section-heading section-heading--center reveal">
          <p className="eyebrow eyebrow--center">Shop by Category</p>
          <h2 className="section-heading__title" id="categories-heading">
            Find your next essential.
          </h2>
          <p className="section-heading__desc">
            Six considered categories, each curated to help you build a routine that feels personal and effortless.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((cat, index) => (
            <Link
              to={`/category/${cat.slug}`}
              className={`category-card reveal reveal-delay-${(index % 4) + 1}`}
              key={cat.slug}
              aria-label={`Shop ${cat.name}`}
            >
              <div className="category-card__media">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="category-card__img"
                  loading="lazy"
                  sizes="(max-width: 680px) 50vw, (max-width: 1180px) 33vw, 16vw"
                />
                <div className="category-card__overlay" aria-hidden="true" />
                <div className="category-card__label-wrap">
                  <h3 className="category-card__name">{cat.name}</h3>
                  <span className="category-card__cta">
                    Shop now
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
