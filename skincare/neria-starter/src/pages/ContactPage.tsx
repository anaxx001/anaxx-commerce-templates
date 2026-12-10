import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, brand } from '../config/brand';
import { getWhatsAppLink, isWhatsAppConfigured } from '../utils/whatsapp';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  usePageMeta({
    title: 'Contact',
    description: 'Get in touch with NÉRIA SKIN for product guidance, order questions, or general enquiries. Reach us via WhatsApp or email.',
    canonicalPath: '/contact',
  });
  useScrollReveal([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const subject = encodeURIComponent(`NÉRIA SKIN Enquiry — ${name.trim()}`);
    const body = encodeURIComponent(
      `Hello ${brand.name},\n\n${message.trim()}\n\n---\nName: ${name.trim()}\nEmail: ${email.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus({ type: 'success', text: 'Your email app should open with your message ready to send.' });
  };

  const waConfigured = isWhatsAppConfigured();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <p className="eyebrow page-hero__eyebrow">Get in touch</p>
          <h1 className="page-hero__title">We’re here to help.</h1>
          <p className="page-hero__desc">
            Have a question about a product or your routine? Reach out — we’ll be happy to guide you.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout">
          <div className="contact-card reveal">
            <h2 className="contact-card__title">Contact details</h2>
            <p className="contact-card__intro">
              For product guidance and order enquiries, WhatsApp is the fastest way to reach us.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail__label">WhatsApp</span>
                <p className="contact-detail__value">
                  <a href={getWhatsAppLink('Hello NÉRIA SKIN, I have a question about your products.')} target="_blank" rel="noopener noreferrer">
                    {contact.phoneDisplay}
                  </a>
                </p>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__label">Email</span>
                <p className="contact-detail__value">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__label">Location</span>
                <p className="contact-detail__value">{contact.address}</p>
              </div>
              <div className="contact-detail">
                <span className="contact-detail__label">Hours</span>
                <p className="contact-detail__value">{contact.hours}</p>
              </div>
            </div>

            <p className="contact-card__note">
              {contact.whatsappNote}
              {!waConfigured && (
                <>
                  <br /><br />
                  <strong>Note:</strong> The WhatsApp number is currently a placeholder. Update it in <code>src/config/brand.ts</code> before going live.
                </>
              )}
            </p>

            <div style={{ marginTop: '24px' }}>
              <a
                href={getWhatsAppLink('Hello NÉRIA SKIN, I would like some product guidance.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-form-wrap reveal reveal-delay-1">
            <h2 className="contact-form-wrap__title">Send a message</h2>
            <p className="contact-form-wrap__intro">
              Prefer email? Send us a note and we’ll get back to you during business hours. This form opens your email app with your message pre-filled.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-name">Full name</label>
                  <input
                    id="contact-name"
                    className="form-input"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    className="form-input"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  name="message"
                  placeholder="How can we help?"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {status && (
                <div className={`form-status ${status.type === 'success' ? 'form-status--success' : 'form-status--error'}`} role="status">
                  {status.text}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn--primary">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
