import { useState } from 'react';
import { newsletter } from '../../config/brand';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (newsletter.mode === 'mailto') {
      const subject = encodeURIComponent('NÉRIA SKIN — Newsletter Subscription Request');
      const body = encodeURIComponent(
        `Hello NÉRIA SKIN,\n\nPlease add me to your updates list.\n\nEmail: ${trimmed}\n\nThank you.`
      );
      window.location.href = `mailto:${newsletter.recipientEmail}?subject=${subject}&body=${body}`;
      setFeedback({ type: 'ok', text: newsletter.successNote });
      setEmail('');
      return;
    }

    setFeedback({ type: 'error', text: 'Subscriptions are not configured yet. Please contact us directly.' });
  };

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter__inner">
          <div className="reveal">
            <p className="eyebrow">{newsletter.eyebrow}</p>
            <h2 className="newsletter__heading" id="newsletter-heading">
              {newsletter.heading}
            </h2>
            <p className="newsletter__text">{newsletter.text}</p>
          </div>

          <div className="reveal reveal-delay-1">
            {newsletter.mode === 'disabled' ? (
              <p className="newsletter__note">
                Newsletter subscriptions are not active yet. For updates, email us at{' '}
                <a href={`mailto:${newsletter.recipientEmail}`} style={{ color: 'var(--forest)', textDecoration: 'underline' }}>
                  {newsletter.recipientEmail}
                </a>.
              </p>
            ) : (
              <form className="newsletter__form" onSubmit={onSubmit} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="newsletter__field">
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    className="newsletter__input"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn--primary">
                    Subscribe
                  </button>
                </div>
                <p className="newsletter__note">{newsletter.privacyNote}</p>
                {feedback && (
                  <p className={`newsletter__feedback${feedback.type === 'error' ? ' newsletter__feedback--error' : ''}`} role="status">
                    {feedback.text}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
