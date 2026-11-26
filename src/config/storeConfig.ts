export interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineBottomPrefix: string;
  headlineScriptWord: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
  noteLine1: string;
  noteLine2: string;
  noteLine3?: string;
  isInteractiveModel?: boolean;
  accentGradient: string;
  showcaseGarment?: 'floral-midi-dress' | 'ribbed-knit-sweater' | 'elegant-blazer' | 'silk-slip-dress';
}

export const STORE_CONFIG = {
  // Brand Identity (edit here to rebrand the entire store)
  brandName: 'Ella-Store',
  tagline: 'Fashion for every you',
  email: 'hello@ella-store.example',
  phone: '+1 (555) 234-8910',
  address: '418 Mercer St, Suite 4B, New York, NY',

  // Commerce Settings
  currencySymbol: '$',
  freeShippingThreshold: 50,
  taxRate: 0.08,

  // Theme Colors (kept synced with src/index.css)
  colors: {
    background: '#FDFBFA',
    blush: '#F3E3E0',
    blushSoft: '#F7E9E6',
    rosePrimary: '#A85D66',
    roseHover: '#924D56',
    heroBeige: '#EADBCB',
    charcoal: '#2B2326',
    mutedBrown: '#6E5F63',
  },

  // Hero Interactive Assets (place your files inside /public/hero/ and /public/audio/)
  heroAssets: {
    idleImage: '/hero/model.png',
    danceVideo: '/hero/dance.mp4',
    audioTrack: '/audio/boom-clap.mp3',
  },

  // Timestamps (in seconds) during boom-clap.mp3 where automatic BOOM party-poppers fire
  beatTimes: [3.2, 6.4, 9.6, 12.8, 16.0, 19.2, 22.4, 25.6],

  // Hero Slider Configuration
  heroSlides: [
    {
      id: 'slide-1',
      eyebrow: 'NEW COLLECTION',
      headlineTop: 'Style That',
      headlineBottomPrefix: 'Feels Like ',
      headlineScriptWord: 'You ♡',
      description:
        "Discover the latest trends in women's fashion. From everyday looks to special moments.",
      ctaLabel: 'Shop Now',
      ctaLink: '/shop',
      noteLine1: 'Better Outfits',
      noteLine2: 'Happier Days',
      noteLine3: '♡',
      isInteractiveModel: true,
      accentGradient: 'from-[#EADBCB] via-[#E5D2BE] to-[#DFC8B2]',
    },
    {
      id: 'slide-2',
      eyebrow: 'AUTUMN CAPSULE',
      headlineTop: 'Soft Layers',
      headlineBottomPrefix: 'Made For ',
      headlineScriptWord: 'Glow',
      description:
        'Breathable ribbed knits, tailored linen, and warm neutral silhouettes designed to move with you.',
      ctaLabel: 'Explore Knits',
      ctaLink: '/shop?category=tops',
      noteLine1: 'Warm Textures',
      noteLine2: 'Effortless Ease',
      noteLine3: '♡',
      isInteractiveModel: false,
      accentGradient: 'from-[#EFE2D6] via-[#E9D5C6] to-[#E2C8B6]',
      showcaseGarment: 'ribbed-knit-sweater',
    },
    {
      id: 'slide-3',
      eyebrow: 'EVENING EDIT',
      headlineTop: 'Timeless Poise',
      headlineBottomPrefix: 'Dressed In ',
      headlineScriptWord: 'Grace',
      description:
        'Fluid midi dresses and structured blazers that transition seamlessly from sunlit brunches to candlelit dinners.',
      ctaLabel: 'View Dresses',
      ctaLink: '/shop?category=dresses',
      noteLine1: 'Curated Pieces',
      noteLine2: 'Modern Muse',
      noteLine3: '♡',
      isInteractiveModel: false,
      accentGradient: 'from-[#F1E4E0] via-[#EAD7D1] to-[#E3C8C0]',
      showcaseGarment: 'floral-midi-dress',
    },
  ] as HeroSlideConfig[],

  announcementItems: [
    { id: 'shipping', text: 'Free shipping on orders over $50', icon: 'truck' as const },
    { id: 'returns', text: '30-day easy returns', icon: 'refresh' as const },
    { id: 'secure', text: 'Secure payments', icon: 'shield' as const },
  ],

  trustItems: [
    {
      id: 'free-shipping',
      title: 'Free Shipping',
      subtitle: 'On orders over $50',
      icon: 'truck' as const,
    },
    {
      id: 'secure-payment',
      title: 'Secure Payment',
      subtitle: '100% secure checkout',
      icon: 'shield' as const,
    },
    {
      id: 'easy-returns',
      title: 'Easy Returns',
      subtitle: '30-day returns policy',
      icon: 'refresh' as const,
    },
    {
      id: 'support',
      title: '24/7 Support',
      subtitle: "We're here to help",
      icon: 'headphones' as const,
    },
  ],
};
