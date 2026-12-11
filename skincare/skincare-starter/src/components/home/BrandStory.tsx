import { Link } from 'react-router-dom';
import { brandStory, hero } from '../../config/brand';

export default function BrandStory() {
  return (
    <section className="section section--ivory" aria-labelledby="story-heading">
      <div className="container">
        <div className="story-layout">
          <div className="story-layout__media reveal">
            <div className="story-layout__img-wrap">
              <img
                src={brandStory.image.src}
                alt={brandStory.image.alt}
                className="story-layout__img"
                loading="lazy"
                sizes="(max-width: 980px) 100vw, 45vw"
              />
            </div>
            <div className="story-layout__inset" aria-hidden="true">
              <img
                src={hero.detailImage.src}
                alt=""
                loading="lazy"
              />
            </div>
          </div>

          <div className="story-layout__content reveal reveal-delay-1">
            <p className="eyebrow">{brandStory.eyebrow}</p>
            <h2 className="story-layout__heading" id="story-heading">
              {brandStory.heading}
            </h2>
            {brandStory.paragraphs.map((p, i) => (
              <p className="story-layout__text" key={i}>
                {p}
              </p>
            ))}
            <div style={{ marginTop: '28px' }}>
              <Link to={brandStory.ctaHref} className="link-arrow">
                {brandStory.ctaLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="story-layout__signature">
              <span className="story-layout__signature-mark">Néria</span>
              <span className="story-layout__signature-label">Premium contemporary skincare</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
