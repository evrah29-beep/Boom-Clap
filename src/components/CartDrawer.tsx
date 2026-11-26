import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { FashionArtwork } from './FashionArtwork';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
  } = useStore();
  const navigate = useNavigate();

  const threshold = STORE_CONFIG.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);
  const unlockedFreeShipping = cartSubtotal >= threshold;

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#2B2326]/35 backdrop-blur-[2px] z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FDFBFA] z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#EFE7E3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#A85D66]" strokeWidth={1.7} />
                <h2 className="font-serif-display text-xl font-medium text-[#2B2326]">
                  Your Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-2 rounded-full text-[#6E5F63] hover:text-[#2B2326] hover:bg-[#F7E9E6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="px-6 py-3.5 bg-[#F8F1EE] border-b border-[#EDE0DC]">
              <div className="flex items-center gap-2 text-xs text-[#4A3D40] mb-2">
                <Truck className="w-4 h-4 text-[#A85D66] shrink-0" />
                {unlockedFreeShipping ? (
                  <span>
                    You&apos;ve unlocked <strong className="text-[#A85D66]">Free Shipping</strong>!
                  </span>
                ) : (
                  <span className="tabular-nums">
                    Add{' '}
                    <strong className="text-[#A85D66]">
                      {STORE_CONFIG.currencySymbol}
                      {remaining.toFixed(2)}
                    </strong>{' '}
                    more for free shipping
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E7D8D3] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="h-full rounded-full bg-[#A85D66]"
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F7E9E6] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#A85D66]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-lg text-[#2B2326]">Your bag is empty</h3>
                  <p className="text-sm text-[#6E5F63] mt-1 max-w-xs">
                    Discover dresses, effortless knits, and tailored favorites crafted for every day.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium transition-colors"
                  >
                    Browse Collection
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-4 border-b border-[#F2EAE6] last:border-none"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 h-24 rounded-xl overflow-hidden bg-[#EADBCB]/50 shrink-0"
                    >
                      <FashionArtwork
                        garmentType={item.garmentType}
                        colorHex={item.colorHex}
                        accentHex={item.accentHex}
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="text-sm font-medium text-[#2B2326] hover:text-[#A85D66] transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#6E5F63] mt-0.5">
                            {item.colorName} · Size {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#9B8B8E] hover:text-[#A85D66] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E5D7D3] rounded-full bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium tabular-nums text-[#2B2326]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#2B2326] tabular-nums">
                          {STORE_CONFIG.currencySymbol}
                          {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#EFE7E3] bg-[#FDFBFA] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#6E5F63]">
                    <span>Shipping</span>
                    <span>{unlockedFreeShipping ? 'Free' : '$5.95'}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold text-[#2B2326]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {STORE_CONFIG.currencySymbol}
                      {cartSubtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 px-6 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(168,93,102,0.25)] transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
