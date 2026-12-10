import { Link, useNavigate } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const hasVariants = Boolean(product.variants && product.variants.length > 0);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    if (hasVariants) {
      navigate(`/product/${product.slug}`);
      return;
    }
    addItem(product, 1);
    showToast(`${product.name} added to your bag.`);
  };

  return (
    <article className="product-card reveal">
      <div className="product-card__media-wrap">
        <div className="product-card__media">
          <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`} style={{ display: 'block', width: '100%', height: '100%' }}>
            <img
              src={product.images[0]}
              alt={product.name}
              className="product-card__img"
              loading="lazy"
              sizes="(max-width: 520px) 50vw, (max-width: 1100px) 33vw, 25vw"
            />
          </Link>
          {!product.inStock && (
            <span className="product-card__badge product-card__badge--muted">Out of stock</span>
          )}
          {product.inStock && product.originalPrice && (
            <span className="product-card__badge">Offer</span>
          )}
          {product.inStock && (
            <button
              type="button"
              className="product-card__quick"
              onClick={handleQuickAdd}
              aria-label={hasVariants ? `Select options for ${product.name}` : `Quick add ${product.name} to bag`}
            >
              {hasVariants ? 'Select Options' : 'Quick Add'}
            </button>
          )}
        </div>
      </div>

      <div className="product-card__meta">
        <span className="product-card__category">{product.categoryLabel}</span>
        <span className="product-card__size">{product.size}</span>
      </div>

      <h3 className="product-card__name">
        <Link to={`/product/${product.slug}`}>{product.name}</Link>
      </h3>

      <p className="product-card__desc">{product.tagline}</p>

      <div className="product-card__footer">
        <div className="product-card__price-wrap">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="product-card__price-old">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <Link to={`/product/${product.slug}`} className="product-card__link">
          View
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
