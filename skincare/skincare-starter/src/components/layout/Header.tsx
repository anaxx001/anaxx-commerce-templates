import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { brand, contact, navigation } from '../../config/brand';
import { useCart } from '../../context/CartContext';

interface HeaderProps {
  onOpenCart: () => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

export default function Header({ onOpenCart, mobileOpen, onToggleMobile, onCloseMobile }: HeaderProps) {
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes menu
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, onCloseMobile]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `main-nav__link${isActive ? ' is-active' : ''}`;

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="container header-inner">
          <button
            className={`hamburger${mobileOpen ? ' is-open' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-nav"
            aria-expanded={mobileOpen}
            onClick={onToggleMobile}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>

          <Link to="/" className="brand" aria-label={`${brand.name} home`}>
            <span className="brand__wordmark">NÉRIA</span>
            <span className="brand__tag">Skin</span>
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            <ul className="main-nav__list">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={navLinkClass}
                    end={item.href === '/'}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/search" className="icon-btn" aria-label="Search products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </Link>
            <button
              type="button"
              className="icon-btn cart-trigger"
              aria-label={`Open shopping bag, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
              onClick={onOpenCart}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 8V6a6 6 0 1 1 12 0v2" />
                <path d="M3 8h18l-1 13H4L3 8z" />
              </svg>
              <span className={`cart-trigger__count${itemCount === 0 ? ' is-empty' : ''}`} aria-hidden={itemCount === 0}>
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      <div
        className={`nav-overlay${mobileOpen ? ' is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <nav
        id="mobile-nav"
        className={`mobile-nav${mobileOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-nav__list">
          {navigation.main.map((item, i) => (
            <li key={item.href} className="mobile-nav__item">
              <Link to={item.href} className="mobile-nav__link" onClick={onCloseMobile}>
                {item.label}
                <span>0{i + 1}</span>
              </Link>
            </li>
          ))}
          <li className="mobile-nav__item">
            <Link to="/search" className="mobile-nav__link" onClick={onCloseMobile}>
              Search
              <span>0{navigation.main.length + 1}</span>
            </Link>
          </li>
        </ul>

        <div className="mobile-nav__secondary">
          <Link to="/cart" onClick={onCloseMobile}>Shopping Bag ({itemCount})</Link>
          <Link to="/policies/delivery-returns" onClick={onCloseMobile}>Delivery & Returns</Link>
        </div>

        <div className="mobile-nav__contact">
          <span className="mobile-nav__contact-label">Get in touch</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </nav>
    </>
  );
}
