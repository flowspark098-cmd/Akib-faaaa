import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { LANDING_TEMPLATES, LandingTemplateId } from '../data/landingTemplates';
import { LandingPageData } from './GeneratedEcommerceLandingPage';

interface HeroProps {
  onOpenConsultation: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onQuickStartBuilder }) => {
  const [productTitle, setProductTitle] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [templateId, setTemplateId] = useState<LandingTemplateId>('emerald-split');
  const [acceptMobilePay, setAcceptMobilePay] = useState<'cod' | 'all'>('all');

  const scrollToTemplates = () => {
    const el = document.getElementById('templates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickStartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productTitle.trim()) return;
    const parsedOffer = parseInt(offerPrice, 10) || 950;
    const prefill: Partial<LandingPageData> = {
      templateId,
      productTitle: productTitle.trim(),
      offerPrice: parsedOffer,
      regularPrice: Math.round(parsedOffer * 1.25),
      applyOffer: true,
      paymentMethods:
        acceptMobilePay === 'all'
          ? { cod: true, bkash: true, nagad: true }
          : { cod: true, bkash: false, nagad: false },
    };

    if (onQuickStartBuilder) {
      onQuickStartBuilder(prefill);
    } else {
      onOpenConsultation();
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#003366] text-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#002244] overflow-hidden"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (7 cols): Editorial Proposition & Dual Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <p className="font-display text-xs sm:text-sm font-semibold text-[#FFB53F] tracking-wide">
              Code Karigor · E-Commerce Landing Studio
            </p>

            <h1
              className="font-bn-display font-bold text-white leading-[1.15] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4.1vw, 3.45rem)', textWrap: 'balance' }}
            >
              মাত্র ১০ সেকেন্ডে আপনার পণ্যের হাই-কনভার্টিং ল্যান্ডিং পেজ তৈরি করুন
            </h1>

            <p className="text-[#E2E8F0] text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              কোনো কোডিং বা ডিজাইনার ছাড়াই পণ্যের নাম, দাম ও তথ্য দিন। সাথে থাকছে AI বাংলা কপিরাইটার, অটো প্রোডাক্ট ফটো, বিকাশ/নগদ ও COD অর্ডার ফর্ম এবং ১-ক্লিকে সম্পূর্ণ HTML এক্সপোর্ট।
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="px-6 py-3.5 bg-[#FD7F30] hover:bg-[#E56A1E] text-white font-semibold text-base rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-lg"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>স্টুডিও বিল্ডার খুলুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToTemplates}
                className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white font-semibold text-base rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>টেমপ্লেট গ্যালারি</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Clean 3-Stat Quantitative Strip */}
            <div className="pt-4 border-t border-white/15 grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0 text-left">
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                  ৬০টি
                </div>
                <div className="text-xs text-[#CBD5E1] mt-0.5">রেডিমেড BD ও FrameX ডিজাইন</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#FFB53F] tabular-nums">
                  ৬০+ শব্দ
                </div>
                <div className="text-xs text-[#CBD5E1] mt-0.5">AI বাংলা কপি রাইটার</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                  ১ ক্লিক
                </div>
                <div className="text-xs text-[#CBD5E1] mt-0.5">HTML কোড এক্সপোর্ট</div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Two-Tone Framed Instant Generator Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[10px] overflow-hidden shadow-2xl border border-white/15 text-left text-black">
              <div className="bg-[#002244] px-6 py-4 flex items-center justify-between gap-2 text-white">
                <div>
                  <h2 className="font-bn-display text-base sm:text-lg font-bold text-white">
                    ইনস্ট্যান্ট পেজ জেনারেটর
                  </h2>
                  <p className="text-xs text-[#CBD5E1]">তথ্য দিন — সাথে সাথেই পেজ রেডি হবে</p>
                </div>
                <span className="font-mono text-xs font-bold text-[#FFB53F] shrink-0 tabular-nums">
                  10s
                </span>
              </div>

              <form onSubmit={handleQuickStartSubmit} className="p-5 sm:p-6 space-y-4">
                <div className="space-y-1">
                  <label htmlFor="hero-product-title" className="block text-xs font-bold text-[#003366]">
                    পণ্যের নাম *
                  </label>
                  <input
                    id="hero-product-title"
                    type="text"
                    required
                    value={productTitle}
                    onChange={(e) => setProductTitle(e.target.value)}
                    placeholder="যেমন: সুন্দরবনের খাঁটি মধু"
                    className="w-full h-[42px] px-3.5 rounded-[5px] border border-[#CBD5E1] focus:border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="hero-offer-price" className="block text-xs font-bold text-[#003366]">
                      অফার মূল্য (৳) *
                    </label>
                    <input
                      id="hero-offer-price"
                      type="number"
                      required
                      min={1}
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      placeholder="890"
                      className="w-full h-[42px] px-3.5 rounded-[5px] border border-[#CBD5E1] focus:border-[#003366] text-[15px] tabular-nums text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="hero-template" className="block text-xs font-bold text-[#003366]">
                      ডিজাইন থিম
                    </label>
                    <select
                      id="hero-template"
                      value={templateId}
                      onChange={(e) => setTemplateId(e.target.value as LandingTemplateId)}
                      className="w-full h-[42px] px-3 rounded-[5px] border border-[#CBD5E1] focus:border-[#003366] text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                    >
                      {LANDING_TEMPLATES.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2 pt-0.5">
                  <p className="text-xs font-bold text-[#003366]">
                    চেকআউট পেমেন্ট অপশন
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-black">
                    <label
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-[5px] border cursor-pointer transition-colors ${
                        acceptMobilePay === 'all'
                          ? 'bg-[#FFF7F2] border-[#FD7F30] text-[#003366]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#4A5568]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="heroPayMode"
                        checked={acceptMobilePay === 'all'}
                        onChange={() => setAcceptMobilePay('all')}
                        className="w-3.5 h-3.5 accent-[#FD7F30] cursor-pointer"
                      />
                      <span>COD + bKash/Nagad</span>
                    </label>
                    <label
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-[5px] border cursor-pointer transition-colors ${
                        acceptMobilePay === 'cod'
                          ? 'bg-[#FFF7F2] border-[#FD7F30] text-[#003366]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#4A5568]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="heroPayMode"
                        checked={acceptMobilePay === 'cod'}
                        onChange={() => setAcceptMobilePay('cod')}
                        className="w-3.5 h-3.5 accent-[#FD7F30] cursor-pointer"
                      />
                      <span>শুধু Cash on Delivery</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-[44px] bg-[#003366] hover:bg-[#FD7F30] text-white font-semibold text-[15px] rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>এখনই তৈরি শুরু করুন</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Clean 3-Step Horizontal Workflow Bar */}
        <div className="mt-10 sm:mt-12 bg-[#002244]/85 border border-white/15 rounded-[8px] px-5 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-[#FFB53F] tabular-nums">01.</span>
            <span className="text-[#E2E8F0]">পছন্দের টেমপ্লেট ও রঙ বাছাই করুন</span>
          </div>
          <div className="flex items-center gap-3 sm:border-l sm:border-white/15 sm:pl-4">
            <span className="font-mono text-xs font-bold text-[#FFB53F] tabular-nums">02.</span>
            <span className="text-[#E2E8F0]">AI দিয়ে পণ্যের বিবরণ ও ছবি বসান</span>
          </div>
          <div className="flex items-center gap-3 sm:border-l sm:border-white/15 sm:pl-4">
            <span className="font-mono text-xs font-bold text-[#FFB53F] tabular-nums">03.</span>
            <span className="text-[#E2E8F0]">লাইভ করুন অথবা HTML ডাউনলোড করুন</span>
          </div>
        </div>
      </div>
    </section>
  );
};
