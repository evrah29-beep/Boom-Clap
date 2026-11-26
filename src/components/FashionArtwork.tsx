import React, { useState } from 'react';
import { GarmentType } from '../data/products';

interface FashionArtworkProps {
  garmentType: GarmentType;
  colorHex: string;
  accentHex?: string;
  className?: string;
}

const GARMENT_IMAGE_MAP: Partial<Record<GarmentType, string>> = {
  'floral-midi-dress': '/src/assets/images/prod_floral_midi_dress_1795714892338.jpg',
  'ribbed-knit-sweater': '/src/assets/images/prod_ribbed_knit_sweater_1795714893444.jpg',
  'elegant-blazer': '/src/assets/images/prod_elegant_blazer_1795714893762.jpg',
  'wide-leg-pants': '/src/assets/images/prod_wide_leg_pants_1795714894058.jpg',
  'silk-slip-dress': '/src/assets/images/prod_silk_slip_dress_1795714895386.jpg',
  'poplin-wrap-blouse': '/src/assets/images/prod_poplin_wrap_blouse_1795714896085.jpg',
  'cashmere-cardigan': '/src/assets/images/prod_cashmere_cardigan_1795714896298.jpg',
  'trench-coat': '/src/assets/images/prod_belted_trench_1795714896336.jpg',
  'pleated-trousers': '/src/assets/images/prod_pleated_trousers_1795714896985.jpg',
  'quilted-tote': '/src/assets/images/prod_quilted_tote_1795714897903.jpg',
  'crossbody-bag': '/src/assets/images/prod_crossbody_bag_1795714929302.jpg',
  'slingback-heels': '/src/assets/images/prod_slingback_heels_1795714898659.jpg',
  'cropped-tweed-jacket': '/src/assets/images/prod_cropped_boucle_1795714898753.jpg',
};

const OBJECT_CENTER_TYPES: GarmentType[] = [
  'quilted-tote',
  'crossbody-bag',
  'slingback-heels',
  'leather-loafers',
];

/**
 * Renders real editorial studio photography for each product, with graceful SVG fallback
 * if an image fails to load or has not been assigned.
 */
export const FashionArtwork: React.FC<FashionArtworkProps> = ({
  garmentType,
  colorHex,
  accentHex = '#A85D66',
  className = 'w-full h-full',
}) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = GARMENT_IMAGE_MAP[garmentType];
  const isCenteredObject = OBJECT_CENTER_TYPES.includes(garmentType);

  if (imageSrc && !imgError) {
    return (
      <div className={`relative overflow-hidden select-none bg-[#EADBCB]/50 ${className}`}>
        <img
          src={imageSrc}
          alt={garmentType.replace(/-/g, ' ')}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${
            isCenteredObject ? 'object-center' : 'object-top'
          }`}
        />
        {/* Subtle studio warmth glaze */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-15"
          style={{ backgroundColor: colorHex }}
        />
      </div>
    );
  }

  // Zero-Broken-Image fallback artwork
  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background:
          'radial-gradient(circle at 72% 24%, #F7EFE7 0%, #EADBCB 55%, #DECBB8 100%)',
      }}
    >
      <svg
        viewBox="0 0 320 380"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={garmentType.replace(/-/g, ' ')}
      >
        <path
          d="M52 380V145C52 85 100 42 160 42C220 42 268 85 268 145V380Z"
          fill="#F6EDE5"
          opacity="0.45"
        />
        <rect x="0" y="325" width="320" height="55" fill="#D7C2AE" opacity="0.55" />
        <ellipse cx="160" cy="336" rx="68" ry="11" fill="#6E5548" opacity="0.16" />
        <g transform="translate(0, 22)">
          <path
            d="M64 252H260C272 252 276 240 266 230C244 212 206 202 184 192C162 182 142 168 112 168C84 168 64 188 64 222V252Z"
            fill={colorHex}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.4"
          />
          <path d="M62 252H264V262H184V256H104V264H62V252Z" fill="#2A2220" />
          <path d="M126 176L158 194" stroke={accentHex} strokeWidth="9" strokeLinecap="round" />
          <path d="M138 183L146 187" stroke="#FDFBFA" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
