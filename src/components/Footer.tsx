import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Instagram, Mail, MapPin, Send } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CATEGORIES } from '../data/products';
import { BrandLogo } from './BrandMark';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#F8F1EE] border-t border-[#EDE0DC] text-[#4A3D40]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#6E5F63] max-w-xs">
              Thoughtfully tailored silhouettes, airy natural fabrics, and soft feminine warmth
              designed for every version of your day.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white border border-[#E8D8D4] flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] hover:border-[#A85D66] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                aria-label={`Email ${STORE_CONFIG.brandName}`}
                className="w-9 h-9 rounded-full bg-white border border-[#E8D8D4] flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] hover:border-[#A85D66] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Boutique Location"
                className="w-9 h-9 rounded-full bg-white border border-[#E8D8D4] flex items-center justify-center text-[#5D4F52] hover:text-[#A85D66] hover:border-[#A85D66] transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85D66] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:text-[#A85D66] transition-colors">
                  All Collection
                </Link>
              </li>
              {CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="hover:text-[#A85D66] transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/shop?filter=sale" className="hover:text-[#A85D66] transition-colors">
                  Seasonal Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85D66] mb-4">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#A85D66] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#A85D66] transition-colors">
                  Fabric & Craft
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#A85D66] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=bestsellers" className="hover:text-[#A85D66] transition-colors">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85D66]">
              Join The List
            </h4>
            <p className="text-sm text-[#6E5F63]">
              Receive early access to seasonal drops, styling notes, and 15% off your first order.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 pt-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white border border-[#E5D7D3] text-sm text-[#2B2326] placeholder:text-[#9E8E92] focus:outline-none focus:border-[#A85D66]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-5 py-2.5 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <span>Join</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            {error && <p className="text-xs text-[#A85D66]">{error}</p>}
            {subscribed && (
              <p className="text-xs text-[#4F6F52] inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                Welcome to {STORE_CONFIG.brandName}. Check your inbox for your welcome code.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Payment Icons */}
        <div className="mt-12 pt-6 border-t border-[#E6D7D3] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A6B6F]">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded bg-white border border-[#E8D8D4] font-medium text-[#4A3D40]">
              VISA
            </span>
            <span className="px-2.5 py-1 rounded bg-white border border-[#E8D8D4] font-medium text-[#4A3D40]">
              Mastercard
            </span>
            <span className="px-2.5 py-1 rounded bg-white border border-[#E8D8D4] font-medium text-[#4A3D40]">
              Apple Pay
            </span>
            <span className="px-2.5 py-1 rounded bg-white border border-[#E8D8D4] font-medium text-[#4A3D40]">
              COD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
