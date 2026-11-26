import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Leaf, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TrustBar } from '../components/TrustBar';
import { FashionArtwork } from '../components/FashionArtwork';
import { MagneticButton } from '../components/MagneticButton';

export const AboutPage: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="bg-[#FDFBFA] min-h-screen">
      {/* Editorial Story Hero */}
      <section className="bg-[#F8F1EE] border-b border-[#EDE0DC] py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66]">
              OUR ATELIER STORY
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#2B2326] leading-tight text-balance">
              Crafted For Effortless{' '}
              <span className="font-script-accent text-[1.15em] font-normal">Everyday Poise</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5D4F52] leading-relaxed">
              Born from a desire to make thoughtful tailoring feel as soft as loungewear,{' '}
              {STORE_CONFIG.brandName} designs timeless silhouettes in warm neutrals, gentle blush
              tones, and breathable natural fibers.
            </p>
            <p className="text-sm sm:text-base text-[#5D4F52] leading-relaxed">
              Every piece—from our floral midi dresses to relaxed linen-blend blazers—is fitted on
              real women and finished with delicate interior details made to stay in your wardrobe
              for years.
            </p>
            <div className="pt-2">
              <Link to="/shop">
                <MagneticButton className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium shadow-md cursor-pointer">
                  <span>Explore The Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
              <FashionArtwork garmentType="elegant-blazer" colorHex="#C7B299" accentHex="#A78F75" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md mt-8">
              <FashionArtwork
                garmentType="silk-slip-dress"
                colorHex="#B9787F"
                accentHex="#9A5960"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="py-16 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1.5">
            WHAT GUIDES US
          </p>
          <h2 className="font-serif-display text-3xl font-medium text-[#2B2326]">
            Designed With Intention
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              icon: Leaf,
              title: 'Natural & Responsible Fibers',
              copy: 'We prioritize organic cotton, Normandy flax linen, and EcoVero satin selected for softness and longevity.',
            },
            {
              icon: Heart,
              title: 'Tailored For Real Movement',
              copy: 'Hidden elastic waist insets, breathable linings, and thoughtful drape ensure every silhouette moves with you.',
            },
            {
              icon: Sparkles,
              title: 'Small-Batch Production',
              copy: 'Curated seasonal capsules avoid overproduction so each dress, knit, and coat receives attentive finishing.',
            },
          ].map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="p-7 rounded-2xl bg-white border border-[#EFE7E3] space-y-3"
            >
              <div className="w-11 h-11 rounded-full bg-[#F7E9E6] flex items-center justify-center text-[#A85D66]">
                <pillar.icon className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif-display text-xl text-[#2B2326]">{pillar.title}</h3>
              <p className="text-sm text-[#6E5F63] leading-relaxed">{pillar.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <TrustBar />
    </div>
  );
};
