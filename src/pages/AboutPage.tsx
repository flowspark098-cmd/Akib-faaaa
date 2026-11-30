import React from 'react';
import { TEAM_MEMBERS_NEW } from '../data/agencyData';
import { ShieldCheck, Zap, Award, Users, MapPin } from 'lucide-react';

interface AboutPageProps {
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultation }) => {
  return (
    <div className="bg-white min-h-screen">
      {/* About Hero */}
      <section className="relative pt-12 pb-16 bg-[#fafafb] border-b border-neutral-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/60 px-3.5 py-1 rounded-full">
            The Story of Code Karigor
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-tight">
            AUSTIN’S PREMIER DIGITAL CRAFTSMEN <br />
            BUILDING RESILIENT WEB PLATFORMS
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            In our heritage, a <em>Karigor</em> is a master craftsman—someone who shapes raw materials with meticulous patience and precision. We bring that devotion to modern full-stack web engineering.
          </p>
        </div>
      </section>

      {/* Origin & Philosophy Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Our Founding Vision
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-neutral-950">
              Why We Started Code Karigor in Austin, Texas
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              We founded Code Karigor with a single conviction: that business software should be crafted with the speed, resilience, and elegance of high-performance architecture. From our headquarters in Austin, Texas, we partner with founders and enterprise leaders across the country to turn digital presence into measurable competitive advantage.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#fafafb] border border-neutral-200">
                <div className="text-2xl font-black text-neutral-950">100%</div>
                <div className="text-xs text-neutral-500 font-semibold mt-1">Austin Lead Oversight</div>
              </div>
              <div className="p-4 rounded-xl bg-[#fafafb] border border-neutral-200">
                <div className="text-2xl font-black text-neutral-950">99.8%</div>
                <div className="text-xs text-neutral-500 font-semibold mt-1">Core Web Vitals SLA</div>
              </div>
            </div>
          </div>

          {/* Core Guarantees Card */}
          <div className="lg:col-span-6 bg-[#fafafb] border border-neutral-200 rounded-3xl p-8 sm:p-10 shadow-lg space-y-6">
            <h3 className="text-xl font-black uppercase tracking-tight text-neutral-950">
              The Code Karigor Standard of Excellence
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-neutral-700">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950">Zero Technical Debt Guarantee:</strong> Every line of TypeScript and React is audited against strict linting and WCAG AA accessibility standards.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950">Sub-Second Page Loads:</strong> We engineer with modern Vite, edge caching, and asset minification to guarantee sub-800ms load speeds on mobile networks.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950">Full IP Handover:</strong> 100% of codebase, design systems, and deployment keys are transferred cleanly upon completion with zero vendor lock-in.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950">Direct Senior Communication:</strong> You work directly with lead architects, not account middlemen or automated ticket bots.
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200">
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
              >
                Schedule Architecture Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Team Roster */}
      <section className="py-20 bg-[#fafafb] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Austin Engineering Core
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-950 mt-2">
              Meet The Craftsmen
            </h2>
            <p className="mt-2 text-sm text-neutral-600 max-w-xl mx-auto">
              Our senior team combines decades of specialized experience in full-stack engineering, conversion UX, and cloud optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {TEAM_MEMBERS_NEW.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200 shadow-2xs">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1 min-w-0">
                  <h3 className="text-base font-black text-neutral-950 tracking-tight truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-neutral-500 truncate">
                    {member.role}
                  </p>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex items-center gap-1.5 pt-1">
                    {Array.from({ length: member.linkedinCount }).map((_, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-xs bg-[#0a66c2] text-white flex items-center justify-center text-[9px] font-bold"
                      >
                        in
                      </span>
                    ))}
                    <span className="text-[10px] text-neutral-400 font-semibold uppercase pl-1">
                      Austin, TX
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Austin Office Location Strip */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Austin, Texas Technology Campus</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Visit Us in Austin, Texas
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
              1233 Mermaid Street, Austin, TX 78701. <br />
              Come by for fresh pour-over coffee and a whiteboarding session on your product architecture.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition cursor-pointer"
            >
              Get In Touch With Austin HQ
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
