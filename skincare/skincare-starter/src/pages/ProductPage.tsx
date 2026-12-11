import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRelatedProducts } from '../data/products';
import { useCatalogue } from '../lib/catalogue';
import { CatalogueError, CatalogueSkeleton } from '../components/catalogue/CatalogueStates';
import { formatPrice } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import ProductCard from '../components/product/ProductCard';
import { getProductOrderLink } from '../utils/whatsapp';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, status, error, reload } = useCatalogue();
  const product = slug ? products.find((p) => p.slug === slug) : undefined;
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [openAccordion, setOpenAccordion] = useState<string | null>('ingredients');

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
    setOpenAccordion('ingredients');
    if (product?.variants) {
      const defaults: Record<string, string> = {};
      product.variants.forEach((v) => {
        defaults[v.name] = v.options[0];
      });
      setSelectedOptions(defaults);
    } else {
      setSelectedOptions({});
    }
  }, [product?.id]);

  usePageMeta({
    title: product ? product.name : 'Product not found',
    description: product
      ? `${product.name} — ${product.tagline} Shop at NÉRIA SKIN. ${formatPrice(product.price)}.`
      : 'Product not found.',
    canonicalPath: `/product/${slug || ''}`,
    ogImage: product?.images[0],
  });
  useScrollReveal([slug, activeImage]);

  const related = useMemo(() => (product ? getRelatedProducts(product, 4) : []), [product, products]);

  if (!product) {
    if (status === 'loading') {
      return (
        <div className="shop-layout">
          <div className="container">
            <CatalogueSkeleton count={2} />
          </div>
        </div>
      );
    }
    if (status === 'error') {
      return (
        <div className="shop-layout">
          <div className="container">
            <CatalogueError message={error} onRetry={reload} />
          </div>
        </div>
      );
    }
    return (
      <div className="shop-layout">
        <div className="container">
          <div className="no-results">
            <h1 className="no-results__title">Product not found</h1>
            <p className="no-results__text">The product you’re looking for doesn’t exist or may have been updated.</p>
            <Link to="/shop" className="btn btn--primary">Shop all products</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleOptionChange = (variantName: string, value: string) => {
    setSelectedOptions((prev) => ({ ...prev, [variantName]: value }));
  };

  const handleAdd = () => {
    if (!product.inStock) return;
    addItem(product, qty, Object.keys(selectedOptions).length ? selectedOptions : undefined);
    showToast(`${product.name} added to your bag.`);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const concernLabels: Record<string, string> = {
    'dryness': 'Dryness',
    'uneven-tone': 'Uneven-looking tone',
    'dullness': 'Dullness',
    'excess-oil': 'Excess oil',
    'blemish-prone': 'Blemish-prone skin',
    'dehydrated-skin': 'Dehydrated skin',
  };

  const skinTypeLabels: Record<string, string> = {
    normal: 'Normal',
    dry: 'Dry',
    oily: 'Oily',
    combination: 'Combination',
    sensitive: 'Sensitive',
  };

  return (
    <>
      <div className="page-hero page-hero--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <Link to="/shop">Shop</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <Link to={`/category/${product.category}`}>{product.categoryLabel}</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="product-detail">
        <div className="container">
          <div className="product-layout">
            {/* Gallery */}
            <div className="product-gallery">
              <div className="product-gallery__main">
                <img
                  src={product.images[activeImage]}
                  alt={`${product.name} - image ${activeImage + 1}`}
                  sizes="(max-width: 980px) 100vw, 55vw"
                />
                {!product.inStock && (
                  <span className="product-gallery__badge">Out of stock</span>
                )}
                {product.inStock && product.originalPrice && (
                  <span className="product-gallery__badge">Offer</span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="product-gallery__thumbs" aria-label="Product images">
                  {product.images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      className={`product-gallery__thumb${i === activeImage ? ' is-active' : ''}`}
                      onClick={() => setActiveImage(i)}
                      aria-label={`Show image ${i + 1}`}
                      aria-pressed={i === activeImage}
                    >
                      <img src={img} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="product-info">
              <Link to={`/category/${product.category}`} className="product-info__category">
                {product.categoryLabel}
              </Link>
              <h1 className="product-info__name">{product.name}</h1>
              <p className="product-info__tagline">{product.tagline}</p>

              <div className="product-info__price-row">
                <span className="product-info__price">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="product-info__price-old">{formatPrice(product.originalPrice)}</span>
                )}
              </div>
              <p className="product-info__size">
                Size: {selectedOptions['Size'] || product.size}
              </p>

              <div className="product-info__divider" />

              <p className="product-info__desc">{product.description}</p>

              {/* Variants */}
              {product.variants && product.variants.map((variant) => (
                <div className="variant-group" key={variant.name}>
                  <span className="variant-group__label">{variant.name}</span>
                  <div className="variant-options">
                    {variant.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`variant-option${selectedOptions[variant.name] === opt ? ' is-selected' : ''}`}
                        onClick={() => handleOptionChange(variant.name, opt)}
                        aria-pressed={selectedOptions[variant.name] === opt}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Actions */}
              <div className="product-actions">
                <div className="qty" aria-label="Select quantity">
                  <button
                    type="button"
                    className="qty__btn"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                  >
                    &minus;
                  </button>
                  <span className="qty__value" aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    className="qty__btn"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    disabled={qty >= 10}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn--primary product-actions__add"
                  onClick={handleAdd}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Add to Bag' : 'Out of Stock'}
                </button>
                <a
                  className="btn btn--outline product-actions__wa"
                  href={getProductOrderLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order on WhatsApp
                </a>
              </div>

              <p className="product-info__stock">
                <span className={`stock-dot${!product.inStock ? ' stock-dot--out' : ''}`} aria-hidden="true" />
                {product.inStock ? 'In stock — ready to order via WhatsApp' : 'Currently unavailable'}
              </p>

              <p className="product-info__note">
                Orders are confirmed manually via WhatsApp. Delivery details and final total are confirmed by our team.
              </p>

              {/* Accordions */}
              <div className="accordions">
                {product.keyIngredients.length > 0 && (
                <div className="accordion">
                  <button
                    type="button"
                    className="accordion__trigger"
                    aria-expanded={openAccordion === 'ingredients'}
                    aria-controls="acc-ingredients"
                    id="acc-ingredients-btn"
                    onClick={() => toggleAccordion('ingredients')}
                  >
                    <span>Key Ingredients</span>
                    <svg className="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  {openAccordion === 'ingredients' && (
                    <div className="accordion__panel" id="acc-ingredients" role="region" aria-labelledby="acc-ingredients-btn">
                      <ul>
                        {product.keyIngredients.map((ing) => (
                          <li key={ing}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                )}

                {product.benefits.length > 0 && (
                <div className="accordion">
                  <button
                    type="button"
                    className="accordion__trigger"
                    aria-expanded={openAccordion === 'benefits'}
                    aria-controls="acc-benefits"
                    id="acc-benefits-btn"
                    onClick={() => toggleAccordion('benefits')}
                  >
                    <span>Intended Cosmetic Benefits</span>
                    <svg className="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  {openAccordion === 'benefits' && (
                    <div className="accordion__panel" id="acc-benefits" role="region" aria-labelledby="acc-benefits-btn">
                      <ul>
                        {product.benefits.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                )}

                {product.howToUse && (
                <div className="accordion">
                  <button
                    type="button"
                    className="accordion__trigger"
                    aria-expanded={openAccordion === 'howto'}
                    aria-controls="acc-howto"
                    id="acc-howto-btn"
                    onClick={() => toggleAccordion('howto')}
                  >
                    <span>How to Use</span>
                    <svg className="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  {openAccordion === 'howto' && (
                    <div className="accordion__panel" id="acc-howto" role="region" aria-labelledby="acc-howto-btn">
                      <p>{product.howToUse}</p>
                    </div>
                  )}
                </div>
                )}

                {(product.skinTypes.length > 0 || product.concerns.length > 0) && (
                <div className="accordion">
                  <button
                    type="button"
                    className="accordion__trigger"
                    aria-expanded={openAccordion === 'suitable'}
                    aria-controls="acc-suitable"
                    id="acc-suitable-btn"
                    onClick={() => toggleAccordion('suitable')}
                  >
                    <span>Skin Type & Concerns</span>
                    <svg className="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  {openAccordion === 'suitable' && (
                    <div className="accordion__panel" id="acc-suitable" role="region" aria-labelledby="acc-suitable-btn">
                      <p style={{ marginBottom: '12px', fontSize: '0.78rem', color: '#727670' }}>Suitable for:</p>
                      <div className="meta-pills" style={{ marginBottom: '16px' }}>
                        {product.skinTypes.map((t) => (
                          <span className="meta-pill" key={t}>{skinTypeLabels[t] || t}</span>
                        ))}
                      </div>
                      <p style={{ marginBottom: '12px', fontSize: '0.78rem', color: '#727670' }}>Common concerns:</p>
                      <div className="meta-pills">
                        {product.concerns.map((c) => (
                          <span className="meta-pill" key={c}>{concernLabels[c] || c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                )}

                {product.precaution && (
                  <div className="accordion">
                    <button
                      type="button"
                      className="accordion__trigger"
                      aria-expanded={openAccordion === 'precaution'}
                      aria-controls="acc-precaution"
                      id="acc-precaution-btn"
                      onClick={() => toggleAccordion('precaution')}
                    >
                      <span>Precautions</span>
                      <svg className="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                    {openAccordion === 'precaution' && (
                      <div className="accordion__panel" id="acc-precaution" role="region" aria-labelledby="acc-precaution-btn">
                        <p>{product.precaution}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section section--white" aria-labelledby="related-heading" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="routines-header reveal">
              <div className="section-heading">
                <p className="eyebrow">You may also like</p>
                <h2 className="section-heading__title" id="related-heading">More to complete your ritual.</h2>
              </div>
              <Link to="/shop" className="link-arrow">
                Shop all
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
