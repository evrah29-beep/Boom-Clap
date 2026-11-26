import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { HeroSection } from '../components/HeroSection';
import { CategoryRow } from '../components/CategoryRow';
import { ProductCard } from '../components/ProductCard';
import { SpecialOfferBanner } from '../components/SpecialOfferBanner';
import { TrustBar } from '../components/TrustBar';

export const HomePage: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div>
      <HeroSection />
      <CategoryRow />

      {/* Best Sellers Section (matching screenshot) */}
      <section aria-labelledby="best-sellers-heading" className="py-10 sm:py-14 bg-[#FDFBFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1.5">
                BEST SELLERS
              </p>
              <h2
                id="best-sellers-heading"
                className="font-serif-display text-3xl sm:text-[34px] font-medium text-[#2B2326] tracking-tight"
              >
                Most Loved Styles
              </h2>
            </div>

            <Link
              to="/shop"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#4A3D40] hover:text-[#A85D66] transition-colors self-start sm:self-auto"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {bestSellers.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <SpecialOfferBanner />
      <TrustBar />
    </div>
  );
};
