import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  usePageMeta({
    title: 'Your Bag',
    description: 'Review the items in your NÉRIA SKIN shopping bag and proceed to WhatsApp checkout.',
    canonicalPath: '/cart',
  });
  useScrollReveal([items.length]);

  return (
    <>
      <div className="page-hero page-hero--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Shopping Bag</span>
          </nav>
          <p className="eyebrow page-hero__eyebrow">Your Selection</p>
          <h1 className="page-hero__title">Shopping Bag</h1>
        </div>
      </div>

      <div className="cart-page">
        <div className="container">
          {items.length === 0 ? (
            <div className="no-results">
              <h2 className="no-results__title">Your bag is empty</h2>
              <p className="no-results__text">
                Discover thoughtful skincare essentials curated for your daily ritual.
              </p>
              <Link to="/shop" className="btn btn--primary">Shop the Collection</Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                <div className="cart-table" aria-label="Shopping bag items">
                  <div className="cart-table__header" aria-hidden="true">
                    <span>Product</span>
                    <span>Details</span>
                    <span>Quantity</span>
                    <span>Total</span>
                    <span></span>
                  </div>
                  {items.map((item) => (
                    <div className="cart-table__row" key={item.lineId}>
                      <Link to={`/product/${item.slug}`} className="cart-table__img" aria-label={item.name}>
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </Link>
                      <div className="cart-table__info">
                        <h2 className="cart-table__name">
                          <Link to={`/product/${item.slug}`}>{item.name}</Link>
                        </h2>
                        <p className="cart-table__meta">{item.size}</p>
                        {item.selectedOptions && Object.entries(item.selectedOptions).filter(([k]) => k.toLowerCase() !== 'size').length > 0 && (
                          <p className="cart-table__meta">
                            {Object.entries(item.selectedOptions)
                              .filter(([k]) => k.toLowerCase() !== 'size')
                              .map(([k, v]) => `${k}: ${v}`)
                              .join(' · ')}
                          </p>
                        )}
                        <p className="cart-table__unit">{formatPrice(item.price)}</p>
                      </div>
                      <div className="cart-table__qty">
                        <div className="qty" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            className="qty__btn"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                          >
                            &minus;
                          </button>
                          <span className="qty__value" aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty__btn"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                            disabled={item.quantity >= 10}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="cart-table__total">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      <div className="cart-table__remove-col">
                        <button
                          type="button"
                          className="cart-table__remove"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeItem(item.lineId)}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '24px', display: 'flex', gap: '16px', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to="/shop" className="link-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                    Continue shopping
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    style={{ fontSize: '0.72rem', color: '#727670', textDecoration: 'underline', textUnderlineOffset: '3px', padding: '8px' }}
                  >
                    Clear bag
                  </button>
                </div>
              </div>

              <div className="cart-summary">
                <h2 className="cart-summary__title">Order Summary</h2>
                <div className="cart-summary__row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="cart-summary__row">
                  <span>Delivery</span>
                  <span>Confirmed via WhatsApp</span>
                </div>
                <div className="cart-summary__row cart-summary__row--total">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="cart-summary__note">
                  Delivery fee is not included in this subtotal. Your final total, including delivery, will be confirmed by our team on WhatsApp after you place your order.
                </p>
                <Link to="/checkout" className="btn btn--primary btn--full">
                  Proceed to Checkout
                </Link>
                <div className="cart-summary__secondary">
                  <Link to="/shop" className="btn btn--outline btn--full">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
