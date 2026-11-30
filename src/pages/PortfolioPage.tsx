import React, { useState } from 'react';
import { PORTFOLIO_DATA, PortfolioItem } from '../data/agencyData';
import { ExternalLink, ArrowRight, CheckCircle2, TrendingUp, Sparkles, Filter } from 'lucide-react';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioItem) => void;
  onOpenConsultation: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onSelectProject,
  onOpenConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'real-estate', label: 'Real Estate' },
    { id: 'saas', label: 'Enterprise SaaS' },
    { id: 'hospitality', label: 'Dining & Hospitality' },
  ];

  const filteredProjects = PORTFOLIO_DATA.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'real-estate') return p.id.includes('austin-realty');
    if (activeCategory === 'saas') return p.id.includes('texas-tech');
    if (activeCategory === 'hospitality') return p.id.includes('new-york');
    return true;
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Portfolio Hero */}
      <section className="relative pt-12 pb-16 bg-[#fafafb] border-b border-neutral-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-geometric-grid opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/60 px-3.5 py-1 rounded-full">
            Featured Deployments
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-tight">
            PROVEN CLIENT IMPACT <br />
            & ACCELERATED CASE STUDIES
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Explore our recent client implementations across Texas, New York, and national enterprise markets.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  activeCategory === c.id
                    ? 'bg-neutral-950 text-white shadow-md'
                    : 'bg-white text-neutral-600 border border-neutral-300 hover:border-neutral-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div
                key={project.id}
                className="bg-[#fafafb] border border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-lg hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Visual Arch Mockup Frame */}
                <div
                  onClick={() => onSelectProject(project)}
                  className={`lg:col-span-6 cursor-pointer group ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative w-full aspect-[4/3] rounded-t-[140px] rounded-b-2xl overflow-hidden bg-neutral-950 border-2 border-neutral-300 shadow-xl group-hover:scale-[1.02] transition-transform duration-300">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
                      <span className="text-white font-black uppercase tracking-widest text-lg sm:text-xl drop-shadow-md">
                        {project.title}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-white/95 text-neutral-950 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 group-hover:bg-neutral-950 group-hover:text-white transition-colors">
                      <span>Inspect Case Study</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Case Study Details & Metrics */}
                <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div>
                    <span className="text-xs font-bold text-sky-700 uppercase tracking-widest">
                      {project.category} · {project.location}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950 mt-1">
                      {project.title}
                    </h2>
                    <p className="text-xs text-neutral-500 font-medium">
                      Client: {project.client}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {project.fullDescription}
                  </p>

                  {/* Quantified Impact Badges */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-white p-3 rounded-xl border border-neutral-200 text-center shadow-sm"
                      >
                        <div className="text-lg sm:text-xl font-black text-neutral-950 tracking-tight">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-white text-neutral-800 px-3 py-1 rounded-md border border-neutral-200 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-6 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                    >
                      Read Full Architecture Report
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-20 bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
              Your Next Breakthrough
            </span>
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Ready to Accelerate Your Web Presence?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
              Book a free 20-minute architecture review with our Austin engineering leads. We’ll analyze your current speed, conversion funnel, and deliver actionable recommendations.
            </p>
            <div className="pt-4">
              <button
                onClick={onOpenConsultation}
                className="px-8 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition cursor-pointer"
              >
                Schedule Architecture Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
