import React, { useState } from 'react';
import { SERVICES_DATA, ServiceItem } from '../data/agencyData';
import { 
  Monitor, ShoppingBag, Cog, CheckCircle2, ArrowRight, 
  Layers, Zap, ShieldCheck, Clock, Calculator, Sparkles 
} from 'lucide-react';

interface ServicesPageProps {
  onOpenConsultation: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenConsultation,
  onSelectService,
}) => {
  // Interactive Project Cost & Sprint Estimator
  const [selectedPillar, setSelectedPillar] = useState<'design' | 'ecommerce' | 'seo'>('design');
  const [tier, setTier] = useState<'starter' | 'growth' | 'enterprise'>('growth');
  const [addons, setAddons] = useState<string[]>(['speed']);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculate estimated price & delivery time
  const basePrices: Record<string, Record<string, { price: number; days: number }>> = {
    design: { starter: { price: 3500, days: 14 }, growth: { price: 6500, days: 21 }, enterprise: { price: 12000, days: 35 } },
    ecommerce: { starter: { price: 4500, days: 18 }, growth: { price: 8500, days: 28 }, enterprise: { price: 16000, days: 45 } },
    seo: { starter: { price: 2200, days: 10 }, growth: { price: 4200, days: 16 }, enterprise: { price: 8000, days: 25 } },
  };

  const addonPrices: Record<string, number> = {
    speed: 800,
    cms: 1200,
    analytics: 600,
    multilang: 1500,
  };

  const base = basePrices[selectedPillar][tier];
  const addonsTotal = addons.reduce((sum, key) => sum + (addonPrices[key] || 0), 0);
  const estimatedTotal = base.price + addonsTotal;
  const estimatedDays = base.days + (addons.length > 2 ? 5 : 2);

  return (
    <div className="bg-white min-h-screen">
      {/* Services Hero Header */}
      <section className="relative pt-12 pb-16 bg-[#fafafb] border-b border-neutral-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-geometric-grid opacity-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/60 px-3.5 py-1 rounded-full">
            Austin Digital Craftsmanship
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-tight">
            ACCELERATED DIGITAL <br />
            SERVICES FOR YOUR BUSINESS
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            From bespoke custom web design to high-throughput e-commerce and relentless SEO speed, we engineer digital solutions with precision.
          </p>
        </div>
      </section>

      {/* 3 Core Service Pillars Detailed */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {SERVICES_DATA.map((service, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Card Representation */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="bg-[#fafafb] border border-neutral-200/90 rounded-3xl p-8 sm:p-10 shadow-lg text-center relative overflow-hidden group">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-900 border-b-2 border-neutral-200 pb-1">
                      {service.badge}
                    </span>

                    {/* Gold Icon */}
                    <div className="w-24 h-24 mx-auto my-6 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-center p-4 shadow-sm group-hover:scale-105 transition-transform">
                      {index === 0 && <Monitor className="w-12 h-12 text-amber-700" />}
                      {index === 1 && <ShoppingBag className="w-12 h-12 text-amber-700" />}
                      {index === 2 && <Cog className="w-12 h-12 text-amber-700" />}
                    </div>

                    <h3 className="text-2xl font-black uppercase text-neutral-950 tracking-tight mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs text-sky-700 font-semibold mb-6">
                      {service.tagline}
                    </p>

                    <button
                      onClick={() => onSelectService(service)}
                      className="w-full py-3 bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                    >
                      View Detailed Deliverables
                    </button>
                  </div>
                </div>

                {/* Narrative & Capabilities */}
                <div className={`lg:col-span-7 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Engineering Pillar 0{index + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950">
                      {service.title} Architecture
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {(service.features || []).map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Badges */}
                  <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider mr-2">
                      Tech Stack:
                    </span>
                    {(service.techStack || []).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-neutral-100 text-neutral-800 px-3 py-1 rounded-md font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Project Cost & Sprint Estimator */}
      <section className="py-20 bg-[#fafafb] border-y border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Instant Estimation
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-950 mt-3">
              Interactive Scope & Price Calculator
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl mx-auto">
              Select your requirements below to calculate transparent baseline pricing and sprint delivery schedules.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Select Pillar */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                  1. Choose Primary Solution Pillar
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'design', label: 'Web Design' },
                    { id: 'ecommerce', label: 'E-Commerce' },
                    { id: 'seo', label: 'Gears/SEO' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPillar(p.id as any)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                        selectedPillar === p.id
                          ? 'bg-neutral-950 text-white shadow-sm'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Project Tier */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                  2. Project Scale & Complexity
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'starter', label: 'Starter', desc: '1-5 Key Pages' },
                    { id: 'growth', label: 'Growth', desc: 'Full Custom Stack' },
                    { id: 'enterprise', label: 'Enterprise', desc: 'Complex Systems' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTier(t.id as any)}
                      className={`p-3 rounded-xl text-left border transition cursor-pointer ${
                        tier === t.id
                          ? 'border-neutral-950 bg-neutral-50 shadow-sm'
                          : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <div className="text-xs font-bold text-neutral-900">{t.label}</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                  3. Select Optimization Add-ons
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'speed', label: 'Sub-1s Speed Guarantee', price: '+$800' },
                    { id: 'cms', label: 'Headless CMS Dashboard', price: '+$1,200' },
                    { id: 'analytics', label: 'GA4 & Event Telemetry', price: '+$600' },
                    { id: 'multilang', label: 'Multi-Language Support', price: '+$1,500' },
                  ].map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleAddon(item.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        addons.includes(item.id)
                          ? 'border-neutral-950 bg-neutral-900 text-white'
                          : 'border-neutral-200 hover:border-neutral-300 text-neutral-800'
                      }`}
                    >
                      <span className="font-semibold">{item.label}</span>
                      <span className={`text-[11px] font-bold ${addons.includes(item.id) ? 'text-sky-300' : 'text-neutral-500'}`}>
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-5 bg-neutral-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                  Austin Estimate Summary
                </span>
                <div className="mt-4">
                  <div className="text-xs text-neutral-400">Estimated Total Investment</div>
                  <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                    ${estimatedTotal.toLocaleString()}
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 text-xs border-t border-neutral-800 pt-4">
                  <div className="flex justify-between text-neutral-300">
                    <span>Base Architecture:</span>
                    <span className="font-bold text-white">${base.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Selected Add-ons ({addons.length}):</span>
                    <span className="font-bold text-white">${addonsTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Estimated Sprint Duration:</span>
                    <span className="font-bold text-sky-400">{estimatedDays} Days</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Code Karigor Guarantee:</span>
                    <span className="font-bold text-blue-400">99.8% Speed SLA</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-800 space-y-3">
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 font-extrabold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                >
                  Lock In This Scope & Schedule Call
                </button>
                <p className="text-[10px] text-neutral-500 text-center">
                  100% US-Based Senior Architects · Fixed-Price Milestones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Engineering Process */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-950">
            Our 4-Stage Engineering Lifecycle
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            How we take projects from strategic concept to high-conversion deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Discovery & Blueprint', desc: 'Technical audits, user journey maps, competitive research, and component design system specification.' },
            { step: '02', title: 'Rapid Prototype', desc: 'High-fidelity Figma wireframes, interactive user flows, and brand design alignment.' },
            { step: '03', title: 'Full-Stack Build', desc: 'Clean React/TypeScript engineering, API integrations, responsive testing, and sub-second speed tuning.' },
            { step: '04', title: 'Launch & 24/7 SLA', desc: 'Edge CDN deployment, schema SEO validation, DNS handover, and guaranteed continuous 24/7 monitoring.' },
          ].map((item) => (
            <div key={item.step} className="p-6 rounded-2xl bg-[#fafafb] border border-neutral-200/90 relative">
              <span className="text-3xl font-black text-neutral-300 block mb-3 font-mono">
                {item.step}
              </span>
              <h3 className="text-base font-extrabold text-neutral-950 uppercase tracking-tight mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
