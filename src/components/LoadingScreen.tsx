import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { STORE_CONFIG } from '../config/storeConfig';
import { BrandIcon } from './BrandMark';

export const LoadingScreen: React.FC<{ visible: boolean }> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[60] bg-[#FDFBFA] flex flex-col items-center justify-center gap-3"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.85, 1.06, 1], opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <BrandIcon className="w-12 h-12 mb-2" />
            <span className="font-serif-display text-3xl text-[#2B2326] tracking-tight">
              {STORE_CONFIG.brandName}
            </span>
            <span className="text-xs text-[#7A6B6F] tracking-[0.12em] uppercase mt-1">
              {STORE_CONFIG.tagline}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
