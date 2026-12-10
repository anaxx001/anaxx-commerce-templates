import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { brand } from '../config/brand';

export default function OurStoryPage() {
  usePageMeta({
    title: 'Our Story',
    description: 'Learn about NÉRIA SKIN — a premium contemporary skincare destination built around thoughtful routines, calm confidence, and everyday care.',
    canonicalPath: '/our-story',
  });
  useScrollReveal([]);

  return (
    <>
      <div className="page-hero page-hero--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Our Story</span>
          </nav>
        </div>
      </div>

      <section className="about-hero" aria-labelledby="about-heading">
        <div className="about-hero__media">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&h=1600&fit=crop&auto=format&q=80"
            alt="A calm skincare moment with naturally radiant skin"
            sizes="(max-width: 980px) 100vw, 50vw"
          />
        </div>
        <div className="about-hero__content">
          <p className="eyebrow reveal">Our Story</p>
          <h1 className="about-hero__heading reveal reveal-delay-1" id="about-heading">
            Skincare that feels like <span style={{ fontStyle: 'italic', color: '#3E5A50' }}>you.</span>
          </h1>
          <p className="about-hero__text reveal reveal-delay-2">
            {brand.name} was created around a simple belief: caring for your skin should feel considered, not complicated. We bring together a curated selection of essentials designed to fit naturally into real routines — the kind you actually look forward to.
          </p>
          <p className="about-hero__text reveal reveal-delay-2" style={{ marginTop: '18px' }}>
            We believe confidence isn’t about perfection. It’s about the quiet comfort of knowing you’ve taken a moment for yourself — and chosen products that feel good to use, every day.
          </p>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">What we believe</p>
            <h2 className="section-heading__title" id="values-heading">A more thoughtful approach.</h2>
            <p className="section-heading__desc">
              Every choice we make is guided by care, clarity, and a respect for your personal ritual.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card reveal">
              <span className="value-card__num">01</span>
              <h3 className="value-card__title">Considered curation</h3>
              <p className="value-card__text">
                We focus on essentials that earn their place on your shelf — products chosen for how they feel, how they fit, and how they complement a daily routine.
              </p>
            </div>
            <div className="value-card reveal reveal-delay-1">
              <span className="value-card__num">02</span>
              <h3 className="value-card__title">Honest beauty</h3>
              <p className="value-card__text">
                We believe in clear, responsible product information. No exaggerated promises — just thoughtful descriptions that help you choose what feels right for your skin.
              </p>
            </div>
            <div className="value-card reveal reveal-delay-2">
              <span className="value-card__num">03</span>
              <h3 className="value-card__title">Ritual, not rush</h3>
              <p className="value-card__text">
                Skincare is more than a routine — it’s a small daily moment of care. We’re here to make that moment feel calm, beautiful, and genuinely yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="about-image-band" aria-label="NÉRIA SKIN brand imagery">
        <div className="about-image-band__item">
          <img
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&h=1100&fit=crop&auto=format&q=80"
            alt="Premium skincare products arranged with care"
            loading="lazy"
          />
        </div>
        <div className="about-image-band__item">
          <img
            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&h=1100&fit=crop&auto=format&q=80"
            alt="A gentle skincare application moment"
            loading="lazy"
          />
        </div>
        <div className="about-image-band__item">
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&h=1100&fit=crop&auto=format&q=80"
            alt="Soft skincare texture in a minimal composition"
            loading="lazy"
          />
        </div>
      </div>

      <section className="about-quote">
        <div className="container about-quote__inner reveal">
          <p className="about-quote__text">
            “A little more care, <em>a lot more confidence.</em>”
          </p>
          <p className="about-quote__by">The Néria Skin philosophy</p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="reveal" style={{ maxWidth: '620px', margin: '0 auto' }}>
            <p className="eyebrow eyebrow--center">Begin your ritual</p>
            <h2 className="section-heading__title" style={{ marginBottom: '18px' }}>
              Your skin, thoughtfully cared for.
            </h2>
            <p style={{ fontSize: '0.96rem', lineHeight: 1.85, color: '#5A5E59', marginBottom: '28px' }}>
              Explore the collection and discover essentials that fit the way you live.
            </p>
            <Link to="/shop" className="btn btn--primary">Explore the Collection</Link>
          </div>
        </div>
      </section>
    </>
  );
}
