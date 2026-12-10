import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/currency';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Focus close button when opened
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => closeRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  // Body scroll lock is managed centrally in Layout.

  return (
    <>
      <div
        className={`nav-overlay${open ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
        style={{ zIndex: 135 }}
      />
      <aside
        className={`cart-drawer${open ? ' is-open' : ''}`}
        aria-label="Shopping bag"
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
      >
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Bag</h2>
            <p className="cart-drawer__count">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="cart-drawer__close"
            aria-label="Close bag"
            onClick={onClose}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M6 8V6a6 6 0 1 1 12 0v2" />
                  <path d="M3 8h18l-1 13H4L3 8z" />
                </svg>
              </div>
              <h3 className="empty-state__title">Your bag is empty</h3>
              <p className="empty-state__text">
                Discover thoughtful skincare essentials for your daily ritual.
              </p>
              <Link to="/shop" className="btn btn--primary" onClick={onClose}>
                Shop the Collection
              </Link>
            </div>
          ) : (
            <ul className="cart-lines" aria-label="Items in your bag">
              {items.map((item) => (
                <li key={item.lineId} className="cart-line">
                  <Link to={`/product/${item.slug}`} className="cart-line__media" onClick={onClose}>
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>
                  <div className="cart-line__body">
                    <div className="cart-line__top">
                      <h3 className="cart-line__name">
                        <Link to={`/product/${item.slug}`} onClick={onClose}>
                          {item.name}
                        </Link>
                      </h3>
                      <button
                        type="button"
                        className="cart-line__remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.lineId)}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                      </button>
                    </div>
                    {item.selectedOptions && Object.entries(item.selectedOptions).filter(([k]) => k.toLowerCase() !== 'size').length > 0 && (
                      <p className="cart-line__variant">
                        {Object.entries(item.selectedOptions)
                          .filter(([k]) => k.toLowerCase() !== 'size')
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(' · ')}
                      </p>
                    )}
                    <p className="cart-line__variant">{item.size}</p>
                    <p className="cart-line__price">{formatPrice(item.price)}</p>
                    <div className="cart-line__bottom">
                      <div className="qty qty--sm" aria-label={`Quantity for ${item.name}`}>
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
                      <span className="cart-line__total">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__row">
              <span className="cart-drawer__row-label">Subtotal</span>
              <span className="cart-drawer__row-value">{formatPrice(subtotal)}</span>
            </div>
            <p className="cart-drawer__shipping-note">
              Delivery is arranged after your order is confirmed via WhatsApp. Final total including delivery will be confirmed by our team.
            </p>
            <div className="cart-drawer__actions">
              <Link to="/checkout" className="btn btn--primary" onClick={onClose}>
                Proceed to Checkout
              </Link>
              <Link to="/cart" className="btn btn--outline" onClick={onClose}>
                View Bag
              </Link>
            </div>
            <button type="button" className="cart-drawer__continue" onClick={onClose}>
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
