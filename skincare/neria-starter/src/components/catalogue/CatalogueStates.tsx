import type { ReactNode } from 'react';

/**
 * Shared catalogue states: skeleton while the store_products fetch runs,
 * a visible, retryable failure notice, and an empty state for a store
 * that has no visible products yet.
 *
 * They use the template's existing surfaces (product-grid sizing, no-results
 * block, btn styles) so nothing here reintroduces a different look.
 */

export function CatalogueSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="product-grid" aria-busy="true" aria-live="polite">
      {Array.from({ length: count }).map((_, i) => (
        <div className="product-card product-card--skeleton" key={i}>
          <div className="product-card__media skeleton-block" />
          <div className="skeleton-line skeleton-line--sm" />
          <div className="skeleton-line skeleton-line--lg" />
          <div className="skeleton-line" />
        </div>
      ))}
      <span className="visually-hidden">Loading products</span>
    </div>
  );
}

interface ErrorProps {
  message?: string | null;
  onRetry: () => void;
  compact?: boolean;
}

export function CatalogueError({ message, onRetry, compact = false }: ErrorProps) {
  return (
    <div className={`catalogue-notice catalogue-notice--error${compact ? ' catalogue-notice--compact' : ''}`} role="alert">
      <h2 className="no-results__title">We couldn&rsquo;t load the products</h2>
      <p className="no-results__text">
        The product feed didn&rsquo;t respond. Your connection or our product database may be briefly
        unavailable. Nothing was lost, try again.
      </p>
      {message && <p className="catalogue-notice__detail">{message}</p>}
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export function CatalogueEmpty({ children }: { children?: ReactNode }) {
  return (
    <div className="no-results">
      <h2 className="no-results__title">No products yet</h2>
      <p className="no-results__text">
        This store&rsquo;s catalogue is being set up. New pieces will appear here as soon as they are
        published.
      </p>
      {children}
    </div>
  );
}

interface GateProps {
  status: 'loading' | 'ready' | 'error';
  error?: string | null;
  reload: () => void;
  /** True when the fetch succeeded but the store has no visible products. */
  isEmpty?: boolean;
  skeletonCount?: number;
  children: ReactNode;
}

/**
 * One place to branch on catalogue status so every page behaves the same:
 * skeleton, failure notice with retry, empty state, or the real content.
 */
export function CatalogueGate({
  status,
  error,
  reload,
  isEmpty = false,
  skeletonCount = 4,
  children,
}: GateProps) {
  if (status === 'loading') return <CatalogueSkeleton count={skeletonCount} />;
  if (status === 'error') return <CatalogueError message={error} onRetry={reload} />;
  if (isEmpty) return <CatalogueEmpty />;
  return <>{children}</>;
}
