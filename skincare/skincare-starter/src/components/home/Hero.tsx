import { Link } from 'react-router-dom';
import { hero } from '../../config/brand';

export default function Hero() {
  const lines = hero.headline.split('\n');

  return (
    <section className="hero" aria-label="NÉRIA SKIN campaign introduction">
      <div className="hero__grid">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow hero-animate hero-animate--d1">
            {hero.eyebrow}
          </p>

          <h1 className="hero__heading hero-animate hero-animate--d2">
            {lines.map((line, i) => (
              <span
                key={i}
                className={`hero__heading-line${i === 1 ? ' hero__heading-line--italic' : ''}`}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="hero__subtext hero-animate hero-animate--d3">
            {hero.subtext}
          </p>

          <div className="hero__actions hero-animate hero-animate--d4">
            <Link to={hero.primaryCta.href} className="btn btn--primary">
              {hero.primaryCta.label}
            </Link>
            <Link to={hero.secondaryCta.href} className="btn btn--outline">
              {hero.secondaryCta.label}
            </Link>
          </div>

          <div className="hero__note hero-animate hero-animate--d5">
            <div className="hero__note-item">
              <span className="hero__note-value">16</span>
              <span className="hero__note-label">Curated essentials</span>
            </div>
            <div className="hero__note-item">
              <span className="hero__note-value">6</span>
              <span className="hero__note-label">Skincare categories</span>
            </div>
            <div className="hero__note-item">
              <span className="hero__note-value">Everyday</span>
              <span className="hero__note-label">Ritual-focused care</span>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__media-frame hero-media-animate">
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              className="hero__media-img"
              fetchPriority="high"
              decoding="async"
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="hero__media-overlay" aria-hidden="true" />
          </div>

          <div className="hero__floating hero-animate hero-animate--d5">
            <span className="hero__floating-label">The Néria Ritual</span>
            <p className="hero__floating-title">Thoughtful care, beautifully simple.</p>
            <p className="hero__floating-text">
              Skincare essentials chosen for how they feel, fit, and support your everyday glow.
            </p>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
