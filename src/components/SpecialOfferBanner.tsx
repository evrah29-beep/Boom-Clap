import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MagneticButton } from './MagneticButton';

const BANNER_IMG = '/src/assets/images/banner_special_offer_1795714895017.jpg';

export const SpecialOfferBanner: React.FC = () => {
  const navigate = useNavigate();
  const reducedMotion = usePrefersReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section className="py-10 sm:py-14 bg-[#FDFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl bg-[#F6EAE7] border border-[#EFE0DD] min-h-[310px] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Copy Column */}
          <div className="lg:col-span-5 px-7 sm:px-12 py-10 lg:py-12 relative z-20 flex flex-col justify-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-2.5">
              SPECIAL OFFER
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#2B2326] leading-tight">
              Up to 50% Off
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5D4F52] max-w-xs leading-relaxed">
              Refresh your wardrobe with our exclusive seasonal sale.
            </p>
            <div className="mt-6">
              <MagneticButton
                onClick={() => navigate('/shop?filter=sale')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium shadow-[0_8px_20px_rgba(168,93,102,0.22)] transition-colors cursor-pointer"
              >
                <span>Shop Sale</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Real Photo Stage + Swinging "Good Vibes Only ♡" Tag */}
          <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[290px] lg:min-h-[320px] overflow-hidden">
            {!imgError ? (
              <>
                <img
                  src={BANNER_IMG}
                  alt="Folded knit sweaters and seasonal dress rack"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
                {/* Soft blush fade blending left edge smoothly into copy area */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-36"
                  style={{
                    background:
                      'linear-gradient(to right, #F6EAE7 0%, rgba(246,234,231,0.7) 45%, rgba(246,234,231,0) 100%)',
                  }}
                />
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-[#F6EAE7] to-[#EAD7D2]" />
            )}

            {/* Gently Swinging Hanging Paper Tag */}
            <div
              className={`absolute left-[38%] sm:left-[34%] top-0 z-20 ${
                reducedMotion ? '' : 'animate-pendulum'
              }`}
            >
              <div className="w-[1.5px] h-10 sm:h-12 bg-[#C7B7B2] mx-auto" />
              <div className="w-[88px] sm:w-[96px] px-3 py-3.5 rounded-xl bg-[#FBF2EF]/95 backdrop-blur-xs border border-[#EBDAD6] shadow-[0_10px_22px_rgba(43,35,38,0.16)] text-center relative">
                <span className="block w-2.5 h-2.5 rounded-full bg-[#EAD6D1] border border-[#D4BCB7] mx-auto -mt-1.5 mb-1.5" />
                <p className="font-serif-display text-[13.5px] sm:text-[14px] leading-snug text-[#4A3B3D]">
                  Good
                  <br />
                  Vibes
                  <br />
                  Only
                </p>
                <span className="inline-block mt-1 text-[#A85D66] text-xs">♡</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
