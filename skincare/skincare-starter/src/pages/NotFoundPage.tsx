import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page not found',
    description: 'The page you were looking for could not be found.',
    canonicalPath: '/404',
  });

  return (
    <div className="shop-layout">
      <div className="container">
        <div className="no-results" style={{ padding: '80px 20px' }}>
          <p className="eyebrow eyebrow--center" style={{ justifyContent: 'center', marginBottom: '16px' }}>404</p>
          <h1 className="no-results__title" style={{ fontSize: '2.4rem' }}>This page has wandered off.</h1>
          <p className="no-results__text">
            The page you’re looking for doesn’t exist or may have been moved. Let’s get you back to something beautiful.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--primary">Go Home</Link>
            <Link to="/shop" className="btn btn--outline">Shop the Collection</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
