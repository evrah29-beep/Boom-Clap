import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Menu,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandMark';

const AnnouncementIcon: React.FC<{ icon: 'truck' | 'refresh' | 'shield' }> = ({ icon }) => {
  switch (icon) {
    case 'truck':
      return <Truck className="w-3.5 h-3.5 text-[#5D4F52]" strokeWidth={1.6} />;
    case 'refresh':
      return <RefreshCw className="w-3.5 h-3.5 text-[#5D4F52]" strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className="w-3.5 h-3.5 text-[#5D4F52]" strokeWidth={1.6} />;
  }
};

export const Navbar: React.FC = () => {
  const { cartCount, cartIconRef, setCartOpen, setSearchOpen, setAccountOpen } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [openDropdown, setOpenDropdown] = useState<'shop' | 'categories' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomeActive = location.pathname === '/';
  const isShopActive = location.pathname.startsWith('/shop') && !location.search.includes('category=');
  const isCategoriesActive = location.search.includes('category=');
  const isAboutActive = location.pathname === '/about';
  const isContactActive = location.pathname === '/contact';

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Blush Announcement Bar */}
      <div className="bg-[#F3E3E0] border-b border-[#EBD5D1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 flex items-center justify-center sm:justify-between gap-4 text-[11.5px] sm:text-xs text-[#4A3D40]">
          {STORE_CONFIG.announcementItems.map((item, idx) => (
            <div
              key={item.id}
              className={`items-center gap-2 whitespace-nowrap ${
                idx === 0 ? 'flex' : 'hidden sm:flex'
              }`}
            >
              <AnnouncementIcon icon={item.icon} />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main White Sticky Navbar */}
      <div className="bg-[#FDFBFA]/95 backdrop-blur-md border-b border-[#EFE7E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu button + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 -ml-2 text-[#2B2326] hover:text-[#A85D66] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="focus-visible:outline-2 focus-visible:outline-[#A85D66] rounded-md">
              <BrandLogo />
            </Link>
          </div>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-[14px] font-normal text-[#4D4144]"
          >
            <NavLink
              to="/"
              className={`relative py-1.5 transition-colors hover:text-[#2B2326] whitespace-nowrap shrink-0 ${
                isHomeActive ? 'text-[#2B2326] font-medium' : ''
              }`}
            >
              Home
              {isHomeActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#2B2326] rounded-full"
                />
              )}
            </NavLink>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('shop')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => navigate('/shop')}
                aria-expanded={openDropdown === 'shop'}
                className={`relative py-1.5 inline-flex items-center gap-1 transition-colors hover:text-[#2B2326] whitespace-nowrap shrink-0 cursor-pointer ${
                  isShopActive ? 'text-[#2B2326] font-medium' : ''
                }`}
              >
                <span>Shop</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#7A6B6F] transition-transform duration-200 ${
                    openDropdown === 'shop' ? 'rotate-180' : ''
                  }`}
                />
                {isShopActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#2B2326] rounded-full"
                  />
                )}
              </button>

              <AnimatePresence>
                {openDropdown === 'shop' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-52 z-50"
                  >
                    <div className="bg-[#FDFBFA] rounded-2xl shadow-[0_14px_34px_rgba(43,35,38,0.1)] border border-[#EFE7E3] py-2">
                      {[
                        { label: 'All Styles', to: '/shop' },
                        { label: 'Best Sellers', to: '/shop?filter=bestsellers' },
                        { label: 'Seasonal Sale', to: '/shop?filter=sale' },
                        { label: 'Dresses & Evening', to: '/shop?category=dresses' },
                        { label: 'Tailored Jackets', to: '/shop?category=jackets' },
                      ].map((link) => (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-[13.5px] text-[#4D4144] hover:text-[#A85D66] hover:bg-[#F7E9E6]/60 transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('categories')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'categories' ? null : 'categories'))
                }
                aria-expanded={openDropdown === 'categories'}
                className={`relative py-1.5 inline-flex items-center gap-1 transition-colors hover:text-[#2B2326] whitespace-nowrap shrink-0 cursor-pointer ${
                  isCategoriesActive ? 'text-[#2B2326] font-medium' : ''
                }`}
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#7A6B6F] transition-transform duration-200 ${
                    openDropdown === 'categories' ? 'rotate-180' : ''
                  }`}
                />
                {isCategoriesActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#2B2326] rounded-full"
                  />
                )}
              </button>

              <AnimatePresence>
                {openDropdown === 'categories' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-56 z-50"
                  >
                    <div className="bg-[#FDFBFA] rounded-2xl shadow-[0_14px_34px_rgba(43,35,38,0.1)] border border-[#EFE7E3] py-2">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/shop?category=${cat.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between px-4 py-2 text-[13.5px] text-[#4D4144] hover:text-[#A85D66] hover:bg-[#F7E9E6]/60 transition-colors"
                        >
                          <span>{cat.label}</span>
                          <span className="text-[11px] text-[#9B8B8E]">→</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/about"
              className={`relative py-1.5 transition-colors hover:text-[#2B2326] whitespace-nowrap shrink-0 ${
                isAboutActive ? 'text-[#2B2326] font-medium' : ''
              }`}
            >
              About
              {isAboutActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#2B2326] rounded-full"
                />
              )}
            </NavLink>

            <NavLink
              to="/contact"
              className={`relative py-1.5 transition-colors hover:text-[#2B2326] whitespace-nowrap shrink-0 ${
                isContactActive ? 'text-[#2B2326] font-medium' : ''
              }`}
            >
              Contact
              {isContactActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#2B2326] rounded-full"
                />
              )}
            </NavLink>
          </nav>

          {/* Right Action Icons: Search, Account, Cart with Rose Badge */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="p-2 rounded-full text-[#2B2326] hover:text-[#A85D66] hover:bg-[#F7E9E6]/60 transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.65} />
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account and wishlist"
              className="p-2 rounded-full text-[#2B2326] hover:text-[#A85D66] hover:bg-[#F7E9E6]/60 transition-colors cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.65} />
            </button>
            <button
              ref={cartIconRef}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative p-2 rounded-full text-[#2B2326] hover:text-[#A85D66] hover:bg-[#F7E9E6]/60 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.65} />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#A85D66] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#2B2326]/35 backdrop-blur-[2px] z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#FDFBFA] z-50 p-6 flex flex-col shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#EFE7E3]">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-[#6E5F63] hover:text-[#2B2326] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All', to: '/shop' },
                  { label: 'Seasonal Sale', to: '/shop?filter=sale' },
                  { label: 'About', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-[15px] font-medium text-[#2B2326] hover:bg-[#F3E3E0]/60 hover:text-[#A85D66] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-4 mt-4 border-t border-[#EFE7E3]">
                  <p className="px-3 text-[11px] uppercase tracking-[0.18em] text-[#A85D66] mb-2">
                    Categories
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/shop?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="px-3 py-2 rounded-lg text-sm text-[#5D4F52] hover:bg-[#F3E3E0]/60 hover:text-[#A85D66]"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
