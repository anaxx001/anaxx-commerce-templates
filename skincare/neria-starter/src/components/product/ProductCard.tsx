import { Link, useNavigate } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/currency';
import { getProductOrderLink } from '../../utils/whatsapp';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface ProductCardProps {
  product: Product;
}

/** Reserved image box: keeps the grid from shifting while photos load. */
const IMAGE_WIDTH = 900;
const IMAGE_HEIGHT = 1125;

const WhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="#25D366"
      d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.37a9.9 9.9 0 0 0 4.79 1.22h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.88 9.88 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.24 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06a6.66 6.66 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.01-.39.11-.51.12-.12.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.65 4.2 3.71.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.1-.23-.17-.48-.29Z"
    />
  </svg>
);

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const image = product.images[0];
  const stockLabel = product.stockLabel || (product.inStock ? 'In stock' : 'Out of stock');
  const savings = product.originalPrice && product.originalPrice > product.price;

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
          <Link
            to={`/product/${product.slug}`}
            aria-label={`View ${product.name}`}
            style={{ display: 'block', width: '100%', height: '100%' }}
          >
            {image ? (
              <img
                src={image}
                alt={product.name}
                className="product-card__img"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 520px) 50vw, (max-width: 1100px) 33vw, 25vw"
              />
            ) : (
              <span className="product-card__img product-card__img--empty" aria-hidden="true" />
            )}
          </Link>
          {!product.inStock && (
            <span className="product-card__badge product-card__badge--muted">{stockLabel}</span>
          )}
          {product.inStock && savings && <span className="product-card__badge">Offer</span>}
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
        <span className={`product-card__size product-card__stock${product.inStock ? '' : ' is-out'}`}>
          {stockLabel}
        </span>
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

      <a
        className="product-card__wa"
        href={getProductOrderLink(product)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Order ${product.name} on WhatsApp`}
      >
        <WhatsAppGlyph />
        Order on WhatsApp
      </a>
    </article>
  );
}
