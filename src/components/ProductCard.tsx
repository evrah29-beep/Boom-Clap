import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { FashionArtwork } from './FashionArtwork';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const reducedMotion = usePrefersReducedMotion();
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);

  const activeSwatch = product.swatches[selectedSwatchIdx] || product.swatches[0];
  const wishlisted = isWishlisted(product.id);
  const fullStars = Math.floor(product.rating);
  const hasHalf = product.rating - fullStars >= 0.4;

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, {
      colorIndex: selectedSwatchIdx,
      size: product.sizes[Math.min(1, product.sizes.length - 1)],
      quantity: 1,
      openDrawer: true,
    });
  };

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      {/* Image Card Surface */}
      <div className="relative aspect-[4/4.6] w-full rounded-[14px] overflow-hidden bg-[#EADBCB]/60 shadow-[0_2px_10px_rgba(43,35,38,0.04)] group-hover:shadow-[0_12px_28px_rgba(43,35,38,0.09)] transition-shadow duration-300">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
            <FashionArtwork
              garmentType={product.garmentType}
              colorHex={activeSwatch.hex}
              accentHex={activeSwatch.accentHex}
            />
          </div>
        </Link>

        {/* Discount Badge (top-left, matching screenshot) */}
        {product.discountLabel && (
          <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#A85D66] text-white text-[11px] font-medium tabular-nums shadow-sm">
            {product.discountLabel}
          </span>
        )}

        {/* Wishlist Heart Button (top-right, matching screenshot) */}
        <motion.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#2B2326] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-[#A85D66] text-[#A85D66]' : 'text-[#5D4F52]'
            }`}
            strokeWidth={1.7}
          />
        </motion.button>

        {/* Quick-Add Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-250 pointer-events-none group-hover:pointer-events-auto">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2.5 px-4 rounded-full bg-[#FDFBFA]/95 hover:bg-[#A85D66] text-[#2B2326] hover:text-white text-xs font-medium shadow-md backdrop-blur-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add · {product.sizes[Math.min(1, product.sizes.length - 1)]}</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="pt-3.5 flex flex-col gap-1">
        <Link
          to={`/product/${product.slug}`}
          className="text-[14.5px] font-medium text-[#2B2326] hover:text-[#A85D66] transition-colors truncate"
        >
          {product.name}
        </Link>

        {/* Price Line */}
        <div className="flex items-center gap-2 text-[14px] tabular-nums">
          <span
            className={`font-semibold ${
              product.oldPrice ? 'text-[#A85D66]' : 'text-[#2B2326]'
            }`}
          >
            {STORE_CONFIG.currencySymbol}
            {product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-[12.5px] text-[#9B8B8E] line-through">
              {STORE_CONFIG.currencySymbol}
              {product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Rating Stars + Review Count */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
            {[0, 1, 2, 3, 4].map((starIdx) => {
              const filled = starIdx < fullStars || (starIdx === fullStars && hasHalf);
              return (
                <Star
                  key={starIdx}
                  className={`w-3 h-3 ${
                    filled
                      ? 'fill-[#DF9E43] text-[#DF9E43]'
                      : 'fill-[#E8DFDA] text-[#E8DFDA]'
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[11.5px] text-[#7A6B6F] tabular-nums">
            ({product.reviewCount})
          </span>
        </div>

        {/* Interactive Color Swatches */}
        <div className="flex items-center gap-1.5 mt-1.5">
          {product.swatches.map((swatch, idx) => (
            <button
              key={swatch.name}
              type="button"
              onClick={() => setSelectedSwatchIdx(idx)}
              title={swatch.name}
              aria-label={`Select color ${swatch.name}`}
              className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                selectedSwatchIdx === idx
                  ? 'ring-1 ring-offset-2 ring-[#2B2326] scale-105'
                  : 'ring-1 ring-black/10 hover:scale-110'
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
};
