import React from 'react';
import { STORE_CONFIG } from '../config/storeConfig';

export const BrandIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Delicate botanical heart / rose silhouette matching Lumière aesthetic */}
    <path
      d="M20 33C20 33 8.5 25.2 8.5 16.2C8.5 12.1 11.6 9 15.4 9C17.6 9 19.3 10.2 20 11.7C20.7 10.2 22.4 9 24.6 9C28.4 9 31.5 12.1 31.5 16.2C31.5 25.2 20 33 20 33Z"
      stroke="#A85D66"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 33V16.5M20 22C17.2 20.5 15.4 18.2 14.8 15.4M20 20C22.8 18.5 24.6 16.2 25.2 13.4"
      stroke="#A85D66"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M20 11.5C20 9.5 21.5 7.5 23.5 7C22.8 9 21.5 10.6 20 11.5Z"
      stroke="#A85D66"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BrandLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <BrandIcon className={compact ? 'w-7 h-7' : 'w-8 h-8 sm:w-9 sm:h-9'} />
    <span className="flex flex-col leading-none">
      <span className="font-serif-display text-[22px] sm:text-[26px] font-medium tracking-tight text-[#2B2326]">
        {STORE_CONFIG.brandName}
      </span>
      <span className="text-[9.5px] sm:text-[10px] tracking-[0.04em] text-[#7A6B6F] mt-0.5 font-normal">
        {STORE_CONFIG.tagline}
      </span>
    </span>
  </span>
);
