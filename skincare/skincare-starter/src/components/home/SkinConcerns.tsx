import { useState } from 'react';
import { Link } from 'react-router-dom';
import { skinConcerns } from '../../data/products';
import { useCatalogue } from '../../lib/catalogue';
import { formatPrice } from '../../utils/currency';

export default function SkinConcerns() {
  const [openSlug, setOpenSlug] = useState<string | null>(skinConcerns[0].slug);
  // Subscribes this section to the live catalogue so the panels fill in
  // once store_products resolves, without refetching anything.
  const { products: liveProducts, status: catalogueStatus } = useCatalogue();

  const toggle = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section className="section section--beige" aria-labelledby="concerns-heading">
      <div className="container">
        <div className="concerns-layout">
          <div className="concerns-intro reveal">
            <p className="eyebrow">Shop by Skin Concern</p>
            <h2 className="concerns-intro__heading" id="concerns-heading">
              Start with what your skin is asking for.
            </h2>
            <p className="concerns-intro__text">
              Explore curated selections based on common skin concerns. A simple way to discover products that feel right for your routine.
            </p>
            <p className="concerns-intro__note">
              These categories are for shopping guidance only and are not intended as medical advice or diagnosis.
            </p>
          </div>

          <div className="concerns-list reveal reveal-delay-1">
            {skinConcerns.map((concern, index) => {
              const matched = liveProducts.filter((p) => p.concerns.includes(concern.slug as never));
              const isOpen = openSlug === concern.slug;
              const panelId = `concern-panel-${concern.slug}`;
              const btnId = `concern-btn-${concern.slug}`;
              return (
                <div className="concern-item" key={concern.slug}>
                  <button
                    id={btnId}
                    type="button"
                    className="concern-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(concern.slug)}
                  >
                    <span className="concern-btn__num">0{index + 1}</span>
                    <span className="concern-btn__body">
                      <span className="concern-btn__name">{concern.name}</span>
                      <span className="concern-btn__desc">{concern.description}</span>
                    </span>
                    <span className="concern-btn__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="concern-panel"
                      role="region"
                      aria-labelledby={btnId}
                    >
                      {matched.length > 0 ? (
                        <>
                          <div className="concern-panel__products">
                            {matched.map((p) => (
                              <Link
                                key={p.id}
                                to={`/product/${p.slug}`}
                                className="concern-product-pill"
                              >
                                <span>{p.name}</span>
                                <span className="concern-product-pill__price">{formatPrice(p.price)}</span>
                              </Link>
                            ))}
                          </div>
                          <Link to={`/shop?concern=${concern.slug}`} className="concern-panel__link">
                            View all for {concern.name.toLowerCase()}
                          </Link>
                        </>
                      ) : (
                        <p className="concern-panel__empty">
                          {catalogueStatus === 'loading'
                            ? 'Loading products…'
                            : catalogueStatus === 'error'
                              ? 'Products could not be loaded just now. Refresh to try again.'
                              : 'No products are currently matched to this concern. Check back soon.'}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
