import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/products';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CategoryIcon } from './CategoryIcon';

export const CategoryRow: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section aria-label="Shop by category" className="py-12 sm:py-14 bg-[#FDFBFA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-[#A85D66] rounded-2xl p-2"
              >
                <div className="w-[96px] h-[96px] sm:w-[106px] sm:h-[106px] rounded-full bg-[#F7E9E6] group-hover:bg-[#F3DCD8] flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_24px_rgba(168,93,102,0.14)]">
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <CategoryIcon category={cat.slug} className="w-11 h-11" />
                  </div>
                </div>
                <h3 className="mt-3.5 text-[15px] font-medium text-[#2B2326] group-hover:text-[#A85D66] transition-colors">
                  {cat.label}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#6E5F63] group-hover:text-[#A85D66] transition-colors">
                  <span>Shop Now</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
