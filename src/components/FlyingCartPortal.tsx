import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

export const FlyingCartPortal: React.FC = () => {
  const { flyingItems } = useStore();

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {flyingItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              x: item.fromX - 18,
              y: item.fromY - 18,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: item.toX - 10,
              y: item.toY - 10,
              scale: 0.35,
              opacity: 0.25,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
            style={{ backgroundColor: item.colorHex }}
          >
            <span className="text-[10px] text-white font-bold">♡</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
