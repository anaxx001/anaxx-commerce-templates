import { Link } from 'react-router-dom';
import { getProductBySlug } from '../../data/products';
import { formatPrice } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import type { Product } from '../../types';

interface RoutineDef {
  eyebrow: string;
  name: string;
  description: string;
  productSlugs: string[];
}

const routines: RoutineDef[] = [
  {
    eyebrow: 'The AM Ritual',
    name: 'Morning Essentials',
    description: 'A simple, refreshing start to the day — cleanse, hydrate, moisturise, and protect.',
    productSlugs: [
      'gentle-cloud-cleanser',
      'hydra-dew-serum',
      'daily-comfort-moisturiser',
      'invisible-shield-spf-50',
    ],
  },
  {
    eyebrow: 'The PM Ritual',
    name: 'Evening Routine',
    description: 'A calming wind-down ritual that leaves skin feeling clean, nourished, and cared for.',
    productSlugs: [
      'soft-melt-cleansing-balm',
      'balance-niacinamide-serum',
      'barrier-silk-cream',
    ],
  },
  {
    eyebrow: 'Daily Comfort',
    name: 'Daily Hydration',
    description: 'Layered hydration for skin that feels soft, plump, and comfortably refreshed.',
    productSlugs: [
      'rose-petal-toning-essence',
      'hydra-dew-serum',
      'daily-comfort-moisturiser',
    ],
  },
  {
    eyebrow: 'Daily Defence',
    name: 'Sun Protection Essentials',
    description: 'Lightweight daily protection options to make SPF the easiest step in your routine.',
    productSlugs: [
      'invisible-shield-spf-50',
      'glow-guard-spf-30',
      'mineral-veil-spf-50',
    ],
  },
];

function resolveProducts(slugs: string[]): Product[] {
  return slugs.map((s) => getProductBySlug(s)).filter((p): p is Product => Boolean(p));
}

export default function FeaturedRoutines() {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAddRoutine = (routine: RoutineDef, products: Product[]) => {
    const available = products.filter((p) => p.inStock && !(p.variants && p.variants.length > 0));
    if (available.length === 0) {
      showToast('These products are currently unavailable.');
      return;
    }
    available.forEach((p) => addItem(p, 1));
    showToast(`${routine.name} added to your bag (${available.length} item${available.length === 1 ? '' : 's'}).`);
  };

  return (
    <section className="section section--white" id="routines" aria-labelledby="routines-heading">
      <div className="container">
        <div className="routines-header reveal">
          <div className="section-heading">
            <p className="eyebrow">Curated Routines</p>
            <h2 className="section-heading__title" id="routines-heading">
              Rituals made simple.
            </h2>
            <p className="section-heading__desc">
              Thoughtfully paired essentials to help you build a routine that feels effortless — morning to night.
            </p>
          </div>
          <Link to="/shop" className="link-arrow">
            Shop all products
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="routines-grid">
          {routines.map((routine) => {
            const products = resolveProducts(routine.productSlugs);
            const total = products.reduce((sum, p) => sum + p.price, 0);
            return (
              <article className="routine-card reveal" key={routine.name}>
                <span className="routine-card__eyebrow">{routine.eyebrow}</span>
                <h3 className="routine-card__name">{routine.name}</h3>
                <p className="routine-card__desc">{routine.description}</p>

                <ol className="routine-card__steps">
                  {products.map((p, i) => (
                    <li className="routine-card__step" key={p.id}>
                      <span className="routine-card__step-num">0{i + 1}</span>
                      <Link to={`/product/${p.slug}`}>{p.name}</Link>
                    </li>
                  ))}
                </ol>

                <div className="routine-card__footer">
                  <div>
                    <span className="routine-card__total-label">Routine total</span>
                    <span className="routine-card__total">{formatPrice(total)}</span>
                  </div>
                  <button
                    type="button"
                    className="routine-card__action"
                    onClick={() => handleAddRoutine(routine, products)}
                    aria-label={`Add ${routine.name} routine to bag`}
                  >
                    Add routine
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p style={{ marginTop: '24px', fontSize: '0.74rem', color: '#727670', lineHeight: 1.75, maxWidth: '720px' }} className="reveal">
          Routines are suggested product groupings for everyday cosmetic care. Individual results vary. These suggestions are not medical advice.
        </p>
      </div>
    </section>
  );
}
