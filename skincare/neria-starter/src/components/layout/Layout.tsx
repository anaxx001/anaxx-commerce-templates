import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import ScrollToTop from '../ui/ScrollToTop';

export default function Layout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close overlays on route change
  useEffect(() => {
    setCartOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Centralised body scroll lock
  useEffect(() => {
    const locked = cartOpen || mobileOpen;
    document.body.classList.toggle('menu-open', locked);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [cartOpen, mobileOpen]);

  const openCart = () => {
    setMobileOpen(false);
    setCartOpen(true);
  };

  return (
    <div className="app">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <AnnouncementBar />
      <Header
        onOpenCart={openCart}
        mobileOpen={mobileOpen}
        onToggleMobile={() => { setCartOpen(false); setMobileOpen((v) => !v); }}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <main id="main-content" tabIndex={-1}>
        <Outlet context={{ openCart }} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export type LayoutContext = {
  openCart: () => void;
};
