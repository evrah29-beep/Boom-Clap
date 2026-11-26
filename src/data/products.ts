export type CategorySlug = 'dresses' | 'tops' | 'pants' | 'jackets' | 'bags' | 'shoes';

export type GarmentType =
  | 'floral-midi-dress'
  | 'ribbed-knit-sweater'
  | 'elegant-blazer'
  | 'wide-leg-pants'
  | 'silk-slip-dress'
  | 'poplin-wrap-blouse'
  | 'pleated-trousers'
  | 'trench-coat'
  | 'quilted-tote'
  | 'slingback-heels'
  | 'cashmere-cardigan'
  | 'crossbody-bag'
  | 'leather-loafers'
  | 'cropped-tweed-jacket';

export interface ColorSwatch {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  discountLabel?: string;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isOnSale?: boolean;
  garmentType: GarmentType;
  swatches: ColorSwatch[];
  sizes: string[];
  description: string;
  fabricDetails: string[];
  careInstructions: string;
  badge?: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'dresses', label: 'Dresses', description: 'Fluid midis, slip silhouettes & daytime florals' },
  { slug: 'tops', label: 'Tops', description: 'Ribbed knits, silk camisoles & sculpted blouses' },
  { slug: 'pants', label: 'Pants', description: 'High-waisted wide legs & tailored trousers' },
  { slug: 'jackets', label: 'Jackets', description: 'Relaxed blazers, trenches & textured outerwear' },
  { slug: 'bags', label: 'Bags', description: 'Supple totes & structured everyday crossbodies' },
  { slug: 'shoes', label: 'Shoes', description: 'Cushioned slingbacks & artisanal leather loafers' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'floral-midi-dress',
    name: 'Floral Midi Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    price: 39.99,
    oldPrice: 49.99,
    discountLabel: '-20%',
    rating: 5.0,
    reviewCount: 124,
    isBestSeller: true,
    isOnSale: true,
    garmentType: 'floral-midi-dress',
    swatches: [
      { name: 'Midnight Floral', hex: '#231F22', accentHex: '#D88C84' },
      { name: 'Warm Cream', hex: '#EFE6DC', accentHex: '#A85D66' },
      { name: 'Blush Rose', hex: '#DDB2AF', accentHex: '#7A4249' },
      { name: 'Twilight Navy', hex: '#2F3F57', accentHex: '#E5BFB8' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A romantic sweetheart-neckline midi dress featuring delicate puff sleeves, a smocked bodice for effortless comfort, and a softly flared skirt that moves gracefully with every step.',
    fabricDetails: [
      '100% breathable viscose crepe',
      'Lined bodice with concealed side zip',
      'Elasticated cuff puff sleeves',
      'Midi length (46" from shoulder)',
    ],
    careInstructions: 'Machine wash cold gentle cycle, hang to dry, steam lightly.',
  },
  {
    id: 'prod-2',
    slug: 'ribbed-knit-sweater',
    name: 'Ribbed Knit Sweater',
    category: 'tops',
    categoryLabel: 'Tops',
    price: 29.99,
    rating: 4.8,
    reviewCount: 98,
    isBestSeller: true,
    garmentType: 'ribbed-knit-sweater',
    swatches: [
      { name: 'Ivory Cream', hex: '#F3EEE8', accentHex: '#DDD2C5' },
      { name: 'Warm Sand', hex: '#CBB6A1', accentHex: '#B09982' },
      { name: 'Espresso Black', hex: '#262123', accentHex: '#3D3538' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Fine-gauge vertical ribbing sculpts a flattering second-skin fit without feeling restrictive. Crafted from ultra-soft cotton-modal yarn ideal for layering under blazers or pairing with denim.',
    fabricDetails: [
      '58% organic cotton, 37% modal, 5% elastane',
      'Classic crew neckline',
      'Full-length sleeves with finished cuffs',
      'Lightweight all-season knit',
    ],
    careInstructions: 'Hand wash cold or machine wash in mesh bag, lay flat to dry.',
  },
  {
    id: 'prod-3',
    slug: 'elegant-blazer',
    name: 'Elegant Blazer',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 59.99,
    rating: 4.9,
    reviewCount: 76,
    isBestSeller: true,
    garmentType: 'elegant-blazer',
    swatches: [
      { name: 'Camel Beige', hex: '#C7B299', accentHex: '#A78F75' },
      { name: 'Oatmeal', hex: '#E1D4C5', accentHex: '#C5B4A1' },
      { name: 'Obsidian', hex: '#252124', accentHex: '#3D363A' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Our signature relaxed-tailored blazer drapes softly over the shoulders with notched lapels, horn-style buttons, and a silky interior lining for polished everyday layering.',
    fabricDetails: [
      '72% Tencel lyocell, 28% linen blend',
      'Single-breasted two-button closure',
      'Functional welt pockets & back vent',
      'Full satin-twill lining',
    ],
    careInstructions: 'Dry clean recommended or gentle cold steam.',
  },
  {
    id: 'prod-4',
    slug: 'wide-leg-pants',
    name: 'Wide Leg Pants',
    category: 'pants',
    categoryLabel: 'Pants',
    price: 34.99,
    rating: 4.9,
    reviewCount: 62,
    isBestSeller: true,
    garmentType: 'wide-leg-pants',
    swatches: [
      { name: 'Deep Charcoal', hex: '#2B2B31', accentHex: '#43434B' },
      { name: 'Alabaster', hex: '#EDE4D9', accentHex: '#D5C7B6' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'High-rise pleated wide-leg trousers engineered to elongate the silhouette. Designed with fluid drape, side slant pockets, and an invisible back elastic inset for all-day ease.',
    fabricDetails: [
      '95% recycled polyester suiting, 5% spandex',
      'High-rise 12" waist with belt loops',
      '31" inseam with clean blind hem',
      'Wrinkle-resistant travel-friendly weave',
    ],
    careInstructions: 'Machine wash cold gentle, hang dry.',
  },
  {
    id: 'prod-5',
    slug: 'silk-slip-midi-dress',
    name: 'Satin Bias Slip Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    price: 54.99,
    oldPrice: 68.0,
    discountLabel: '-19%',
    rating: 4.9,
    reviewCount: 54,
    isOnSale: true,
    garmentType: 'silk-slip-dress',
    swatches: [
      { name: 'Dusty Rose', hex: '#B9787F', accentHex: '#9A5960' },
      { name: 'Champagne', hex: '#EAE0D2', accentHex: '#D1C2AF' },
      { name: 'Cocoa', hex: '#5D4844', accentHex: '#473633' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Cut on the bias for liquid movement, this luminous satin slip dress skims the body effortlessly. Adjustable rouleau straps allow a customized neckline from day to evening.',
    fabricDetails: [
      '100% EcoVero hammered satin',
      'Cowl-drape front neckline',
      'Adjustable delicate shoulder straps',
      'French seam interior finish',
    ],
    careInstructions: 'Hand wash cold, dry flat in shade, steam on low.',
  },
  {
    id: 'prod-6',
    slug: 'poplin-wrap-blouse',
    name: 'Poplin Wrap Blouse',
    category: 'tops',
    categoryLabel: 'Tops',
    price: 36.5,
    oldPrice: 48.0,
    discountLabel: '-24%',
    rating: 4.7,
    reviewCount: 41,
    isOnSale: true,
    garmentType: 'poplin-wrap-blouse',
    swatches: [
      { name: 'Soft White', hex: '#F7F4F0', accentHex: '#E5DDD5' },
      { name: 'Blush Petal', hex: '#EED6D3', accentHex: '#D8B4AF' },
      { name: 'Sage Mist', hex: '#C7CFC6', accentHex: '#A7B3A6' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Crisp organic cotton poplin meets a soft waist-tie wrap silhouette. Subtle volume in the bishop sleeves pairs beautifully with high-waisted trousers or skirts.',
    fabricDetails: [
      '100% GOTS-certified organic cotton poplin',
      'Self-tie wrap waist closure',
      'Mother-of-pearl cuff buttons',
      'Relaxed tailored fit',
    ],
    careInstructions: 'Machine wash cold, tumble dry low, warm iron.',
  },
  {
    id: 'prod-7',
    slug: 'cashmere-blend-cardigan',
    name: 'Cashmere Blend Cardigan',
    category: 'tops',
    categoryLabel: 'Tops',
    price: 49.99,
    oldPrice: 64.99,
    discountLabel: '-23%',
    rating: 4.9,
    reviewCount: 83,
    isOnSale: true,
    garmentType: 'cashmere-cardigan',
    swatches: [
      { name: 'Rosewood', hex: '#C58F94', accentHex: '#A85D66' },
      { name: 'Cream', hex: '#F3ECE4', accentHex: '#DFD2C4' },
      { name: 'Mocha', hex: '#8F776B', accentHex: '#735D52' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Cloud-soft brushed knit cardigan finished with tonal pearlized buttons and ribbed trim. Cropped right at the high hip to layer seamlessly over dresses or ribbed tanks.',
    fabricDetails: [
      '85% extrafine merino wool, 15% cashmere',
      'Soft V-neckline',
      '5 tonal shell buttons',
      'Ribbed hem and cuffs',
    ],
    careInstructions: 'Hand wash cold with wool detergent, dry flat.',
  },
  {
    id: 'prod-8',
    slug: 'belted-trench-coat',
    name: 'Classic Belted Trench',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 89.99,
    oldPrice: 129.0,
    discountLabel: '-30%',
    rating: 5.0,
    reviewCount: 67,
    isOnSale: true,
    garmentType: 'trench-coat',
    swatches: [
      { name: 'Warm Stone', hex: '#D3C0AB', accentHex: '#B69F86' },
      { name: 'Espresso', hex: '#4B3B36', accentHex: '#372A26' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'An enduring wardrobe cornerstone crafted in water-repellent cotton gabardine with storm flaps, belted cuffs, and a removable waist sash.',
    fabricDetails: [
      '100% tightly woven cotton twill with DWR finish',
      'Double-breasted tortoiseshell buttons',
      'Removable D-ring waist belt',
      'Deep welt pockets',
    ],
    careInstructions: 'Spot clean or dry clean.',
  },
  {
    id: 'prod-9',
    slug: 'pleated-linen-trousers',
    name: 'Pleated Linen Trousers',
    category: 'pants',
    categoryLabel: 'Pants',
    price: 44.0,
    rating: 4.8,
    reviewCount: 39,
    garmentType: 'pleated-trousers',
    swatches: [
      { name: 'Warm Oat', hex: '#DED2C3', accentHex: '#C5B4A1' },
      { name: 'Terracotta Rose', hex: '#B87B78', accentHex: '#9A5F5C' },
      { name: 'Ink', hex: '#282528', accentHex: '#3F3A3F' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Airy European flax linen tailored with soft front pleats and a relaxed tapered leg for effortless warm-weather elegance.',
    fabricDetails: [
      '100% Normandy flax linen',
      'Front double pleats',
      'Hook-and-bar waist closure',
      'Side and back welt pockets',
    ],
    careInstructions: 'Machine wash cold gentle cycle, line dry.',
  },
  {
    id: 'prod-10',
    slug: 'quilted-atelier-tote',
    name: 'Quilted Atelier Tote',
    category: 'bags',
    categoryLabel: 'Bags',
    price: 46.99,
    oldPrice: 58.0,
    discountLabel: '-19%',
    rating: 4.9,
    reviewCount: 91,
    isOnSale: true,
    garmentType: 'quilted-tote',
    swatches: [
      { name: 'Blush Cream', hex: '#EADBD7', accentHex: '#D1B8B2' },
      { name: 'Noir', hex: '#252124', accentHex: '#413B40' },
      { name: 'Latte', hex: '#C7B09B', accentHex: '#A78E78' },
    ],
    sizes: ['One Size'],
    description:
      'Supple vegan pebbled leather with diamond quilting, brushed gold hardware, and an interior zip pouch sized to fit a 14" laptop plus daily essentials.',
    fabricDetails: [
      'Pebbled plant-based vegan leather',
      'Cotton canvas interior lining',
      'Magnetic top snap + interior zip pocket',
      'Dimensions: 14.5" W × 11" H × 5.5" D',
    ],
    careInstructions: 'Wipe gently with damp microfiber cloth.',
  },
  {
    id: 'prod-11',
    slug: 'crescent-crossbody-bag',
    name: 'Crescent Crossbody Bag',
    category: 'bags',
    categoryLabel: 'Bags',
    price: 42.0,
    rating: 4.8,
    reviewCount: 48,
    garmentType: 'crossbody-bag',
    swatches: [
      { name: 'Rose Clay', hex: '#B9787F', accentHex: '#985960' },
      { name: 'Vanilla', hex: '#F0E8DE', accentHex: '#D8CBB9' },
      { name: 'Espresso', hex: '#43332F', accentHex: '#2E221F' },
    ],
    sizes: ['One Size'],
    description:
      'Sculpted half-moon silhouette with an adjustable shoulder strap and satin-lined interior. Lightweight, structured, and effortlessly chic.',
    fabricDetails: [
      'Smooth matte vegan calfskin',
      'Adjustable buckle strap (18"–23" drop)',
      'Top zip closure with gold pull',
      'Dimensions: 9.5" W × 6.5" H × 3" D',
    ],
    careInstructions: 'Store in included dust bag away from direct heat.',
  },
  {
    id: 'prod-12',
    slug: 'pearl-slingback-heels',
    name: 'Satin Slingback Heels',
    category: 'shoes',
    categoryLabel: 'Shoes',
    price: 52.0,
    oldPrice: 65.0,
    discountLabel: '-20%',
    rating: 4.9,
    reviewCount: 57,
    isOnSale: true,
    garmentType: 'slingback-heels',
    swatches: [
      { name: 'Champagne Blush', hex: '#E8CFCB', accentHex: '#CCA7A1' },
      { name: 'Noir Satin', hex: '#262124', accentHex: '#3E373B' },
    ],
    sizes: ['36', '37', '38', '39', '40'],
    description:
      'Pointed-toe slingbacks crafted in luminous matte satin with a memory-foam cushioned footbed and sculptural 2.2" kitten heel built for all-evening comfort.',
    fabricDetails: [
      'Matte silk-touch satin upper',
      'Memory-foam padded leatherette insole',
      '2.2" sculpted kitten heel',
      'Elasticated slingback strap',
    ],
    careInstructions: 'Spot clean gently with soft dry brush.',
  },
  {
    id: 'prod-13',
    slug: 'artisanal-leather-loafers',
    name: 'Soft Penny Loafers',
    category: 'shoes',
    categoryLabel: 'Shoes',
    price: 58.0,
    rating: 4.8,
    reviewCount: 44,
    garmentType: 'leather-loafers',
    swatches: [
      { name: 'Chestnut', hex: '#7A5243', accentHex: '#5E3D31' },
      { name: 'Cream', hex: '#EFE7DC', accentHex: '#D5C7B6' },
      { name: 'Black', hex: '#231F22', accentHex: '#3A3438' },
    ],
    sizes: ['36', '37', '38', '39', '40'],
    description:
      'Flexible, unlined-feel penny loafers with hand-stitched apron toes and a cushioned crepe-rubber sole for city miles.',
    fabricDetails: [
      'Supple vegan suede-lined upper',
      'Cushioned arch support footbed',
      '0.8" stacked block heel',
      'Non-slip flexible sole',
    ],
    careInstructions: 'Condition periodically and wipe with soft cloth.',
  },
  {
    id: 'prod-14',
    slug: 'cropped-boucle-jacket',
    name: 'Cropped Bouclé Jacket',
    category: 'jackets',
    categoryLabel: 'Jackets',
    price: 68.0,
    oldPrice: 85.0,
    discountLabel: '-20%',
    rating: 4.9,
    reviewCount: 35,
    isOnSale: true,
    garmentType: 'cropped-tweed-jacket',
    swatches: [
      { name: 'Blush Ivory', hex: '#EFE2DF', accentHex: '#D5BCB7' },
      { name: 'Charcoal Tweed', hex: '#383437', accentHex: '#554F54' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Textured French-inspired bouclé jacket with braided trim, antique gold buttons, and a tailored cropped waist.',
    fabricDetails: [
      'Textured cotton-blend bouclé weave',
      'Braided edge trim & patch pockets',
      'Smooth satin lining',
      'Collarless crew neckline',
    ],
    careInstructions: 'Dry clean only.',
  },
];
