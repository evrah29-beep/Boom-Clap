import React from 'react';
import { CategorySlug } from '../data/products';

export const CategoryIcon: React.FC<{ category: CategorySlug; className?: string }> = ({
  category,
  className = 'w-11 h-11',
}) => {
  switch (category) {
    case 'dresses':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.5 8.5L20 14H28L30.5 8.5M17.5 8.5C17.5 10.5 16 12 15.5 14.5L19 19.5L13 38.5C17.5 40 30.5 40 35 38.5L29 19.5L32.5 14.5C32 12 30.5 10.5 30.5 8.5"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 19.5H29M24 19.5V38.5M20 24.5L17.5 38.5M28 24.5L30.5 38.5"
            stroke="#A85D66"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tops':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 10C18.5 13.2 21 14.8 24 14.8C27 14.8 29.5 13.2 31 10L39 14.5L36.5 22.5L32.5 21V37.5H15.5V21L11.5 22.5L9 14.5L17 10Z"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 10.5C20 12.2 22 13 24 13C26 13 28 12.2 29.5 10.5"
            stroke="#A85D66"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'pants':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.5 9.5H32.5L34.5 39H26.8L24 21.5L21.2 39H13.5L15.5 9.5Z"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 14H32.8M24 9.5V17.5M18 14L19 18.5M30 14L29 18.5"
            stroke="#A85D66"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'jackets':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 9.5L11 13.5L8.5 32.5L14 33.5L16 20V38H32V20L34 33.5L39.5 32.5L37 13.5L30 9.5"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 9.5L24 21.5L30 9.5M18 9.5L15.5 16L21.5 20.5M30 9.5L32.5 16L26.5 20.5M24 21.5V38"
            stroke="#A85D66"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bags':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.5 18.5H35.5L37.5 37.5C37.6 38.4 36.9 39 36 39H12C11.1 39 10.4 38.4 10.5 37.5L12.5 18.5Z"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 18.5V15C17.5 11.4 20.4 8.5 24 8.5C27.6 8.5 30.5 11.4 30.5 15V18.5"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M18 24H30"
            stroke="#A85D66"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'shoes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 34.5H13.5V26.5C17 26.5 22 31.5 27.5 34.5H38.5C39.8 34.5 40.5 33.4 39.8 32.3C38.2 30 34.5 29.2 31.5 28.5C26 27.2 19.5 19.5 15 14C13.8 14.8 11.8 17.5 11 22V34.5"
            stroke="#A85D66"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 34.5H38.5"
            stroke="#A85D66"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
