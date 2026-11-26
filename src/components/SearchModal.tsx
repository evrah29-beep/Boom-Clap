import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { FashionArtwork } from './FashionArtwork';

const QUICK_TERMS = ['Midi Dress', 'Blazer', 'Knit Sweater', 'Wide Leg', 'Tote', 'Loafers'];

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(id);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSelectProduct = (slug: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(`/product/${slug}`);
  };

  const handleViewAllResults = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#2B2326]/35 backdrop-blur-[2px] z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Search store"
            className="fixed inset-x-0 top-0 z-50 bg-[#FDFBFA] border-b border-[#EFE7E3] shadow-2xl"
          >
            <div className="max-w-4xl mx-auto px-5 sm:px-8 py-6">
              <form onSubmit={handleViewAllResults} className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#A85D66] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${STORE_CONFIG.brandName} styles, fabrics, or categories...`}
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#2B2326] placeholder:text-[#9B8B8E] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 rounded-full text-[#6E5F63] hover:text-[#2B2326] hover:bg-[#F7E9E6] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#7A6B6F] mr-1">Popular:</span>
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 rounded-full bg-[#F7E9E6] hover:bg-[#F3DCD8] text-xs text-[#5D4F52] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {results.length === 0 ? (
                  <p className="col-span-full text-sm text-[#6E5F63] py-4">
                    No pieces matched &ldquo;{query}&rdquo;. Try browsing our full collection.
                  </p>
                ) : (
                  results.slice(0, 4).map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectProduct(product.slug)}
                      className="text-left group cursor-pointer"
                    >
                      <div className="aspect-[4/4.4] rounded-xl overflow-hidden bg-[#EADBCB]/50 mb-2">
                        <FashionArtwork
                          garmentType={product.garmentType}
                          colorHex={product.swatches[0].hex}
                          accentHex={product.swatches[0].accentHex}
                        />
                      </div>
                      <p className="text-xs font-medium text-[#2B2326] group-hover:text-[#A85D66] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#6E5F63] tabular-nums">
                        {STORE_CONFIG.currencySymbol}
                        {product.price.toFixed(2)}
                      </p>
                    </button>
                  ))
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#EFE7E3] flex justify-end">
                <button
                  type="button"
                  onClick={handleViewAllResults}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A85D66] hover:text-[#924D56] cursor-pointer"
                >
                  <span>View all matching pieces in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
