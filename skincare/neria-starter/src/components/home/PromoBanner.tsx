import { Link } from 'react-router-dom';
import { promoBanner } from '../../config/brand';

export default function PromoBanner() {
  if (!promoBanner.enabled) return null;

  return (
    <section className="promo-banner" aria-labelledby="promo-heading">
      <div className="promo-banner__grid">
        <div className="promo-banner__content reveal">
          <p className="eyebrow eyebrow--light">{promoBanner.eyebrow}</p>
          <h2 className="promo-banner__heading" id="promo-heading">
            {promoBanner.heading}
          </h2>
          <p className="promo-banner__text">{promoBanner.text}</p>
          <div>
            <Link to={promoBanner.ctaHref} className="btn btn--outline-light">
              {promoBanner.ctaLabel}
            </Link>
          </div>
        </div>
        <div className="promo-banner__media reveal reveal-delay-1">
          <img
            src={promoBanner.image.src}
            alt={promoBanner.image.alt}
            className="promo-banner__img"
            loading="lazy"
            sizes="(max-width: 980px) 100vw, 55vw"
          />
        </div>
      </div>
    </section>
  );
}
