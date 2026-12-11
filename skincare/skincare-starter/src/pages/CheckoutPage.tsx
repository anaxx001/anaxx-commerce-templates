import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import { buildWhatsAppMessage, buildWhatsAppUrl, isWhatsAppConfigured } from '../utils/whatsapp';
import { contact } from '../config/brand';
import type { CustomerDetails } from '../types';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

const initialDetails: CustomerDetails = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  notes: '',
};

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [details, setDetails] = useState<CustomerDetails>(initialDetails);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  usePageMeta({
    title: 'Checkout',
    description: 'Complete your NÉRIA SKIN order details and place your order via WhatsApp.',
    canonicalPath: '/checkout',
  });
  useScrollReveal([items.length, submitted]);

  const waConfigured = isWhatsAppConfigured();

  const onChange = (field: keyof CustomerDetails) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setDetails((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof CustomerDetails, string>> = {};
    if (!details.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (details.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (details.phone.trim() && details.phone.trim().replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const message = useMemo(() => {
    return buildWhatsAppMessage({ customer: details, items, subtotal });
  }, [details, items, subtotal]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <>
      <div className="page-hero page-hero--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <Link to="/cart">Shopping Bag</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Checkout</span>
          </nav>
          <p className="eyebrow page-hero__eyebrow">Checkout</p>
          <h1 className="page-hero__title">Complete your order</h1>
          <p className="page-hero__desc">
            Review your details and place your order via WhatsApp. Our team will confirm availability, delivery, and your final total.
          </p>
        </div>
      </div>

      <div className="checkout-page">
        <div className="container">
          {items.length === 0 ? (
            <div className="no-results">
              <h2 className="no-results__title">Your bag is empty</h2>
              <p className="no-results__text">
                Add a few essentials to your bag before checking out.
              </p>
              <Link to="/shop" className="btn btn--primary">Shop the Collection</Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <div className="checkout-panel">
                <h2 className="checkout-panel__title">Your details</h2>
                <p className="checkout-panel__sub">
                  We’ll use this information to prepare your WhatsApp order message. Only your name is required.
                </p>

                <form onSubmit={handlePlaceOrder} noValidate>
                  <div className="form-grid">
                    <div className="form-field form-field--full">
                      <label className="form-label" htmlFor="fullName">
                        Full name <span style={{ color: 'var(--error)' }}>*</span>
                      </label>
                      <input
                        id="fullName"
                        className="form-input"
                        type="text"
                        name="fullName"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={details.fullName}
                        onChange={onChange('fullName')}
                        required
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      />
                      {errors.fullName && <p className="form-error" id="fullName-error" role="alert">{errors.fullName}</p>}
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor="phone">
                        Phone number <span className="optional">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        className="form-input"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="e.g. +234 801 234 5678"
                        value={details.phone}
                        onChange={onChange('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                      />
                      {errors.phone && <p className="form-error" id="phone-error" role="alert">{errors.phone}</p>}
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor="email">
                        Email address <span className="optional">(optional)</span>
                      </label>
                      <input
                        id="email"
                        className="form-input"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={details.email}
                        onChange={onChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && <p className="form-error" id="email-error" role="alert">{errors.email}</p>}
                    </div>

                    <div className="form-field form-field--full">
                      <label className="form-label" htmlFor="address">
                        Delivery address <span className="optional">(optional)</span>
                      </label>
                      <input
                        id="address"
                        className="form-input"
                        type="text"
                        name="address"
                        autoComplete="street-address"
                        placeholder="Street address"
                        value={details.address}
                        onChange={onChange('address')}
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor="city">
                        City <span className="optional">(optional)</span>
                      </label>
                      <input
                        id="city"
                        className="form-input"
                        type="text"
                        name="city"
                        autoComplete="address-level2"
                        placeholder="City"
                        value={details.city}
                        onChange={onChange('city')}
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor="state">
                        State <span className="optional">(optional)</span>
                      </label>
                      <input
                        id="state"
                        className="form-input"
                        type="text"
                        name="state"
                        autoComplete="address-level1"
                        placeholder="State"
                        value={details.state}
                        onChange={onChange('state')}
                      />
                    </div>

                    <div className="form-field form-field--full">
                      <label className="form-label" htmlFor="notes">
                        Order notes <span className="optional">(optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        className="form-textarea"
                        name="notes"
                        placeholder="Any notes for your order (e.g. preferred delivery time, gift note, or a question about a product)."
                        value={details.notes}
                        onChange={onChange('notes')}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: '28px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button type="submit" className="btn btn--primary">
                      Place Order via WhatsApp
                    </button>
                    <Link to="/cart" className="btn btn--outline">
                      Back to Bag
                    </Link>
                  </div>

                  {!waConfigured && (
                    <p className="form-hint" style={{ marginTop: '16px', color: '#7A5A3A' }}>
                      <strong>Note:</strong> The WhatsApp number is currently set to a placeholder ({contact.phoneDisplay}). Update it in <code>src/config/brand.ts</code> before going live.
                    </p>
                  )}

                  {submitted && (
                    <div className="form-status form-status--success" style={{ marginTop: '20px' }} role="status">
                      <strong>WhatsApp opened with your order summary.</strong> Your order is not confirmed until our team responds and confirms availability, delivery, and final total.
                    </div>
                  )}
                </form>
              </div>

              <div className="order-summary">
                <h2 className="order-summary__title">Order Summary</h2>
                <div className="order-summary__items">
                  {items.map((item) => (
                    <div className="order-summary__item" key={item.lineId}>
                      <div className="order-summary__item-img">
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </div>
                      <div>
                        <p className="order-summary__item-name">{item.name}</p>
                        <p className="order-summary__item-meta">
                          {item.size}
                          {item.selectedOptions && Object.entries(item.selectedOptions).filter(([k]) => k.toLowerCase() !== 'size').length > 0 && (
                            <> · {Object.entries(item.selectedOptions).filter(([k]) => k.toLowerCase() !== 'size').map(([k, v]) => `${k}: ${v}`).join(', ')}</>
                          )}
                        </p>
                        <p className="order-summary__item-meta">Qty: {item.quantity}</p>
                      </div>
                      <p className="order-summary__item-price">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>

                <div className="order-summary__row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="order-summary__row">
                  <span>Delivery</span>
                  <span>To be confirmed</span>
                </div>
                <div className="order-summary__row order-summary__row--total">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)} + delivery</span>
                </div>

                <div className="order-summary__notice">
                  <strong>How it works:</strong> When you click “Place Order via WhatsApp”, your order summary will open in WhatsApp. Our team will confirm product availability, delivery options, and your final total. Payment is arranged directly with NÉRIA SKIN.
                </div>

                <p className="order-summary__wa-note">
                  {contact.whatsappNote}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
