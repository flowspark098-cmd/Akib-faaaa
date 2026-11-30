import React, { useState } from 'react';
import {
  ArrowDownCircle,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Download,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Check,
  Edit,
  Eye,
  Trash2,
  Gauge,
  Rocket,
  Layers,
  TrendingUp,
  Play,
  Pause,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Hero } from '../components/Hero';
import { LandingPageData, SavedLandingPageRecord } from '../components/GeneratedEcommerceLandingPage';
import { ServiceItem, PortfolioItem } from '../data/agencyData';
import { LANDING_TEMPLATES, LandingTemplateId, TemplateCategory, getTemplateMeta } from '../data/landingTemplates';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';
import {
  ClientPlanState,
  PLAN_PRICING,
  getTrialStatusInfo,
} from '../utils/subscriptionState';

interface HomePageProps {
  onOpenConsultation: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
  onSelectTemplate?: (templateId: LandingTemplateId) => void;
  onNavigateToPortfolio: () => void;
  onOpenServiceDetails?: (serviceId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectProject: (project: PortfolioItem) => void;
  onLaunchWithTemplate?: (template: Partial<LandingPageData>, openMode?: 'generator' | 'live') => void;
  onOpenAdminPanel?: () => void;
  savedPages?: SavedLandingPageRecord[];
  onOpenSavedPage?: (record: SavedLandingPageRecord, mode: 'live' | 'edit') => void;
  onDeleteSavedPage?: (id: string) => void;
  clientPlan?: ClientPlanState;
  onStartFreeTrial?: () => void;
  onSelectPaidPlan?: (plan: 'monthly' | 'permanent') => void;
}

const FAQ_ITEMS = [
  {
    q: 'Code Karigor দিয়ে কীভাবে মাত্র ১০ সেকেন্ডে ল্যান্ডিং পেজ বানানো যায়?',
    a: 'পছন্দের ডিজাইন সিলেক্ট করে পণ্যের নাম, দাম ও ছবি দিলেই আমাদের স্মার্ট স্টুডিও বিল্ডার সাথে সাথে সম্পূর্ণ ল্যান্ডিং পেজ ও অর্ডার ফর্ম তৈরি করে দেয়।',
  },
  {
    q: 'ল্যান্ডিং পেজ বানাতে কি কোনো কোডিং বা ডিজাইন জানতে হবে?',
    a: 'একেবারেই না! আপনি কোনো কোডিং জ্ঞান ছাড়াই সাধারণ ফর্ম পূরণ করে বা AI Copywriter ব্যবহার করে প্রফেশনাল ল্যান্ডিং পেজ তৈরি করতে পারবেন।',
  },
  {
    q: 'AI কি পণ্যের বিবরণ ও ছবি নিজেই তৈরি করে দিতে পারে?',
    a: 'হ্যাঁ! শুধু পণ্যের নাম বা ছোট একটি ধারণা দিলে আমাদের AI ৬০+ শব্দের পূর্ণাঙ্গ বাংলা সেলস কপি লিখে দেবে এবং এক ক্লিকেই পণ্যের হাই-কোয়ালিটি ছবি এনে দেবে।',
  },
  {
    q: 'পেজ তৈরি করার পর কি আমি HTML কোড ডাউনলোড করতে পারবো?',
    a: 'হ্যাঁ! আপনার ল্যান্ডিং পেজ তৈরি হয়ে গেলে ১ ক্লিকেই সম্পূর্ণ রেডি-টু-হোস্ট HTML ফাইল ডাউনলোড করতে পারবেন।',
  },
  {
    q: 'অর্ডার ফর্ম থেকে আসা অর্ডারগুলো কোথায় জমা হবে?',
    a: 'আপনার ল্যান্ডিং পেজ থেকে কাস্টমার অর্ডার করলে তা সরাসরি বিল্ট-ইন Admin Panel-এ জমা হবে, যেখান থেকে আপনি অর্ডার কনফার্ম ও ট্র্যাক করতে পারবেন।',
  },
  {
    q: 'রিভিউ, প্যাকেজ বা অর্ডার ফর্ম কি নিজের ইচ্ছেমতো অন/অফ করা যাবে?',
    a: 'অবশ্যই! বিল্ডারে আপনি চাইলে "কাস্টমার রিভিউ", "প্যাকেজ সিলেক্টর" এবং "অর্ডার ফর্ম" যেকোনোটি ১ ক্লিকে অন বা অফ রাখতে পারবেন।',
  },
  {
    q: 'মোবাইলের জন্য কি আলাদা করে ডিজাইন করতে হবে?',
    a: 'না, আমাদের প্রতিটি টেমপ্লেটই মোবাইল-ফার্স্ট রেস্পন্সিভ। স্টুডিও প্রিভিউতেই আপনি মোবাইল ও ডেস্কটপ ভিউ দেখে নিতে পারবেন।',
  },
  {
    q: 'ফ্রি ট্রায়াল ও প্রাইসিং প্যাকেজ কীভাবে কাজ করে?',
    a: 'সব নতুন ক্লায়েন্ট সম্পূর্ণ ফ্রি ৩ দিনের ট্রায়াল পাবেন। এরপর চাইলে ৮৭% ডিসকাউন্টে মাত্র ৳৪৯/মাসে চালাতে পারবেন অথবা এককালীন ৳১৯৯ দিয়ে আজীবনের জন্য পার্মানেন্ট কিনে নিতে পারবেন।',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onOpenConsultation,
  onQuickStartBuilder,
  onSelectTemplate,
  savedPages = [],
  onOpenSavedPage,
  onDeleteSavedPage,
  clientPlan,
  onStartFreeTrial,
  onSelectPaidPlan,
}) => {
  const trialInfo = clientPlan ? getTrialStatusInfo(clientPlan) : null;
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickPrice, setQuickPrice] = useState('');
  const [quickCategory, setQuickCategory] = useState('');
  const [quickPayments, setQuickPayments] = useState<'all' | 'cod'>('all');
  const [demoSections, setDemoSections] = useState({
    reviews: true,
    packages: true,
    orderForm: true,
  });
  const [activeShowcaseId, setActiveShowcaseId] = useState<LandingTemplateId>('emerald-split');
  const [showcaseCategory, setShowcaseCategory] = useState<'all' | TemplateCategory>('all');
  const [showcaseGroup, setShowcaseGroup] = useState<string>('all');
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const categoryTemplates =
    showcaseCategory === 'all'
      ? LANDING_TEMPLATES
      : LANDING_TEMPLATES.filter((t) => t.category === showcaseCategory);

  const availableGroups = Array.from(new Set(categoryTemplates.map((t) => t.groupName)));

  const filteredShowcaseTemplates =
    showcaseGroup === 'all'
      ? categoryTemplates
      : categoryTemplates.filter((t) => t.groupName === showcaseGroup);

  const activeShowcaseTpl =
    LANDING_TEMPLATES.find((t) => t.id === activeShowcaseId) || LANDING_TEMPLATES[0];

  const toggleDemoSection = (key: keyof typeof demoSections) => {
    setDemoSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleBottomQuickLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    const parsedOffer = parseInt(quickPrice, 10) || 950;
    const prefill: Partial<LandingPageData> = {
      templateId: 'emerald-split',
      productTitle: quickTitle.trim(),
      offerPrice: parsedOffer,
      regularPrice: Math.round(parsedOffer * 1.25),
      productCategory: quickCategory.trim() || 'অনলাইন স্টোর',
      applyOffer: true,
      paymentMethods:
        quickPayments === 'all'
          ? { cod: true, bkash: true, nagad: true }
          : { cod: true, bkash: false, nagad: false },
    };

    if (onQuickStartBuilder) {
      onQuickStartBuilder(prefill);
    } else {
      onOpenConsultation();
    }
  };

  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full overflow-x-hidden bg-white text-black">
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <Hero
        onOpenConsultation={onOpenConsultation}
        onQuickStartBuilder={onQuickStartBuilder}
      />

      {/* SAVED PAGES BAR (When user has created pages locally) */}
      {savedPages.length > 0 && (
        <section className="bg-[#F7FAFC] py-10 border-b border-[#E2E8F0]">
          <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366]">
                আপনার সেভ করা পেজসমূহ ({savedPages.length})
              </h2>
              <span className="text-xs text-[#4A5568]">
                Saved locally · রিফ্রেশেও মুছবে না
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedPages.map((item) => {
                const tplMeta = getTemplateMeta(item.data.templateId || 'royal-maroon');
                const price = item.data.offerPrice || item.data.regularPrice || 0;
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E2E8F0] rounded-[10px] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#718096]">
                        <span className="truncate font-medium">{tplMeta.englishName}</span>
                        <span className="shrink-0 tabular-nums">{item.savedAt}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#003366] line-clamp-1">
                        {item.data.productTitle}
                      </h3>
                      <div className="text-xs font-bold text-[#FD7F30] tabular-nums">
                        {price > 0 ? `৳${price}` : 'Ready Page'}
                        {item.data.brandName ? ` · ${item.data.brandName}` : ''}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-2.5 border-t border-[#EDF2F7]">
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'live')}
                        className="flex-1 inline-flex items-center justify-center gap-1 text-xs font-semibold bg-[#003366] hover:bg-[#002244] text-white px-2.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>Live View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'edit')}
                        className="inline-flex items-center justify-center gap-1 text-xs font-semibold bg-white hover:bg-[#F7FAFC] text-[#003366] border border-[#CBD5E1] px-2.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Edit className="w-3.5 h-3.5 shrink-0" />
                        <span>এডিট</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSingleHtmlFile(item.data)}
                        title="Download HTML"
                        className="p-1.5 bg-white hover:bg-[#F7FAFC] text-[#003366] border border-[#CBD5E1] rounded-[5px] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSavedPage?.(item.id)}
                        title="Delete"
                        className="p-1.5 bg-white hover:bg-rose-50 text-[#718096] hover:text-rose-600 border border-[#CBD5E1] rounded-[5px] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 2. FLANKED LIVE TEMPLATE SHOWCASE */}
      <section id="templates" className="bg-white py-12 sm:py-16">
        <div id="about-us" className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 space-y-7">
          {/* Clean Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-display text-xs sm:text-sm font-bold text-[#FD7F30] tracking-wide uppercase">
                Live Storefront Showcase
              </p>
              <h2 className="font-bn-display text-2xl sm:text-4xl font-bold text-[#003366] leading-[1.16]">
                ডেভেলপার ছাড়াই নিজে বানান কনভার্টিং ল্যান্ডিং পেজ
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FD7F30] hover:bg-[#003366] text-white text-sm sm:text-base font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>ফ্রি পেজ তৈরি করুন</span>
              </button>

              <button
                type="button"
                onClick={scrollToPricing}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#003366] bg-white hover:bg-[#F7FAFC] text-[#003366] text-sm sm:text-base font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>প্রাইসিং দেখুন</span>
                <ArrowDownCircle className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Stacked Layout: Filter Tabs + Mini Cards Above Live Page Viewport */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `সব ডিজাইন (${LANDING_TEMPLATES.length})` },
                  {
                    id: 'classic',
                    label: `ক্লাসিক (${LANDING_TEMPLATES.filter((t) => t.category === 'classic').length})`,
                  },
                  {
                    id: 'framex-landing',
                    label: `ল্যান্ডিং ডিজাইন (${LANDING_TEMPLATES.filter((t) => t.category === 'framex-landing').length})`,
                  },
                  {
                    id: 'framex-theme',
                    label: `স্টোর থিম (${LANDING_TEMPLATES.filter((t) => t.category === 'framex-theme').length})`,
                  },
                ] as const
              ).map((tab) => {
                const active = showcaseCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setShowcaseCategory(tab.id);
                      setShowcaseGroup('all');
                      const first =
                        tab.id === 'all'
                          ? LANDING_TEMPLATES[0]
                          : LANDING_TEMPLATES.find((t) => t.category === tab.id);
                      if (first) setActiveShowcaseId(first.id);
                    }}
                    className={`px-3 py-1.5 rounded-[5px] text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#003366] text-white border-[#003366]'
                        : 'bg-white text-[#003366] border-[#CBD5E1] hover:border-[#FD7F30]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {availableGroups.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowcaseGroup('all')}
                  className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border cursor-pointer ${
                    showcaseGroup === 'all'
                      ? 'bg-[#FD7F30] text-white border-[#FD7F30]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#003366]'
                  }`}
                >
                  সব গ্রুপ ({categoryTemplates.length})
                </button>
                {availableGroups.map((grp) => {
                  const count = categoryTemplates.filter((t) => t.groupName === grp).length;
                  const active = showcaseGroup === grp;
                  return (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => {
                        setShowcaseGroup(grp);
                        const first = categoryTemplates.find((t) => t.groupName === grp);
                        if (first) setActiveShowcaseId(first.id);
                      }}
                      className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border cursor-pointer ${
                        active
                          ? 'bg-[#FD7F30] text-white border-[#FD7F30]'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#003366]'
                      }`}
                    >
                      {grp} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {/* TOP: Scrollable Template Mini Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 min-w-0 max-h-[250px] overflow-y-auto pr-1">
              {filteredShowcaseTemplates.map((tpl) => {
                const isActive = tpl.id === activeShowcaseTpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setActiveShowcaseId(tpl.id)}
                    className={`flex items-center gap-2 p-1.5 rounded-[7px] border text-left transition-all cursor-pointer min-w-0 ${
                      isActive
                        ? 'bg-[#FFF7F2] border-[#FD7F30] shadow-sm'
                        : 'bg-white border-[#E2E8F0] hover:border-[#003366] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-[4px] overflow-hidden shrink-0 bg-[#F1F5F9] border ${
                        isActive ? 'border-[#FD7F30]' : 'border-[#CBD5E1]'
                      }`}
                    >
                      <img
                        src={tpl.previewImage}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span
                      className={`text-[11px] sm:text-xs font-bold leading-tight truncate min-w-0 flex-1 ${
                        isActive ? 'text-[#FD7F30]' : 'text-[#003366]'
                      }`}
                    >
                      {tpl.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* BELOW: Full-Width Clean Live Funnel Viewport (No White Side Gaps) */}
            <div className="w-full min-w-0">
              <div className="bg-[#002244] border border-[#003366] rounded-[14px] p-3 sm:p-5 shadow-xl">
                {/* Clean Slim Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 px-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-[3px] shrink-0 border border-white/30"
                      style={{ backgroundColor: activeShowcaseTpl.primaryColor }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-white truncate">
                      {activeShowcaseTpl.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsAutoScrolling((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[5px] bg-[#003366] hover:bg-[#004488] border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isAutoScrolling ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#FFB53F]" />
                          <span>পজ</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#FD7F30]" />
                          <span>লাইভ</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectTemplate
                          ? onSelectTemplate(activeShowcaseTpl.id)
                          : onOpenConsultation()
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] bg-[#FD7F30] hover:bg-[#FFB53F] text-white hover:text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Rocket className="w-3.5 h-3.5 shrink-0" />
                      <span>ডিজাইন খুলুন</span>
                    </button>
                  </div>
                </div>

                {/* Smooth Fluid Viewport Framed on Navy Stage */}
                <div
                  onClick={() =>
                    onSelectTemplate
                      ? onSelectTemplate(activeShowcaseTpl.id)
                      : onOpenConsultation()
                  }
                  className={`h-[380px] sm:h-[460px] bg-[#001833] rounded-[10px] border border-white/15 relative cursor-pointer ${
                    isAutoScrolling ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden'
                  }`}
                >
                  <motion.div
                    key={`${activeShowcaseTpl.id}-${isAutoScrolling}`}
                    initial={{ opacity: 0.4, y: '0%' }}
                    animate={{
                      opacity: 1,
                      y: isAutoScrolling ? ['0%', '-46%', '0%'] : '0%',
                    }}
                    transition={{
                      opacity: { duration: 0.3 },
                      y: isAutoScrolling
                        ? { duration: 18, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.3 },
                    }}
                    className="w-full max-w-[480px] mx-auto bg-white shadow-2xl"
                  >
                    <img
                      src={activeShowcaseTpl.previewImage}
                      alt={activeShowcaseTpl.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HIGH-CONVERSION PLATFORM CAPABILITIES & SPOTLIGHT SHOWCASE */}
      <section id="benefits" className="bg-[#F7FAFC] py-14 sm:py-20 border-y border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
            <div className="space-y-2 max-w-2xl">
              <p className="font-display text-sm font-bold text-[#FD7F30] tracking-wide uppercase">
                Conversion-First Engine
              </p>
              <h2 className="font-bn-display text-2xl sm:text-4xl font-bold text-[#003366] leading-tight">
                কোনো কোডিং ছাড়াই সেল ডাবল করার পাওয়ারফুল টুলস
              </h2>
            </div>
            <p className="text-sm text-[#4A5568] max-w-sm border-l-2 border-[#FD7F30] pl-3">
              বাংলাদেশী ই-কমার্স ও অ্যাড ক্যাম্পেইন থেকে সর্বোচ্চ অর্ডার কনভার্সনের জন্য নির্মিত।
            </p>
          </div>

          {/* Simple Step-by-Step Text Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                step: 'Step 01',
                title: '১০ সেকেন্ডে লাইভ পেজ',
                desc: 'কাস্টমার অর্ডার করলেই তা সরাসরি অ্যাডমিন প্যানেলে জমা হয়, সেখান থেকে সহজে অর্ডার কনফার্ম করুন।',
              },
              {
                step: 'Step 02',
                title: 'AI কপি রাইটার (৬০+ শব্দ)',
                desc: 'শুধু পণ্যের নাম বললেই AI আপনার পণ্যের জন্য বিশ্বাসযোগ্য বাংলা সেলস কপি ও বেনিফিট লিখে দেবে।',
              },
              {
                step: 'Step 03',
                title: 'অটোমেটিক প্রোডাক্ট ফটো',
                desc: 'নিজের ছবি আপলোড করুন অথবা এক ক্লিকেই পণ্যের উপযোগী হাই-কোয়ালিটি ছবি যুক্ত করুন।',
              },
              {
                step: 'Step 04',
                title: 'bKash, Nagad ও COD ফর্ম',
                desc: 'ভিজিটর যেন নাম, ফোন ও ঠিকানা দিয়ে এক পেজেই অর্ডার সম্পন্ন করতে পারে তার সহজ চেকআউট।',
              },
              {
                step: 'Step 05',
                title: '১-ক্লিকে HTML এক্সপোর্ট',
                desc: 'তৈরি করা ল্যান্ডিং পেজের সম্পূর্ণ একক HTML কোড ডাউনলোড করে যেকোনো হোস্টিংয়ে ব্যবহার করুন।',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-2"
              >
                <div className="font-mono text-xs font-bold text-[#FD7F30] tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-bn-display text-base sm:text-[17px] font-bold text-[#003366] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Row 3: DUAL HIGH-HYPE SPOTLIGHT SHOWCASE PANELS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
            {/* SPOTLIGHT 06: CLIENT-CONTROLLED OPTIONAL SECTIONS (Interactive Live Demo) */}
            <div className="bg-[#003366] text-white rounded-[12px] border-2 border-[#002244] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1 bg-[#FD7F30]"
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FFB53F]">
                    <SlidersHorizontal className="w-4 h-4 shrink-0" />
                    <span>06 · 1-CLICK MODULAR CONTROL</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-white bg-[#002244] border border-white/15 px-2.5 py-1 rounded-[4px] tabular-nums">
                    {[demoSections.reviews, demoSections.packages, demoSections.orderForm].filter(Boolean).length}/3 Active
                  </span>
                </div>

                <h3 className="font-bn-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  ক্লায়েন্ট-কন্ট্রোলড অপশনাল সেকশন
                </h3>
                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  কাস্টমার রিভিউ, প্যাকেজ বা অর্ডার ফর্ম—আপনার চাহিদামতো যেকোনো সেকশন ১ ক্লিকে অন বা অফ রাখুন।
                </p>
              </div>

              {/* Interactive Live Switcher + Mini Page Wireframe */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#002244] border border-white/10 rounded-[10px] p-4">
                {/* Clickable Toggles */}
                <div className="sm:col-span-6 space-y-2.5">
                  <p className="text-[11px] font-mono font-bold text-[#94A3B8] uppercase tracking-wider">
                    টগল ক্লিক করে টেস্ট করুন
                  </p>
                  {[
                    { key: 'reviews' as const, label: 'কাস্টমার রিভিউ' },
                    { key: 'packages' as const, label: 'প্যাকেজ ও অফার' },
                    { key: 'orderForm' as const, label: '১-পেজ অর্ডার ফর্ম' },
                  ].map((item) => {
                    const active = demoSections[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleDemoSection(item.key)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[6px] border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#003366] border-[#FD7F30] text-white'
                            : 'bg-[#001A35] border-white/10 text-[#94A3B8]'
                        }`}
                      >
                        <span className="text-xs font-semibold truncate">{item.label}</span>
                        <span
                          className={`w-9 h-5 rounded-[4px] p-0.5 flex items-center transition-colors shrink-0 ${
                            active ? 'bg-[#FD7F30] justify-end' : 'bg-[#1E293B] justify-start'
                          }`}
                        >
                          <span className="w-4 h-4 rounded-[3px] bg-white block" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Mini Preview reacting to switches */}
                <div className="sm:col-span-6 bg-white rounded-[8px] p-3 text-[#003366] flex flex-col justify-between gap-2 border border-white/20">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5">
                    <span className="text-[10px] font-mono font-bold text-[#003366] flex items-center gap-1">
                      <Layers className="w-3 h-3 text-[#FD7F30]" />
                      LIVE LAYOUT
                    </span>
                    <span className="text-[10px] font-bold text-[#10B981]">Ready</span>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="px-2.5 py-1.5 rounded-[4px] bg-[#003366] text-white text-[11px] font-bold">
                      হিরো ও প্রোডাক্ট ব্যানার (Fixed)
                    </div>
                    <div
                      className={`px-2.5 py-1.5 rounded-[4px] border text-[11px] font-semibold flex items-center justify-between transition-all ${
                        demoSections.reviews
                          ? 'bg-[#FFF7F2] border-[#FD7F30]/50 text-[#003366]'
                          : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1] text-[#94A3B8] line-through'
                      }`}
                    >
                      <span>কাস্টমার রিভিউ</span>
                      <span className="text-[10px] text-[#FD7F30]">★★★★★</span>
                    </div>
                    <div
                      className={`px-2.5 py-1.5 rounded-[4px] border text-[11px] font-semibold flex items-center justify-between transition-all ${
                        demoSections.packages
                          ? 'bg-[#F0FDF4] border-[#10B981]/50 text-[#003366]'
                          : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1] text-[#94A3B8] line-through'
                      }`}
                    >
                      <span>কম্বো প্যাকেজ</span>
                      <span className="text-[10px] text-[#059669]">৳950</span>
                    </div>
                    <div
                      className={`px-2.5 py-1.5 rounded-[4px] border text-[11px] font-semibold flex items-center justify-between transition-all ${
                        demoSections.orderForm
                          ? 'bg-[#EFF6FF] border-[#003366]/40 text-[#003366]'
                          : 'bg-[#F8FAFC] border-dashed border-[#CBD5E1] text-[#94A3B8] line-through'
                      }`}
                    >
                      <span>COD অর্ডার ফর্ম</span>
                      <span className="text-[10px] text-[#003366] font-bold">Submit</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#CBD5E1]">
                  বিল্ডারের ভেতরে প্রতিটি সেকশনের জন্য পূর্ণ নিয়ন্ত্রণ
                </span>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FD7F30] hover:bg-[#FFB53F] text-white hover:text-black text-xs font-bold rounded-[6px] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <span>কাস্টমাইজ করুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* SPOTLIGHT 07: 100% MOBILE & AD SPEED OPTIMIZED */}
            <div className="bg-white text-[#003366] rounded-[12px] border-2 border-[#FD7F30] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1 bg-[#003366]"
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FD7F30]">
                    <Gauge className="w-4 h-4 shrink-0" />
                    <span>07 · HIGH-VELOCITY AD ENGINE</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#003366] bg-[#FFF7F2] border border-[#FD7F30]/40 px-2.5 py-1 rounded-[4px] tabular-nums">
                    FB &amp; TIKTOK READY
                  </span>
                </div>

                <h3 className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366] leading-snug">
                  ১০০% মোবাইল ও অ্যাড স্পিড অপ্টিমাইজড
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  মোবাইল ও ডেস্কটপে দ্রুত লোড হয়, যা Facebook ও TikTok অ্যাড ট্র্যাফিক থেকে বেশি অর্ডার আনে।
                </p>
              </div>

              {/* Speed & Ad ROAS Telemetry Panel */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-4 space-y-4">
                {/* 3 Big Punchy Speed Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-3 text-center">
                    <div className="font-bn-display text-xl sm:text-2xl font-bold text-[#FD7F30] tabular-nums">
                      0.4s
                    </div>
                    <div className="text-[11px] font-semibold text-[#4A5568] mt-0.5">
                      মোবাইল লোড টাইম
                    </div>
                  </div>
                  <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-3 text-center">
                    <div className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366] tabular-nums">
                      99/100
                    </div>
                    <div className="text-[11px] font-semibold text-[#4A5568] mt-0.5">
                      স্পিড অপ্টিমাইজড
                    </div>
                  </div>
                  <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-3 text-center">
                    <div className="font-bn-display text-xl sm:text-2xl font-bold text-[#059669] tabular-nums">
                      +3x
                    </div>
                    <div className="text-[11px] font-semibold text-[#4A5568] mt-0.5">
                      অ্যাড অর্ডার বুস্ট
                    </div>
                  </div>
                </div>

                {/* Speed Bars */}
                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-[#003366]">
                      <span className="inline-flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-[#FD7F30]" />
                        Facebook &amp; TikTok In-App Browser Speed
                      </span>
                      <span className="font-mono text-[#FD7F30] tabular-nums">99%</span>
                    </div>
                    <div className="h-2 bg-[#E2E8F0] rounded-[4px] overflow-hidden">
                      <div className="h-full bg-[#FD7F30] w-[99%] rounded-[4px]" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-[#003366]">
                      <span className="inline-flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-[#003366]" />
                        Zero-Lag 4G Mobile Checkout Conversion
                      </span>
                      <span className="font-mono text-[#003366] tabular-nums">100%</span>
                    </div>
                    <div className="h-2 bg-[#E2E8F0] rounded-[4px] overflow-hidden">
                      <div className="h-full bg-[#003366] w-full rounded-[4px]" />
                    </div>
                  </div>
                </div>

                {/* Ad Channel Strip */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {['Facebook Ads', 'TikTok Ads', '4G Instant COD'].map((ch) => (
                    <div
                      key={ch}
                      className="flex items-center justify-center gap-1 bg-white border border-[#E2E8F0] rounded-[5px] py-1.5 px-1.5 sm:px-2 text-[10px] sm:text-[11px] font-bold text-[#003366]"
                    >
                      <Check className="w-3 h-3 text-[#FD7F30] shrink-0" />
                      <span className="truncate">{ch}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#4A5568]">
                  অ্যাড ক্লিকের সাথে সাথেই পেজ ওপেন—বাউন্স রেট শূন্য
                </span>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#003366] hover:bg-[#FD7F30] text-white text-xs font-bold rounded-[6px] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>অ্যাড-রেডি পেজ বানান</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-DAY FREE TRIAL & 87% DISCOUNT PRICING */}
      <section id="pricing" className="bg-[#F7FAFC] py-14 sm:py-20 border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-display text-sm font-semibold text-[#FD7F30]">
                Pricing · 87% Limited Discount
              </p>
              <h2 className="font-bn-display text-2xl sm:text-4xl font-bold text-[#003366]">
                ৩ দিন ফ্রি ট্রায়াল, এরপর ৮৭% ছাড়ে আপনার পছন্দের প্ল্যান
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568]">
                প্রথমে ৩ দিন ফ্রি ব্যবহার করে নিশ্চিত হোন—তারপর মাত্র ৳৪৯/মাস অথবা এককালীন ৳১৯৯ দিয়ে স্থায়ীভাবে নিন।
              </p>
            </div>

            {trialInfo && (
              <div className="text-xs sm:text-sm font-bold text-[#003366] tabular-nums shrink-0">
                বর্তমান স্ট্যাটাস: <span className="text-[#FD7F30]">{trialInfo.label}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Card 1: 3-Day Free Trial */}
            <article className="bg-white border border-[#CBD5E1] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold text-[#4A5568]">
                  {PLAN_PRICING.trial.kicker}
                </p>
                <div className="space-y-1">
                  <h3 className="font-bn-display text-xl font-bold text-[#003366]">
                    {PLAN_PRICING.trial.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                    {PLAN_PRICING.trial.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EDF2F7] flex items-baseline gap-2 tabular-nums">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#003366]">৳০</span>
                  <span className="text-xs font-semibold text-[#4A5568]">
                    / {PLAN_PRICING.trial.billingLabel}
                  </span>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {PLAN_PRICING.trial.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => (onStartFreeTrial ? onStartFreeTrial() : onOpenConsultation())}
                className="w-full py-3 px-5 border-2 border-[#003366] bg-white hover:bg-[#003366] text-[#003366] hover:text-white text-sm font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {clientPlan?.trialStartedAt && clientPlan.tier === 'trial'
                  ? 'ফ্রি ট্রায়াল বিল্ডার খুলুন'
                  : '৩ দিনের ফ্রি ট্রায়াল শুরু করুন'}
              </button>
            </article>

            {/* Card 2: Monthly ৳49 (87% Off from ৳379) */}
            <article className="bg-white border border-[#CBD5E1] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold text-[#FD7F30]">
                  {PLAN_PRICING.monthly.kicker}
                </p>
                <div className="space-y-1">
                  <h3 className="font-bn-display text-xl font-bold text-[#003366]">
                    {PLAN_PRICING.monthly.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                    {PLAN_PRICING.monthly.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EDF2F7] space-y-1 tabular-nums">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="line-through text-[#718096]">রেগুলার ৳৩৭৯</span>
                    <span className="text-[#FD7F30]">· ৮৭% ডিসকাউন্ট</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#003366]">৳৪৯</span>
                    <span className="text-xs font-semibold text-[#4A5568]">
                      / {PLAN_PRICING.monthly.billingLabel}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {PLAN_PRICING.monthly.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check className="w-4 h-4 text-[#FD7F30] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => (onSelectPaidPlan ? onSelectPaidPlan('monthly') : onOpenConsultation())}
                className="w-full py-3 px-5 bg-[#003366] hover:bg-[#002244] text-white text-sm font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {clientPlan?.tier === 'monthly' ? 'মাসিক প্ল্যান সক্রিয় আছে' : '৳৪৯/মাস প্ল্যান নিন'}
              </button>
            </article>

            {/* Card 3: Permanent ৳199 (87% Off from ৳1,530) — Primary Focal Card */}
            <article className="bg-[#003366] text-white border-2 border-[#FD7F30] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md">
              <div className="space-y-4">
                <p className="text-xs font-bold text-[#FFB53F]">
                  {PLAN_PRICING.permanent.kicker}
                </p>
                <div className="space-y-1">
                  <h3 className="font-bn-display text-xl font-bold text-white">
                    {PLAN_PRICING.permanent.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#ECECEC] leading-relaxed">
                    {PLAN_PRICING.permanent.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/15 space-y-1 tabular-nums">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="line-through text-white/60">রেগুলার ৳১,৫৩০</span>
                    <span className="text-[#FFB53F]">· ৮৭% ডিসকাউন্ট</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#FFB53F]">৳১৯৯</span>
                    <span className="text-xs font-semibold text-white/85">
                      / {PLAN_PRICING.permanent.billingLabel}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {PLAN_PRICING.permanent.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-white/95">
                      <Check className="w-4 h-4 text-[#FFB53F] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => (onSelectPaidPlan ? onSelectPaidPlan('permanent') : onOpenConsultation())}
                className="w-full py-3 px-5 bg-[#FD7F30] hover:bg-white text-white hover:text-[#003366] text-sm font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {clientPlan?.tier === 'permanent'
                  ? 'পার্মানেন্ট প্ল্যান সক্রিয় আছে'
                  : '৳১৯৯ দিয়ে পার্মানেন্ট কিনুন'}
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 6. SPLIT FAQs & QUICK LAUNCH WORKSPACE */}
      <section className="bg-white py-14 sm:py-20">
        <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Clean Editorial FAQs */}
          <div id="faqs" className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-semibold text-[#FD7F30]">FAQs</p>
              <h2 className="font-bn-display text-2xl sm:text-3xl font-bold text-[#003366]">
                সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর
              </h2>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span
                        className={`text-base sm:text-[17px] font-semibold leading-snug transition-colors ${
                          isOpen ? 'text-[#FD7F30]' : 'text-[#003366] group-hover:text-[#FD7F30]'
                        }`}
                      >
                        {item.q}
                      </span>
                      <span className="text-[#4A5568] shrink-0">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-4 pr-6 text-sm sm:text-[15px] text-[#4A5568] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Quick Launch Form */}
          <div id="contact" className="lg:col-span-5">
            <div className="bg-[#F8FAFC] rounded-[12px] border-2 border-[#003366] p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <p className="font-display text-xs font-bold text-[#FD7F30]">Quick Launch</p>
                <h2 className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366]">
                  এখনই আপনার ল্যান্ডিং পেজ বানান
                </h2>
                <p className="text-xs text-[#4A5568]">
                  তথ্য লিখে সাবমিট করলে সাথে সাথেই এডিটর খুলে যাবে
                </p>
              </div>

              <form onSubmit={handleBottomQuickLaunch} className="space-y-3.5">
                <div className="space-y-1">
                  <label htmlFor="quick-title" className="block text-xs font-bold text-[#003366]">
                    পণ্যের নাম *
                  </label>
                  <input
                    id="quick-title"
                    type="text"
                    required
                    value={quickTitle}
                    onChange={(e) => setQuickTitle(e.target.value)}
                    placeholder="যেমন: প্রিমিয়াম অর্গানিক মধু"
                    className="w-full h-[42px] px-3.5 rounded-[5px] bg-white border border-[#CBD5E1] focus:border-[#003366] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="quick-price" className="block text-xs font-bold text-[#003366]">
                    অফার প্রাইস (টাকায়) *
                  </label>
                  <input
                    id="quick-price"
                    type="number"
                    required
                    min={1}
                    value={quickPrice}
                    onChange={(e) => setQuickPrice(e.target.value)}
                    placeholder="950"
                    className="w-full h-[42px] px-3.5 rounded-[5px] bg-white border border-[#CBD5E1] focus:border-[#003366] text-sm tabular-nums text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="quick-cat" className="block text-xs font-bold text-[#003366]">
                    ক্যাটাগরি (ঐচ্ছিক)
                  </label>
                  <input
                    id="quick-cat"
                    type="text"
                    value={quickCategory}
                    onChange={(e) => setQuickCategory(e.target.value)}
                    placeholder="যেমন: অর্গানিক ফুড, ফ্যাশন"
                    className="w-full h-[42px] px-3.5 rounded-[5px] bg-white border border-[#CBD5E1] focus:border-[#003366] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                  />
                </div>

                <div className="space-y-1.5 pt-0.5">
                  <p className="text-xs font-bold text-[#003366]">পেমেন্ট অপশন</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1E293B]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="bottomPayMode"
                        checked={quickPayments === 'all'}
                        onChange={() => setQuickPayments('all')}
                        className="w-4 h-4 accent-[#FD7F30] cursor-pointer"
                      />
                      <span>COD + bKash &amp; Nagad</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="bottomPayMode"
                        checked={quickPayments === 'cod'}
                        onChange={() => setQuickPayments('cod')}
                        className="w-4 h-4 accent-[#FD7F30] cursor-pointer"
                      />
                      <span>শুধু ক্যাশ অন ডেলিভারি</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-[44px] bg-[#FD7F30] hover:bg-[#003366] text-white font-bold text-sm sm:text-base rounded-[6px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>ডিজাইন ও পেজ তৈরি করুন</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
