import React from 'react';
import { SERVICES_NEW, ServiceItem } from '../data/agencyData';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService, onOpenConsultation }) => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching mockup */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight text-neutral-950 font-sans">
            SERVICES
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-medium max-w-md mx-auto">
            Comprehensive digital craftsmanship designed to scale your business online
          </p>
        </div>

        {/* Single Large White Rounded Card Enclosing All 3 Services */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-12 shadow-sm max-w-5xl mx-auto hover:shadow-md transition-shadow">
          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 text-center">
            {/* Service 1: COMPUTER DESIGN */}
            <div
              onClick={() => onSelectService(SERVICES_NEW[0])}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* Computer Monitor Icon */}
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="6" y="8" width="36" height="24" rx="3" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="24" y1="32" x2="24" y2="40" strokeLinecap="round" />
                  <line x1="16" y1="40" x2="32" y2="40" strokeLinecap="round" />
                  <line x1="10" y1="26" x2="38" y2="26" stroke="#e5e7eb" strokeWidth="1" />
                </svg>
              </div>

              <h3 className="text-sm sm:text-base font-black uppercase text-neutral-950 tracking-tight mb-2 group-hover:text-neutral-700 transition-colors">
                COMPUTER DESIGN
              </h3>

              <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed max-w-xs font-normal">
                Bespoke user interface craftsmanship, responsive web layouts, and interactive design systems built for seamless engagement.
              </p>
            </div>

            {/* Service 2: E-COMMERCE CART */}
            <div
              onClick={() => onSelectService(SERVICES_NEW[1])}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* Shopping Cart Icon */}
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 12 H 16 L 22 30 H 38 L 42 16 H 18" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="23" cy="36" r="3" fill="currentColor" fillOpacity="0.2" />
                  <circle cx="37" cy="36" r="3" fill="currentColor" fillOpacity="0.2" />
                </svg>
              </div>

              <h3 className="text-sm sm:text-base font-black uppercase text-neutral-950 tracking-tight mb-2 group-hover:text-neutral-700 transition-colors">
                E-COMMERCE CART
              </h3>

              <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed max-w-xs font-normal">
                High-converting store architecture, frictionless cart checkout flows, and automated payment gateway integrations.
              </p>
            </div>

            {/* Service 3: GEARS/SEO */}
            <div
              onClick={() => onSelectService(SERVICES_NEW[2])}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* Gear with Tool Icon */}
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path
                    d="M24 14 C 24 14, 25 10, 29 11 C 33 12, 33 16, 33 16 L 37 18 L 40 16 L 43 19 L 41 22 L 43 26 L 40 28 L 41 32 L 37 34 L 36 38 L 32 38 L 30 42 L 26 40 L 22 42 L 20 38 L 16 38 L 15 34 L 11 32 L 12 28 L 9 26 L 11 22 L 9 19 L 12 16 L 15 18 Z"
                    strokeLinejoin="round"
                  />
                  <circle cx="26" cy="26" r="6" fill="currentColor" fillOpacity="0.2" />
                </svg>
              </div>

              <h3 className="text-sm sm:text-base font-black uppercase text-neutral-950 tracking-tight mb-2 group-hover:text-neutral-700 transition-colors">
                GEARS / SEO
              </h3>

              <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed max-w-xs font-normal">
                Technical search engine acceleration, Core Web Vitals optimization, and keyword authority to dominate search rankings.
              </p>
            </div>
          </div>

          {/* Centered GET STARTED Button */}
          <div className="mt-10 flex justify-center">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3 bg-black hover:bg-neutral-800 text-white text-xs sm:text-[13px] font-black uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg cursor-pointer transition-all"
            >
              GET STARTED
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
