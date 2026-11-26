import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CategorySlug, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { TrustBar } from '../components/TrustBar';

type PriceRange = 'all' | 'under-40' | '40-60' | 'over-60';
type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (searchParams.get('category') as CategorySlug | null) || 'all';
  const initialFilter = searchParams.get('filter') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>(initialCategory);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [onlySale, setOnlySale] = useState(initialFilter === 'sale');
  const [onlyBestSellers, setOnlyBestSellers] = useState(initialFilter === 'bestsellers');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  // Sync with URL changes from navbar dropdowns
  useEffect(() => {
    const cat = (searchParams.get('category') as CategorySlug | null) || 'all';
    const filter = searchParams.get('filter') || '';
    const q = searchParams.get('q') || '';
    setSelectedCategory(cat);
    setOnlySale(filter === 'sale');
    setOnlyBestSellers(filter === 'bestsellers');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', '36', '37', '38', '39', '40', 'One Size'];
  const colorGroups = [
    { label: 'All Colors', value: 'all', hex: '#EADBCB' },
    { label: 'Black & Charcoal', value: 'dark', hex: '#252124' },
    { label: 'Cream & White', value: 'light', hex: '#F3EEE8' },
    { label: 'Rose & Blush', value: 'rose', hex: '#C58F94' },
    { label: 'Beige & Camel', value: 'beige', hex: '#C7B299' },
  ];

  const matchesColorGroup = (hex: string, group: string) => {
    if (group === 'all') return true;
    const h = hex.toLowerCase();
    if (group === 'dark') return ['#231f22', '#262123', '#252124', '#2b2b31', '#282528', '#383437', '#2f3f57', '#4b3b36', '#43332f'].includes(h);
    if (group === 'light') return ['#efe6dc', '#f3eee8', '#ede4d9', '#f7f4f0', '#eae0d2', '#f3ece4', '#f0e8de', '#efe7dc', '#efe2df'].includes(h);
    if (group === 'rose') return ['#ddb2af', '#b9787f', '#eed6d3', '#c58f94', '#b87b78', '#eadbd7', '#e8cfcb'].includes(h);
    if (group === 'beige') return ['#cbb6a1', '#c7b299', '#e1d4c5', '#8f776b', '#d3c0ab', '#ded2c3', '#c7b09b', '#7a5243'].includes(h);
    return true;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (onlySale && !p.isOnSale) return false;
      if (onlyBestSellers && !p.isBestSeller) return false;
      if (priceRange === 'under-40' && p.price >= 40) return false;
      if (priceRange === '40-60' && (p.price < 40 || p.price > 60)) return false;
      if (priceRange === 'over-60' && p.price <= 60) return false;
      if (selectedSize !== 'all' && !p.sizes.includes(selectedSize)) return false;
      if (
        selectedColor !== 'all' &&
        !p.swatches.some((sw) => matchesColorGroup(sw.hex, selectedColor))
      ) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortOrder === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [
    selectedCategory,
    onlySale,
    onlyBestSellers,
    priceRange,
    selectedSize,
    selectedColor,
    searchQuery,
    sortOrder,
  ]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setPriceRange('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setOnlySale(false);
    setOnlyBestSellers(false);
    setSearchQuery('');
    setSortOrder('featured');
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    priceRange !== 'all' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all' ||
    onlySale ||
    onlyBestSellers ||
    searchQuery.trim().length > 0;

  return (
    <div className="bg-[#FDFBFA] min-h-screen">
      {/* Editorial Page Header */}
      <div className="bg-[#F8F1EE] border-b border-[#EDE0DC] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1.5">
              CURATED WARDROBE
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#2B2326]">
              {onlySale
                ? 'Seasonal Sale Edit'
                : onlyBestSellers
                  ? 'Best Sellers'
                  : selectedCategory === 'all'
                    ? 'All Styles'
                    : CATEGORIES.find((c) => c.slug === selectedCategory)?.label || 'Collection'}
            </h1>
            <p className="text-sm text-[#6E5F63] mt-1.5 max-w-lg">
              Soft silhouettes, tailored essentials, and thoughtful pieces crafted for everyday
              comfort.
            </p>
          </div>
          <p className="text-xs font-medium text-[#6E5F63] tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} pieces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Top Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EFE7E3]">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setOnlySale(false);
                setOnlyBestSellers(false);
                setSearchParams({});
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all' && !onlySale && !onlyBestSellers
                  ? 'bg-[#A85D66] text-white'
                  : 'bg-[#F7E9E6] text-[#4A3D40] hover:bg-[#F1DCD8]'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setOnlySale(false);
                  setOnlyBestSellers(false);
                  setSearchParams({ category: cat.slug });
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#A85D66] text-white'
                    : 'bg-[#F7E9E6] text-[#4A3D40] hover:bg-[#F1DCD8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setOnlySale((v) => !v);
                setOnlyBestSellers(false);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlySale
                  ? 'bg-[#A85D66] text-white'
                  : 'bg-[#F7E9E6] text-[#A85D66] hover:bg-[#F1DCD8]'
              }`}
            >
              On Sale
            </button>
          </div>

          {/* Search + Sort + Filter Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-4 h-4 text-[#8C7B7E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search styles..."
                aria-label="Filter products by keyword"
                className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#E6D9D5] text-xs text-[#2B2326] placeholder:text-[#9B8B8E] focus:outline-none focus:border-[#A85D66]"
              />
            </div>

            <button
              type="button"
              onClick={() => setFiltersExpanded((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filtersExpanded
                  ? 'border-[#A85D66] bg-[#F7E9E6] text-[#A85D66]'
                  : 'border-[#E6D9D5] bg-white text-[#4A3D40] hover:border-[#A85D66]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              aria-label="Sort products"
              className="px-4 py-2 rounded-full bg-white border border-[#E6D9D5] text-xs font-medium text-[#4A3D40] focus:outline-none focus:border-[#A85D66] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Expandable Fine Filters (Price, Size, Color) */}
        {filtersExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-5 rounded-2xl bg-[#F8F1EE] border border-[#EDE0DC] grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Price Filter */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A85D66] mb-2.5">
                Price Range
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'all', label: 'Any Price' },
                  { value: 'under-40', label: 'Under $40' },
                  { value: '40-60', label: '$40 – $60' },
                  { value: 'over-60', label: 'Over $60' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPriceRange(opt.value as PriceRange)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                      priceRange === opt.value
                        ? 'bg-[#2B2326] text-white'
                        : 'bg-white text-[#5D4F52] border border-[#E6D9D5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A85D66] mb-2.5">
                Size
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSize('all')}
                  className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                    selectedSize === 'all'
                      ? 'bg-[#2B2326] text-white'
                      : 'bg-white text-[#5D4F52] border border-[#E6D9D5]'
                  }`}
                >
                  All
                </button>
                {allSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#2B2326] text-white'
                        : 'bg-white text-[#5D4F52] border border-[#E6D9D5]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A85D66] mb-2.5">
                Color Palette
              </p>
              <div className="flex flex-wrap gap-2">
                {colorGroups.map((cg) => (
                  <button
                    key={cg.value}
                    type="button"
                    onClick={() => setSelectedColor(cg.value)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                      selectedColor === cg.value
                        ? 'bg-[#2B2326] text-white'
                        : 'bg-white text-[#5D4F52] border border-[#E6D9D5]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/15"
                      style={{ backgroundColor: cg.hex }}
                    />
                    <span>{cg.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {hasActiveFilters && (
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#A85D66] hover:text-[#924D56] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear all filters</span>
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-8">
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-[#F8F1EE] rounded-2xl border border-[#EDE0DC]">
              <h2 className="font-serif-display text-2xl text-[#2B2326]">No styles found</h2>
              <p className="text-sm text-[#6E5F63] mt-2">
                Try adjusting your category, size, or search filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#A85D66] text-white text-sm font-medium hover:bg-[#924D56] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>

      <TrustBar />
    </div>
  );
};
