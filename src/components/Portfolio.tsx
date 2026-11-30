import React from 'react';
import { PORTFOLIO_NEW, PortfolioItem } from '../data/agencyData';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  onSelectProject: (project: PortfolioItem) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-[#f8fafc] border-t border-neutral-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching mockup */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight text-neutral-950 font-sans">
            PORTFOLIO HIGHLIGHTS
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-medium max-w-md mx-auto">
            Selected client case studies engineered for maximum conversion and speed
          </p>
        </div>

        {/* 3 Project Cards matching mockup */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {PORTFOLIO_NEW.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Project Screenshot Mockup */}
              <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden border-b border-neutral-100">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 backdrop-blur-xs">
                    View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-5 space-y-1">
                <h3 className="text-sm font-black uppercase tracking-tight text-neutral-950 group-hover:text-neutral-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-neutral-600 font-medium">
                  {project.subtitle1}
                </p>
                <p className="text-xs text-neutral-500 font-normal">
                  {project.subtitle2}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Centered Pagination Dots */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-900" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        </div>
      </div>
    </section>
  );
};
