import React, { useState } from 'react';
import { TESTIMONIALS_NEW } from '../data/agencyData';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeDot, setActiveDot] = useState(1);

  return (
    <section className="py-16 sm:py-24 bg-white relative border-t border-neutral-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching mockup */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight text-neutral-950 font-sans">
            TESTIMONIALS
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-medium max-w-md mx-auto">
            Trusted by founders, managing partners, and executive leaders across the USA
          </p>
        </div>

        {/* Carousel Container with Left and Right Arrows */}
        <div className="relative flex items-center">
          {/* Left Arrow */}
          <button
            onClick={() => setActiveDot((prev) => (prev > 0 ? prev - 1 : 2))}
            className="hidden lg:flex absolute -left-6 z-10 w-10 h-10 rounded-full bg-white border border-neutral-300 shadow-md items-center justify-center text-neutral-700 hover:text-black hover:border-black cursor-pointer transition-all hover:scale-105"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 3 Testimonials Cards in grid matching mockup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 w-full">
            {TESTIMONIALS_NEW.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-neutral-200/90 p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Top-Left Rounded Rectangle Avatar */}
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 shadow-xs">
                      <img
                        src={item.avatarTop}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    {/* Star Rating */}
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* High Quality Client Testimonial Quote */}
                  <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed font-normal italic">
                    {item.quote}
                  </p>
                </div>

                {/* Bottom-Left: Small Round Avatar + Name + Subtitle */}
                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-neutral-300 shrink-0">
                    <img
                      src={item.avatarBottom}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-950 leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-neutral-500 font-medium leading-tight">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => setActiveDot((prev) => (prev < 2 ? prev + 1 : 0))}
            className="hidden lg:flex absolute -right-6 z-10 w-10 h-10 rounded-full bg-white border border-neutral-300 shadow-md items-center justify-center text-neutral-700 hover:text-black hover:border-black cursor-pointer transition-all hover:scale-105"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Pagination Dots */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <span
            onClick={() => setActiveDot(0)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${
              activeDot === 0 ? 'bg-neutral-900' : 'bg-neutral-300 hover:bg-neutral-400'
            }`}
          />
          <span
            onClick={() => setActiveDot(1)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${
              activeDot === 1 ? 'bg-neutral-900' : 'bg-neutral-300 hover:bg-neutral-400'
            }`}
          />
          <span
            onClick={() => setActiveDot(2)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${
              activeDot === 2 ? 'bg-neutral-900' : 'bg-neutral-300 hover:bg-neutral-400'
            }`}
          />
        </div>
      </div>
    </section>
  );
};
