import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Package, ShoppingBag, Trash2, User, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { FashionArtwork } from './FashionArtwork';

export const AccountDrawer: React.FC = () => {
  const {
    isAccountOpen,
    setAccountOpen,
    wishlist,
    toggleWishlist,
    addToCart,
    orders,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAccountOpen(false)}
            className="fixed inset-0 bg-[#2B2326]/35 backdrop-blur-[2px] z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Account and Wishlist"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FDFBFA] z-50 shadow-2xl flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#EFE7E3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <User className="w-5 h-5 text-[#A85D66]" strokeWidth={1.7} />
                <h2 className="font-serif-display text-xl font-medium text-[#2B2326]">
                  Wishlist &amp; Orders
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account drawer"
                className="p-2 rounded-full text-[#6E5F63] hover:text-[#2B2326] hover:bg-[#F7E9E6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-7">
              {/* Saved Wishlist Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A85D66] flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-[#A85D66]" />
                    <span>Saved Favorites ({savedProducts.length})</span>
                  </h3>
                </div>

                {savedProducts.length === 0 ? (
                  <p className="text-sm text-[#6E5F63] bg-[#F8F1EE] rounded-xl p-4">
                    Tap the heart icon on any style to save it here for later.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {savedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white border border-[#EFE7E3]"
                      >
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setAccountOpen(false)}
                          className="w-14 h-16 rounded-lg overflow-hidden shrink-0"
                        >
                          <FashionArtwork
                            garmentType={product.garmentType}
                            colorHex={product.swatches[0].hex}
                            accentHex={product.swatches[0].accentHex}
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={() => setAccountOpen(false)}
                            className="text-sm font-medium text-[#2B2326] hover:text-[#A85D66] truncate block"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#6E5F63] tabular-nums mt-0.5">
                            {STORE_CONFIG.currencySymbol}
                            {product.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setAccountOpen(false);
                              addToCart(product, { openDrawer: true });
                            }}
                            aria-label={`Add ${product.name} to bag`}
                            className="p-2 rounded-full bg-[#F7E9E6] text-[#A85D66] hover:bg-[#A85D66] hover:text-white transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="p-2 rounded-full text-[#9B8B8E] hover:text-[#A85D66] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Demo Orders */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A85D66] flex items-center gap-1.5 mb-3">
                  <Package className="w-3.5 h-3.5" />
                  <span>Recent Orders</span>
                </h3>
                {orders.length === 0 ? (
                  <p className="text-sm text-[#6E5F63] bg-[#F8F1EE] rounded-xl p-4">
                    No demo orders placed yet. Complete checkout to preview your order receipt.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 rounded-xl bg-white border border-[#EFE7E3] space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#2B2326] tabular-nums">
                            {order.id}
                          </span>
                          <span className="text-xs text-[#A85D66] font-medium">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E5F63]">
                          {order.date} · {order.itemsCount} item{order.itemsCount === 1 ? '' : 's'} ·{' '}
                          {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}
                        </p>
                        <p className="text-sm font-semibold text-[#2B2326] tabular-nums">
                          {STORE_CONFIG.currencySymbol}
                          {order.total.toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
