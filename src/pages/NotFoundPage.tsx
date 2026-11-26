import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandIcon } from '../components/BrandMark';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] bg-[#FDFBFA] flex items-center justify-center px-5 py-16">
      <div className="max-w-md text-center space-y-4">
        <div className="flex justify-center">
          <BrandIcon className="w-12 h-12" />
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66]">
          PAGE NOT FOUND · 404
        </p>
        <h1 className="font-serif-display text-4xl font-medium text-[#2B2326]">
          Out Of Stock Of That Page
        </h1>
        <p className="text-sm text-[#6E5F63] leading-relaxed">
          The page you&apos;re looking for may have moved or been archived. Let&apos;s bring you
          back to our newest arrivals.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/shop"
            className="px-6 py-3 rounded-full border border-[#E5D7D3] text-[#2B2326] hover:border-[#A85D66] text-sm font-medium transition-colors"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
};
