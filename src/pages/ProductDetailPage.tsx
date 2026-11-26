import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronRight, Heart, Minus, Plus, ShoppingBag, Star, ZoomIn } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { FashionArtwork } from '../components/FashionArtwork';
import { ProductCard } from '../components/ProductCard';
import { MagneticButton } from '../components/MagneticButton';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] || 'M'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'fabric' | 'shipping'>('description');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [addedFeedback, setAddedFeedback] = useState(false);

  const addButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] || 'M');
    setQuantity(1);
    setIsZoomed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const activeSwatch = product.swatches[selectedColorIdx] || product.swatches[0];
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);
  const fallbackRelated =
    related.length >= 4
      ? related
      : [
          ...related,
          ...PRODUCTS.filter((p) => p.id !== product.id && !related.includes(p)).slice(
            0,
            4 - related.length
          ),
        ];

  const handleMouseMoveGallery = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToBag = () => {
    addToCart(product, {
      size: selectedSize,
      colorIndex: selectedColorIdx,
      quantity,
      openDrawer: true,
      sourceElement: addButtonRef.current,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="bg-[#FDFBFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#7A6B6F] mb-7">
          <Link to="/" className="hover:text-[#A85D66]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#A85D66]">
            {product.categoryLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2B2326] font-medium truncate">{product.name}</span>
        </nav>

        {/* Contiguous 2-Column PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Gallery with Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setIsZoomed((z) => !z)}
              onMouseMove={handleMouseMoveGallery}
              onMouseLeave={() => setIsZoomed(false)}
              className={`relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#EADBCB]/55 border border-[#EFE7E3] ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <div
                className="w-full h-full transition-transform duration-300 ease-out"
                style={{
                  transform: isZoomed ? 'scale(1.65)' : 'scale(1)',
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
              >
                <FashionArtwork
                  garmentType={product.garmentType}
                  colorHex={activeSwatch.hex}
                  accentHex={activeSwatch.accentHex}
                />
              </div>

              {product.discountLabel && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#A85D66] text-white text-xs font-medium tabular-nums">
                  {product.discountLabel}
                </span>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed((z) => !z);
                }}
                aria-label="Toggle gallery zoom"
                className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-xs text-[#2B2326] inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#A85D66]" />
                <span>{isZoomed ? 'Reset Zoom' : 'Click to Zoom'}</span>
              </button>
            </div>

            {/* Colorway Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.swatches.map((sw, idx) => (
                <button
                  key={sw.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedColorIdx === idx
                      ? 'border-[#A85D66] shadow-sm'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <FashionArtwork
                    garmentType={product.garmentType}
                    colorHex={sw.hex}
                    accentHex={sw.accentHex}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A85D66] mb-1.5">
                {product.categoryLabel}
              </p>
              <h1 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#2B2326]">
                {product.name}
              </h1>

              {/* Price + Rating */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-2xl font-semibold text-[#A85D66]">
                    {STORE_CONFIG.currencySymbol}
                    {product.price.toFixed(2)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-base text-[#9B8B8E] line-through">
                      {STORE_CONFIG.currencySymbol}
                      {product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#DF9E43] text-[#DF9E43]"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#6E5F63] tabular-nums">
                    {product.rating.toFixed(1)} · {product.reviewCount} reviews
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#5D4F52]">{product.description}</p>

            {/* Color Picker */}
            <div>
              <p className="text-xs font-medium text-[#2B2326] mb-2.5">
                Color: <span className="text-[#6E5F63] font-normal">{activeSwatch.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.swatches.map((sw, idx) => (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select color ${sw.name}`}
                    className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                      selectedColorIdx === idx
                        ? 'ring-2 ring-offset-2 ring-[#A85D66] scale-105'
                        : 'ring-1 ring-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-medium text-[#2B2326]">
                  Size: <span className="text-[#6E5F63] font-normal">{selectedSize}</span>
                </p>
                <span className="text-xs text-[#A85D66]">True to size</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[46px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#2B2326] text-white'
                        : 'bg-white border border-[#E5D7D3] text-[#4A3D40] hover:border-[#A85D66]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart + Wishlist */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-[#E5D7D3] rounded-full bg-white h-12 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div ref={addButtonRef} className="flex-1 min-w-[200px]">
                <MagneticButton
                  onClick={handleAddToBag}
                  className="w-full h-12 px-7 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium shadow-[0_8px_22px_rgba(168,93,102,0.28)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </MagneticButton>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="w-12 h-12 rounded-full border border-[#E5D7D3] bg-white hover:border-[#A85D66] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wishlisted ? 'fill-[#A85D66] text-[#A85D66]' : 'text-[#5D4F52]'
                  }`}
                />
              </button>
            </div>

            {/* Description / Fabric / Shipping Tabs */}
            <div className="pt-4 border-t border-[#EFE7E3]">
              <div className="flex items-center gap-6 border-b border-[#EFE7E3]">
                {[
                  { id: 'description', label: 'Details' },
                  { id: 'fabric', label: 'Fabric & Care' },
                  { id: 'shipping', label: 'Shipping' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setActiveTab(tab.id as 'description' | 'fabric' | 'shipping')
                    }
                    className={`pb-3 text-xs font-medium uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'border-[#A85D66] text-[#A85D66]'
                        : 'border-transparent text-[#7A6B6F] hover:text-[#2B2326]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm text-[#5D4F52] leading-relaxed">
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'fabric' && (
                  <div className="space-y-2">
                    <ul className="list-disc pl-5 space-y-1">
                      {product.fabricDetails.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <p className="text-xs text-[#7A6B6F] pt-1">
                      Care: {product.careInstructions}
                    </p>
                  </div>
                )}
                {activeTab === 'shipping' && (
                  <p>
                    Complimentary standard shipping on orders over{' '}
                    {STORE_CONFIG.currencySymbol}
                    {STORE_CONFIG.freeShippingThreshold}. Easy 30-day returns and exchanges on
                    unworn items with tags attached.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-[#EFE7E3]">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1.5">
            COMPLETE THE LOOK
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#2B2326] mb-7">
            You May Also Love
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {fallbackRelated.map((rel, idx) => (
              <ProductCard key={rel.id} product={rel} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
