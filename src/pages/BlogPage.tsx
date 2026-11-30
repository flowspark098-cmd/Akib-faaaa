import React, { useState } from 'react';
import { Clock, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

interface BlogPageProps {
  onOpenConsultation: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenConsultation }) => {
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const articles = [
    {
      id: 1,
      title: 'How We Achieved a 99/100 Lighthouse Performance Score on Austin Realty',
      category: 'Speed Engineering',
      date: 'October 2026',
      readTime: '6 min read',
      excerpt:
        'A comprehensive architectural breakdown of how our team stripped render-blocking assets, tuned modern edge caching, and converted complex Mapbox queries into sub-200ms DOM paints.',
      content:
        'When luxury real estate clients load a portfolio of multi-million dollar architectural listings, every millisecond of latency costs qualified inquiries. In this article, our senior frontend architects break down the step-by-step methodology used to take Austin Realty from a sluggish 58 score to a pristine 99/100 across mobile and desktop. We delve into CSS code-splitting, lazy hydration, asset preloading, and why modern Vite bundling dramatically outperforms traditional monolithic setups.',
    },
    {
      id: 2,
      title: 'Headless Shopify vs Traditional Themes: Why Conversion Rates Surged 40%',
      category: 'E-Commerce Cart',
      date: 'September 2026',
      readTime: '8 min read',
      excerpt:
        'Why modern high-growth direct-to-consumer brands are ditching bloated Liquid themes in favor of custom React/Next.js frontends with instant 1-click checkout.',
      content:
        'Traditional e-commerce platforms suffer from plugin bloat: dozens of tracking scripts, third-party apps, and slow Liquid template rendering. By decoupling the presentation layer into a custom React frontend connected to Shopify via GraphQL Storefront APIs, we eliminate checkout abandonment friction and deliver instant client-side page transitions. We share hard conversion data from three live Code Karigor e-commerce deployments.',
    },
    {
      id: 3,
      title: 'The Zero-Technical-Debt Playbook for Fast-Scaling Modern Businesses',
      category: 'Architecture',
      date: 'August 2026',
      readTime: '5 min read',
      excerpt:
        'How our Austin engineering collective enforces clean component abstractions, strict TypeScript typing, and maintainable styles to save hundreds of thousands in rewrite costs.',
      content:
        'Technical debt is the silent tax on startup and enterprise velocity. In this post, our solutions architect outlines the Code Karigor standards: atomic component contracts, strict WCAG AA accessibility baselines, modular API boundaries, and automated linting gates that ensure a codebase remains painless to scale three years after launch.',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Blog Hero */}
      <section className="relative pt-12 pb-16 bg-[#fafafb] border-b border-neutral-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-geometric-grid opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/60 px-3.5 py-1 rounded-full">
            Engineering Insights
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-tight">
            CODE KARIGOR JOURNAL & <br />
            ARCHITECTURE BREAKDOWNS
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Technical playbooks, Core Web Vitals optimization guides, and conversion design field notes straight from our Austin development team.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-[#fafafb] border border-neutral-200 rounded-3xl p-7 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  <span className="text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-100">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-black uppercase text-neutral-950 tracking-tight leading-snug group-hover:text-blue-600 transition-colors mb-3">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed font-normal">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-[11px] text-neutral-400 font-medium">
                  {article.date}
                </span>

                <button
                  onClick={() => setSelectedArticle(article.id)}
                  className="text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-blue-600 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Read Article Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            {(() => {
              const art = articles.find((a) => a.id === selectedArticle);
              if (!art) return null;

              return (
                <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative border border-neutral-200 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-600 mb-2 uppercase">
                    <span>{art.category}</span>
                    <span>·</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tight text-neutral-950 mb-4">
                    {art.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-4 mb-6">
                    {art.content}
                  </p>

                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedArticle(null);
                        onOpenConsultation();
                      }}
                      className="px-5 py-2.5 bg-neutral-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
                    >
                      Discuss This Architecture
                    </button>
                    <button
                      onClick={() => setSelectedArticle(null)}
                      className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </section>
    </div>
  );
};
