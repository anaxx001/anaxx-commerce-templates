import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useCatalogue } from '../../lib/catalogue';
import type { Product } from '../../types';

/**
 * Routines are editorial groupings, not catalogue rows: each card names the
 * categories it layers, and the products are pulled from whatever the store
 * actually stocks. `offset` picks a different product from the same category
 * so cards do not repeat the same hero item.
 */
interface RoutineDef {
  eyebrow: string;
  name: string;
  description: string;
  picks: { category: string; offset?: number }[];
}

const routines: RoutineDef[] = [
  {
    eyebrow: 'The AM Ritual',
    name: 'Morning Essentials',
    description: 'A simple, refreshing start to the day. Cleanse, treat, moisturise, and protect.',
    picks: [
      { category: 'cleansers' },
      { category: 'serums' },
      { category: 'moisturisers' },
      { category: 'sunscreens' },
    ],
  },
  {
    eyebrow: 'The PM Ritual',
    name: 'Evening Routine',
    description: 'A calming wind-down ritual that leaves skin feeling clean, nourished, and cared for.',
    picks: [
      { category: 'cleansers', offset: 1 },
      { category: 'toners' },
      { category: 'moisturisers', offset: 1 },
    ],
  },
  {
    eyebrow: 'Daily Comfort',
    name: 'Daily Hydration',
    description: 'Layered hydration for skin that feels soft, plump, and comfortably refreshed.',
    picks: [
      { category: 'toners', offset: 1 },
      { category: 'serums', offset: 1 },
      { category: 'moisturisers' },
    ],
  },
  {
    eyebrow: 'Daily Defence',
    name: 'Sun Protection Essentials',
    description: 'Lightweight daily protection options to make SPF the easiest step in your routine.',
    picks: [{ category: 'sunscreens' }, { category: 'sunscreens', offset: 1 }],
  },
];

export default function FeaturedRoutines() {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { products, status } = useCatalogue();

  const byCategory = (category: string): Product[] => products.filter((p) => p.category === category);

  const resolvePicks = (def: RoutineDef): Product[] => {
    const picked = def.picks
      .map(({ category, offset = 0 }) => {
        const list = byCategory(category);
        return list.length > 0 ? list[offset % list.length] : undefined;
      })
      .filter((p): p is Product => Boolean(p));
    // Same product can be reached twice (e.g. two picks from one category);
    // keep the order but never show it twice.
    return picked.filter((p, i) => picked.findIndex((other) => other.id === p.id) === i);
  };

  const visible = routines
    .map((def) => ({ def, items: resolvePicks(def) }))
    .filter(({ items }) => items.length >= 2);

  if (status !== 'ready' || visible.length === 0) return null;

  const handleAddRoutine = (name: string, items: Product[]) => {
    const available = items.filter((p) => p.inStock && !(p.variants && p.variants.length > 0));
    if (available.length === 0) {
      showToast('These products are currently unavailable.');
      return;
    }
    available.forEach((p) => addItem(p, 1));
    showToast(`${name} added to your bag (${available.length} item${available.length === 1 ? '' : 's'}).`);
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
              Thoughtfully paired essentials to help you build a routine that feels effortless, morning to night.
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
          {visible.map(({ def, items }) => {
            const total = items.reduce((sum, p) => sum + p.price, 0);
            return (
              <article className="routine-card reveal" key={def.name}>
                <span className="routine-card__eyebrow">{def.eyebrow}</span>
                <h3 className="routine-card__name">{def.name}</h3>
                <p className="routine-card__desc">{def.description}</p>

                <ol className="routine-card__steps">
                  {items.map((p, i) => (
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
                    onClick={() => handleAddRoutine(def.name, items)}
                    aria-label={`Add ${def.name} routine to bag`}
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
