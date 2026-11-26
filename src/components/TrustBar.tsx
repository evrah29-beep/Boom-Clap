import React from 'react';
import { motion } from 'motion/react';
import { Headphones, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const TrustIcon: React.FC<{ icon: 'truck' | 'shield' | 'refresh' | 'headphones' }> = ({ icon }) => {
  const cls = 'w-6 h-6 text-[#2B2326] shrink-0';
  switch (icon) {
    case 'truck':
      return <Truck className={cls} strokeWidth={1.5} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.5} />;
    case 'refresh':
      return <RefreshCw className={cls} strokeWidth={1.5} />;
    case 'headphones':
      return <Headphones className={cls} strokeWidth={1.5} />;
  }
};

export const TrustBar: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section aria-label="Store guarantees" className="py-10 bg-[#FDFBFA] border-t border-[#F0E8E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EAE1DC]">
          {STORE_CONFIG.trustItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex items-center justify-start sm:justify-center gap-4 py-4 sm:py-3 px-4"
            >
              <TrustIcon icon={item.icon} />
              <div>
                <h3 className="text-[14px] font-medium text-[#2B2326]">{item.title}</h3>
                <p className="text-xs text-[#6E5F63] mt-0.5">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
