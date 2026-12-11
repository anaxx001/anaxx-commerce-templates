import { useLocation } from 'react-router-dom';
import Hero from '../components/home/Hero';
import ShopByCategory from '../components/home/ShopByCategory';
import FeaturedProducts from '../components/home/FeaturedProducts';
import BrandStory from '../components/home/BrandStory';
import SkinConcerns from '../components/home/SkinConcerns';
import FeaturedRoutines from '../components/home/FeaturedRoutines';
import PromoBanner from '../components/home/PromoBanner';
import Newsletter from '../components/home/Newsletter';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { seo } from '../config/brand';

export default function HomePage() {
  const location = useLocation();
  usePageMeta({
    title: undefined,
    description: seo.defaultDescription,
    canonicalPath: '/',
  });
  // Re-run reveal on navigation (including hash changes)
  useScrollReveal([location.pathname, location.hash]);

  return (
    <>
      <Hero />
      <ShopByCategory />
      <FeaturedProducts />
      <BrandStory />
      <SkinConcerns />
      <FeaturedRoutines />
      <PromoBanner />
      <Newsletter />
    </>
  );
}
