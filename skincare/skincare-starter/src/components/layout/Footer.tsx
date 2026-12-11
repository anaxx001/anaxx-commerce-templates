import { Link } from 'react-router-dom';
import { brand, contact, social, navigation } from '../../config/brand';
import { getWhatsAppLink } from '../../utils/whatsapp';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M18 3h-3a5 5 0 0 0-5 5v3H7v4h3v6h4v-6h3.5l.5-4H14V8a1 1 0 0 1 1-1h3V3z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.04.88.1V9.01a6.33 6.33 0 0 0-.88-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.16 8.16 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.02-.06z"/>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-brand__name">NÉRIA SKIN</span>
            <p className="footer-brand__desc">{brand.longDescription}</p>
            <div className="footer-socials" aria-label="Social media">
              <a className="footer-social" href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a className="footer-social" href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a className="footer-social" href={social.x} target="_blank" rel="noopener noreferrer" aria-label="X">
                <XIcon />
              </a>
              <a className="footer-social" href={social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Shop</h3>
            <ul className="footer-links">
              {navigation.footerShop.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Information</h3>
            <ul className="footer-links">
              {navigation.footerInfo.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <span className="label">WhatsApp</span>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="label">Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="label">Location</span>
                <span>{contact.address}</span>
              </li>
              <li>
                <span className="label">Hours</span>
                <span>{contact.hours}</span>
              </li>
            </ul>
            <p className="footer-contact-note">{contact.whatsappNote}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom__copy">
            &copy; {year} {brand.name}. All rights reserved.
          </p>
          <p className="footer-bottom__note">
            Prices in Nigerian Naira (NGN). Orders confirmed manually via WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
