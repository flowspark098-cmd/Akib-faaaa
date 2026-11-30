import React, { useState, useEffect, useRef } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  Lock,
  Menu,
  MessageCircle,
  Pause,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  User,
} from 'lucide-react';
import { LandingPageData, OrderRecord } from './GeneratedEcommerceLandingPage';
import {
  LandingTemplateId,
  PresetNicheKey,
  getTemplateMeta,
} from '../data/landingTemplates';
import { getNicheCopyPack } from '../data/nicheCopyPacks';

import imgHoney from '../assets/images/organic_honey_jar_1795856278769.jpg';
import imgDates1 from '../assets/images/fresh_seedless_dates_1792212439833.jpg';
import imgDates2 from '../assets/images/dates_box_pack_1792212501704.jpg';
import imgDates3 from '../assets/images/dates_closeup_texture_1792212521391.jpg';
import imgSaree from '../assets/images/jamdani_saree_model_1795856279094.jpg';
import imgSkincare from '../assets/images/skincare_oil_bottles_1795856280213.jpg';
import imgSoap from '../assets/images/organic_soap_wellness_1795856279992.jpg';
import imgWatch from '../assets/images/product_watch_1792204562245.jpg';
import imgCamera from '../assets/images/product_camera_1792204530575.jpg';
import imgShoe from '../assets/images/product_shoe_1792204514832.jpg';
import imgCraft from '../assets/images/traditional_clay_pottery_1795856279535.jpg';
import imgVase from '../assets/images/product_vase_1792204545264.jpg';
import imgBlackVase from '../assets/images/product_black_vase_1792204591671.jpg';
import imgGiftBook from '../assets/images/product_book_1792204576708.jpg';
import imgMango from '../assets/images/product_mango_basket_1796048189484.jpg';
import imgKurti from '../assets/images/product_kurti_fashion_1796048189332.jpg';
import imgLeather from '../assets/images/product_leather_wallet_1796048188991.jpg';
import imgSmartwatchWrist from '../assets/images/product_smartwatch_wrist_1796048189526.jpg';
import imgBedding from '../assets/images/product_bedding_linen_1796048189781.jpg';
import imgGhee from '../assets/images/product_kitchen_ghee_1796048191184.jpg';

interface FramexLandingTemplatesProps {
  templateId: LandingTemplateId;
  data?: LandingPageData;
  onPlaceOrder?: (order: OrderRecord) => void;
}

const NICHE_IMAGE_MAP: Record<PresetNicheKey, [string, string, string, string]> = {
  honey: [imgHoney, imgDates2, imgDates1, imgGhee],
  dates: [imgDates1, imgDates2, imgDates3, imgDates1],
  mango: [imgMango, imgDates2, imgDates1, imgHoney],
  ghee: [imgGhee, imgHoney, imgCraft, imgDates1],
  moringa: [imgSoap, imgSkincare, imgHoney, imgSoap],
  nuts: [imgDates2, imgDates1, imgDates3, imgHoney],
  saree: [imgSaree, imgKurti, imgCraft, imgVase],
  kurti: [imgKurti, imgSaree, imgCraft, imgVase],
  'three-piece': [imgKurti, imgSaree, imgVase, imgCraft],
  borkha: [imgKurti, imgSaree, imgBlackVase, imgVase],
  fashion: [imgKurti, imgShoe, imgLeather, imgWatch],
  sneakers: [imgShoe, imgWatch, imgLeather, imgShoe],
  leather: [imgLeather, imgWatch, imgShoe, imgBlackVase],
  watch: [imgSmartwatchWrist, imgWatch, imgCamera, imgBlackVase],
  gadget: [imgCamera, imgSmartwatchWrist, imgWatch, imgBlackVase],
  electronics: [imgCamera, imgWatch, imgSmartwatchWrist, imgBlackVase],
  skincare: [imgSkincare, imgSoap, imgVase, imgSkincare],
  beauty: [imgSkincare, imgSoap, imgVase, imgSkincare],
  attar: [imgSkincare, imgBlackVase, imgSoap, imgWatch],
  jewellery: [imgWatch, imgSaree, imgKurti, imgGiftBook],
  kitchen: [imgGhee, imgCraft, imgVase, imgBlackVase],
  craft: [imgCraft, imgVase, imgSaree, imgCraft],
  bedsheet: [imgBedding, imgVase, imgCraft, imgBedding],
  home: [imgBedding, imgVase, imgBlackVase, imgCraft],
  toy: [imgGiftBook, imgCraft, imgVase, imgCamera],
  grocery: [imgGhee, imgHoney, imgDates1, imgMango],
  pets: [imgCraft, imgDates2, imgSoap, imgHoney],
  gift: [imgGiftBook, imgSkincare, imgLeather, imgVase],
};

function getShortHeroHook(fullText: string, fallbackHook: string): string {
  const cleaned = fullText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallbackHook;
  const firstSentenceMatch = cleaned.match(/^[^।.!?]+[।.!?]?/);
  const firstSentence = (firstSentenceMatch?.[0] || cleaned).trim();
  if (firstSentence.length <= 105) {
    return firstSentence;
  }
  const clipped = firstSentence.slice(0, 102);
  const lastSpace = clipped.lastIndexOf(' ');
  return `${(lastSpace > 45 ? clipped.slice(0, lastSpace) : clipped).trim()}...`;
}

function splitLeadTitle(rawLine: string): { lead: string; body: string } {
  const idx = rawLine.indexOf(':');
  if (idx > 2 && idx < 42) {
    return {
      lead: rawLine.slice(0, idx + 1).trim(),
      body: rawLine.slice(idx + 1).trim(),
    };
  }
  return { lead: '', body: rawLine.trim() };
}

export const FramexLandingTemplates: React.FC<FramexLandingTemplatesProps> = ({
  templateId,
  data,
  onPlaceOrder,
}) => {
  const meta = getTemplateMeta(templateId);
  const engine = meta.engine;
  const sample = meta.defaultSample;
  const nicheCopy = getNicheCopyPack(meta.nicheKey);
  const isDark = Boolean(meta.darkMode);
  const isSerif = Boolean(meta.serifHeading);

  const checkoutRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  const userProvidedTitle = (data?.productTitle || '').trim();
  const isGenericPlaceholderTitle =
    !userProvidedTitle ||
    userProvidedTitle === 'আপনার পণ্য' ||
    userProvidedTitle === 'আপনার প্রিমিয়াম পণ্য';

  const title = !isGenericPlaceholderTitle
    ? userProvidedTitle
    : sample?.productTitle || 'প্রিমিয়াম অর্গানিক প্রোডাক্ট';

  const userBrand = (data?.brandName || '').trim();
  const brandName =
    userBrand && userBrand !== 'OFFICIAL BD STORE' && userBrand !== 'TRUSTED BD STORE'
      ? userBrand
      : sample?.brandName || 'FrameX Studio BD';

  const badgeTag =
    (data?.heroBadgeTag || '').trim() ||
    sample?.badge ||
    nicheCopy.heroKicker;

  const unitLabel = (data?.unitLabel || '').trim() || sample?.unitLabel || 'পিস';
  const categoryName = (data?.productCategory || '').trim() || sample?.category || 'কালেকশন';

  const applyOffer = data?.applyOffer !== false;
  const regularPrice =
    data?.regularPrice && data.regularPrice !== 1200
      ? data.regularPrice
      : sample?.regularPrice || data?.regularPrice || 1450;
  const unitPrice = applyOffer
    ? data?.offerPrice && data.offerPrice !== 960 && data.offerPrice !== 900
      ? data.offerPrice
      : sample?.offerPrice || data?.offerPrice || 990
    : regularPrice;

  const discountPercent =
    applyOffer && regularPrice > unitPrice
      ? Math.round(((regularPrice - unitPrice) / regularPrice) * 100)
      : 0;
  const savingsAmount = Math.max(0, regularPrice - unitPrice);

  const insideCharge = data?.insideDhakaCharge ?? 60;
  const outsideCharge = data?.outsideDhakaCharge ?? 120;
  const ctaText = (data?.ctaButtonText || '').trim() || 'অর্ডার করুন';
  const heroHeadline = !isGenericPlaceholderTitle
    ? userProvidedTitle
    : nicheCopy.heroHeadline || title;
  const heroSpecSubtitle = !isGenericPlaceholderTitle
    ? nicheCopy.specSubline
    : `${title} · ${nicheCopy.specSubline}`;
  const benefitsHeading =
    (data?.benefitsHeading || '').trim() ||
    nicheCopy.storyTitle ||
    nicheCopy.benefitsHeading;
  const benefitsIntro = (data?.benefitsIntroText || '').trim() || nicheCopy.benefitsIntro;
  const storySecondParagraph = !(data?.benefitsIntroText || '').trim()
    ? nicheCopy.storySecondParagraph || ''
    : '';
  const heroHook = (data?.benefitsIntroText || '').trim()
    ? getShortHeroHook(data?.benefitsIntroText || '', nicheCopy.heroHook)
    : nicheCopy.heroHook;
  const checkoutHeading =
    (data?.checkoutHeading || '').trim() || 'নিচের ফর্মে আপনার অর্ডার কনফার্ম করুন';
  const whatsappNumber = (data?.whatsappNumber || '').trim() || '01869721691';
  const cleanWa = whatsappNumber.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanWa.startsWith('0') ? `88${cleanWa}` : cleanWa}`;

  const rawBenefits = (data?.keyBenefits || '')
    .split('\n')
    .map((s) => s.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const structuredBenefits =
    rawBenefits.length > 0
      ? rawBenefits.map(splitLeadTitle)
      : nicheCopy.benefits.map((b) => ({ lead: b.title, body: b.desc }));

  const uploadedImgs = (data?.productImages || []).filter(Boolean);
  const nicheImgs = NICHE_IMAGE_MAP[meta.nicheKey] || [imgHoney, imgDates2, imgWatch, imgCraft];
  const gallery =
    uploadedImgs.length >= 4
      ? uploadedImgs.slice(0, 4)
      : uploadedImgs.length > 0
        ? [...uploadedImgs, ...nicheImgs].slice(0, 4)
        : nicheImgs;

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const mainPhoto = gallery[activePhotoIndex % gallery.length] || gallery[0];

  const [selectedPackIdx, setSelectedPackIdx] = useState(1);
  const packages = [
    {
      label: `১ ${unitLabel}`,
      qty: 1,
      price: unitPrice,
      oldPrice: regularPrice,
      saveText: savingsAmount > 0 ? `সাশ্রয় ৳${savingsAmount}` : 'রেগুলার প্যাক',
      tag: '',
    },
    {
      label: `২ ${unitLabel} কম্বো`,
      qty: 2,
      price: Math.round(unitPrice * 1.9),
      oldPrice: regularPrice * 2,
      saveText: `সাশ্রয় ৳${Math.max(100, regularPrice * 2 - Math.round(unitPrice * 1.9))}`,
      tag: 'সবচেয়ে জনপ্রিয় ও সাশ্রয়ী',
    },
    {
      label: `৩ ${unitLabel} ফ্যামিলি প্যাক`,
      qty: 3,
      price: Math.round(unitPrice * 2.75),
      oldPrice: regularPrice * 3,
      saveText: `সাশ্রয় ৳${Math.max(200, regularPrice * 3 - Math.round(unitPrice * 2.75))}`,
      tag: 'ফ্যামিলি সেভার',
    },
  ];
  const activePack = packages[selectedPackIdx] || packages[0];

  const [countdown, setCountdown] = useState({
    hours: data?.countdownHours ?? 2,
    minutes: 59,
    seconds: 56,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 2, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryArea, setDeliveryArea] = useState<'inside' | 'outside'>('inside');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [activeStoreTab, setActiveStoreTab] = useState<'best' | 'new' | 'sale'>('best');

  const deliveryFee = deliveryArea === 'inside' ? insideCharge : outsideCharge;
  const grandTotal = activePack.price + deliveryFee;

  const primary = meta.primaryColor || '#C2410C';
  const topBarBg = meta.topBarBg || meta.accentColor || '#1C1917';
  const pageBg = meta.pageBg || (isDark ? '#0F0F10' : '#FBF8F3');
  const cardBg = isDark ? '#161618' : '#FFFFFF';
  const textColor = isDark ? '#F8FAFC' : '#1C1917';
  const mutedColor = isDark ? '#A1A1AA' : '#57534E';
  const borderColor = isDark ? '#27272A' : '#E5E0D8';
  const isBasicDarkEngine = engine === 'basic-dark';
  const headingFont = isBasicDarkEngine
    ? 'font-condensed'
    : isSerif
      ? 'font-serif'
      : 'font-bn-display';
  const headingWeight = isSerif ? 'font-semibold' : 'font-bold';

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) return;
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      id: orderId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      deliveryArea,
      packageTitle: `${title} (${activePack.label})`,
      packagePrice: activePack.price,
      quantity: activePack.qty,
      deliveryFee,
      grandTotal,
      paymentMethod,
      status: 'pending',
      createdAt: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
    };
    onPlaceOrder?.(newOrder);
    setSubmittedOrderId(orderId);
  };

  const faqItems = [
    {
      q: 'অর্ডার করতে কি কোনো অগ্রিম টাকা দিতে হবে?',
      a: 'না, এক টাকাও অগ্রিম লাগবে না। পণ্য হাতে পেয়ে খুলে দেখে তারপর ডেলিভারিম্যানকে মূল্য পরিশোধ করবেন।',
    },
    {
      q: 'ডেলিভারি পেতে কত দিন সময় লাগবে?',
      a: 'ঢাকার ভেতরে ২৪–৪৮ ঘণ্টা এবং ঢাকার বাইরে সারাদেশে ২–৩ কর্মদিবসের মধ্যে হোম ডেলিভারি পৌঁছে যায়।',
    },
    {
      q: 'পণ্য পছন্দ না হলে বা সমস্যা থাকলে কী করব?',
      a: 'রাইডারের সামনে দেখে পছন্দ না হলে তৎক্ষণাৎ রিটার্ন করতে পারবেন। পাশাপাশি ৩ দিনের সহজ রিপ্লেসমেন্ট সুবিধা থাকছে।',
    },
    {
      q: 'ফোন বা WhatsApp-এ অর্ডার করা যাবে কি?',
      a: `হ্যাঁ, ${whatsappNumber} নম্বরে সরাসরি কল বা WhatsApp-এ নাম-ঠিকানা পাঠিয়েও অর্ডার কনফার্ম করতে পারবেন।`,
    },
  ];

  const reviews =
    !isGenericPlaceholderTitle
      ? [
          {
            name: 'তানভীর আহমেদ',
            city: 'ঢাকা',
            text: `${title} হাতে পাওয়ার পর সত্যিই খুব ভালো লেগেছে। ছবির সাথে শতভাগ মিল এবং প্যাকেজিং ছিল সুরক্ষিত।`,
          },
          {
            name: 'ফারজানা আক্তার',
            city: 'চট্টগ্রাম',
            text: `${brandName} এর ডেলিভারি বেশ দ্রুত। কোনো অগ্রিম ছাড়াই দেখে নিয়ে পেমেন্ট করেছি।`,
          },
          {
            name: 'মেহেদী হাসান',
            city: 'সিলেট',
            text: 'মান ও দাম দুই দিক থেকেই সেরা লেগেছে। পরিবারের জন্য আরও ২টি অর্ডার দিয়েছি।',
          },
        ]
      : nicheCopy.reviews;

  const renderReviewsSection = () => (
    <section id="fx-reviews" className="max-w-5xl mx-auto px-4 @[640px]:px-6 py-8 @[640px]:py-12">
      <div className="flex flex-col @[640px]:flex-row @[640px]:items-end justify-between gap-2 mb-5">
        <div>
          <p style={{ color: primary }} className="text-[11px] font-semibold tracking-wide uppercase">
            ভেরিফায়েড ক্রেতা · ৪.৯★ রেটিং
          </p>
          <h2 className={`${headingFont} text-xl @[640px]:text-2xl ${headingWeight} mt-0.5`}>
            সম্মানিত ক্রেতাদের মতামত
          </h2>
        </div>
        <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold tabular-nums">
          <Star className="w-4 h-4 fill-amber-400" />
          <span>৪.৯ / ৫ (৩২০+ রিভিউ)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 @[768px]:grid-cols-3 gap-3.5">
        {reviews.map((r) => (
          <div
            key={r.name}
            style={{ backgroundColor: cardBg, borderColor }}
            className="rounded-[10px] border p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-amber-500 font-bold">★★★★★</span>
                <span style={{ color: mutedColor }} className="font-medium">ভেরিফায়েড অর্ডার</span>
              </div>
              <p className="text-xs @[640px]:text-sm leading-relaxed opacity-90">“{r.text}”</p>
            </div>
            <div
              style={{ borderColor }}
              className="pt-2.5 border-t text-xs font-semibold flex items-center justify-between"
            >
              <span>{r.name}</span>
              <span style={{ color: mutedColor }}>{r.city}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderFaqSection = () => (
    <section
      id="fx-faq"
      ref={faqRef}
      className="max-w-3xl mx-auto px-4 @[640px]:px-6 py-6 @[640px]:py-9 space-y-2.5"
    >
      <h2 className={`${headingFont} text-lg @[640px]:text-2xl ${headingWeight} text-center mb-4`}>
        সাধারণ প্রশ্ন ও উত্তর
      </h2>
      {faqItems.map((item, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={item.q}
            style={{ backgroundColor: cardBg, borderColor }}
            className="rounded-[8px] border overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
            >
              <span className="text-xs @[640px]:text-sm font-semibold">{item.q}</span>
              {isOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0 opacity-70" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0 opacity-70" />
              )}
            </button>
            {isOpen && (
              <div
                style={{ color: mutedColor, borderColor }}
                className="px-4 pb-3 pt-2 border-t text-xs @[640px]:text-sm leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );

  // Value Deals Stack (Rendered separately on Swift right above #F4EEE6 Checkout Wrapper)
  const renderValueDealCards = () => (
    <div className="space-y-3 pt-1">
      {packages.map((pack, idx) => {
        const isSelected = selectedPackIdx === idx;
        const badgeLabel =
          idx === 1 ? 'সবচেয়ে জনপ্রিয়' : idx === 2 ? 'সর্বোচ্চ সাশ্রয়' : pack.tag;
        return (
          <button
            key={pack.label}
            type="button"
            onClick={() => setSelectedPackIdx(idx)}
            style={{
              borderColor: isSelected ? primary : borderColor,
              backgroundColor: cardBg,
            }}
            className={`relative w-full text-left px-4 py-3.5 rounded-[10px] border-2 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
              isSelected ? 'shadow-xs' : ''
            }`}
          >
            {badgeLabel && (
              <span
                style={{ backgroundColor: isSelected ? primary : '#292524' }}
                className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white"
              >
                {badgeLabel}
              </span>
            )}

            <div className="flex items-center gap-3 min-w-0">
              <span
                style={{
                  borderColor: isSelected ? primary : '#CBD5E1',
                  backgroundColor: isSelected ? primary : 'transparent',
                }}
                className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
              >
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold">{pack.label}</span>
                  <span
                    style={{
                      backgroundColor: isDark ? '#27272A' : '#F3E7D8',
                      color: isDark ? '#FBBF24' : '#7C2D12',
                    }}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  >
                    {pack.saveText}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right tabular-nums shrink-0">
              <div style={{ color: mutedColor }} className="text-[10px]">
                অফার মূল্য
              </div>
              <div className="flex items-baseline justify-end gap-1.5">
                <span
                  className="text-base @[640px]:text-lg font-bold"
                  style={{ color: isSelected ? primary : textColor }}
                >
                  ৳{pack.price}
                </span>
                {pack.oldPrice > pack.price && (
                  <span className="text-[11px] line-through opacity-50">৳{pack.oldPrice}</span>
                )}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  // =========================================================================
  // FRAMEX CLEAN STEPPED COD CHECKOUT (Matches swift-dates.webp cleanly, compact width!)
  // =========================================================================
  const renderCheckoutSection = (warmTintWrapper = false, showPacksInside = true) => {
    if (data?.sections?.showCheckout === false) return null;
    const subtleSurface = isDark ? '#1E1E22' : '#FAFAFA';
    const wrapperBg = warmTintWrapper ? (isDark ? '#121214' : '#F4EEE6') : 'transparent';

    return (
      <section
        id="fx-checkout"
        ref={checkoutRef}
        style={{ backgroundColor: wrapperBg }}
        className="w-full py-8 @[640px]:py-12 px-3.5 @[640px]:px-6 scroll-mt-4"
      >
        <div className="max-w-[600px] mx-auto space-y-5">
          <div className="text-center space-y-1.5">
            <span
              style={{
                backgroundColor: isDark ? '#27272A' : '#FFFFFF',
                borderColor,
                color: mutedColor,
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold"
            >
              <Truck className="w-3.5 h-3.5" style={{ color: primary }} />
              <span>ক্যাশ অন ডেলিভারি</span>
            </span>
            <h2 className={`${headingFont} text-xl @[640px]:text-2xl ${headingWeight}`}>
              {checkoutHeading}
            </h2>
            <p style={{ color: mutedColor }} className="text-xs">
              কোনো অগ্রিম পেমেন্ট নয়। হাতে পেয়ে পণ্য দেখে মূল্য পরিশোধ করুন।
            </p>
          </div>

          {showPacksInside && renderValueDealCards()}

          {/* White Order Form Card */}
          <div
            style={{ backgroundColor: cardBg, borderColor }}
            className="rounded-[12px] border p-4 @[640px]:p-6 shadow-xs"
          >
            {submittedOrderId ? (
              <div className="py-5 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 mx-auto text-emerald-500" />
                <h3 className="text-lg font-bold">ধন্যবাদ! আপনার অর্ডার কনফার্ম হয়েছে</h3>
                <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm">
                  অর্ডার নম্বর: <span className="font-mono font-bold text-current">{submittedOrderId}</span> · মোট:{' '}
                  <strong className="tabular-nums">৳{grandTotal}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedOrderId(null)}
                  style={{ backgroundColor: primary }}
                  className="px-5 py-2.5 rounded-[6px] text-white text-xs font-bold cursor-pointer"
                >
                  আরেকটি অর্ডার করুন
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-3.5">
                <div className="flex items-center gap-2 pb-1">
                  <span
                    style={{ backgroundColor: primary }}
                    className="w-5 h-5 rounded-full text-white text-[11px] font-bold flex items-center justify-center shrink-0"
                  >
                    ১
                  </span>
                  <span className="text-xs @[640px]:text-sm font-bold">ডেলিভারি তথ্য লিখুন</span>
                </div>

                <div className="grid grid-cols-1 @[520px]:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold">আপনার নাম *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="পূর্ণ নাম লিখুন"
                      style={{ backgroundColor: subtleSurface, borderColor, color: textColor }}
                      className="w-full h-[40px] px-3 rounded-[6px] border text-xs @[640px]:text-sm focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold">মোবাইল নম্বর *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      style={{ backgroundColor: subtleSurface, borderColor, color: textColor }}
                      className="w-full h-[40px] px-3 rounded-[6px] border text-xs @[640px]:text-sm font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold">সম্পূর্ণ ডেলিভারি ঠিকানা *</label>
                  <input
                    type="text"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="বাসা/হোল্ডিং, রোড, থানা, জেলা"
                    style={{ backgroundColor: subtleSurface, borderColor, color: textColor }}
                    className="w-full h-[40px] px-3 rounded-[6px] border text-xs @[640px]:text-sm focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setDeliveryArea('inside')}
                    style={{
                      borderColor: deliveryArea === 'inside' ? primary : borderColor,
                      backgroundColor: deliveryArea === 'inside' ? (isDark ? '#27272A' : '#FFFBF5') : subtleSurface,
                    }}
                    className="py-2 px-3 rounded-[6px] border text-center cursor-pointer tabular-nums"
                  >
                    ঢাকার ভিতরে · ৳{insideCharge}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryArea('outside')}
                    style={{
                      borderColor: deliveryArea === 'outside' ? primary : borderColor,
                      backgroundColor: deliveryArea === 'outside' ? (isDark ? '#27272A' : '#FFFBF5') : subtleSurface,
                    }}
                    className="py-2 px-3 rounded-[6px] border text-center cursor-pointer tabular-nums"
                  >
                    ঢাকার বাইরে · ৳{outsideCharge}
                  </button>
                </div>

                <div style={{ borderColor }} className="border-t border-b py-2.5 space-y-1 text-xs tabular-nums">
                  <div className="flex justify-between opacity-80">
                    <span className="truncate pr-2">{title} ({activePack.label})</span>
                    <span className="font-semibold shrink-0">৳{activePack.price}</span>
                  </div>
                  <div className="flex justify-between opacity-80">
                    <span>ডেলিভারি চার্জ</span>
                    <span className="font-semibold">{deliveryFee === 0 ? 'ফ্রি' : `৳${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-bold">
                    <span>মোট পরিশোধযোগ্য</span>
                    <span style={{ color: primary }}>৳{grandTotal}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
                  {([
                    { id: 'cod', label: 'ক্যাশ অন ডেলিভারি' },
                    { id: 'bkash', label: 'বিকাশ' },
                    { id: 'nagad', label: 'নগদ' },
                  ] as const).map((pm) => {
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        style={{
                          borderColor: active ? primary : borderColor,
                          color: active ? primary : textColor,
                          backgroundColor: subtleSurface,
                        }}
                        className="py-2 px-2 rounded-[6px] border text-center cursor-pointer truncate"
                      >
                        {pm.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="submit"
                  style={{ backgroundColor: primary }}
                  className="w-full py-3 rounded-[8px] text-white font-bold text-sm cursor-pointer shadow-xs flex items-center justify-center gap-2 tabular-nums"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>অর্ডার কনফার্ম করুন · ৳{grandTotal}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  };

  const renderFooterAndFloatingContacts = () => (
    <>
      <footer
        style={{ backgroundColor: isDark ? '#060607' : topBarBg, color: '#FFFFFF' }}
        className="py-6 px-4 text-center text-xs space-y-1"
      >
        <div className="font-bold text-sm">{brandName}</div>
        <div className="opacity-80">
          সারা বাংলাদেশে ক্যাশ অন ডেলিভারি · হটলাইন: {whatsappNumber}
        </div>
      </footer>

      <div className="fixed bottom-3 right-3 z-40 flex flex-col gap-2">
        <a
          href={`tel:${whatsappNumber}`}
          title="কল করুন"
          className="w-9 h-9 rounded-full bg-[#16A34A] text-white shadow-lg flex items-center justify-center"
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp"
          className="w-9 h-9 rounded-full bg-[#22C55E] text-white shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </>
  );

  // =========================================================================
  // ENGINE 1: BLAZE (Matches blaze-honey.webp / blaze-smartwatch.webp 1:1)
  // =========================================================================
  if (engine === 'blaze') {
    return (
      <div
        style={{ backgroundColor: pageBg, color: textColor }}
        className="@container min-h-screen w-full overflow-x-hidden antialiased"
      >
        {/* 1. Slim Black Top Promo Bar */}
        <div className="bg-[#111111] text-white text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-medium tabular-nums">
          {unitLabel} প্যাক মাত্র ৳{unitPrice} {regularPrice > unitPrice ? `— আগে ছিল ৳${regularPrice}` : ''}
        </div>

        {/* 2. White Sticky Nav */}
        <header className="bg-white border-b border-[#E5E0D8] sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 h-12 @[640px]:h-14 flex items-center justify-between gap-3">
            <span className="font-bold text-sm @[640px]:text-lg text-[#1C1917] truncate">
              {brandName}
            </span>
            <nav className="hidden @[768px]:flex items-center gap-6 text-xs font-medium text-[#57534E]">
              <a href="#fx-benefits" className="hover:text-black">বৈশিষ্ট্য</a>
              <a href="#fx-gallery" className="hover:text-black">ছবি দেখুন</a>
              <a href="#fx-reviews" className="hover:text-black">রিভিউ</a>
              <a href="#fx-faq" className="hover:text-black">FAQ</a>
            </nav>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`tel:${whatsappNumber}`}
                className="hidden @[640px]:inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] tabular-nums"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{whatsappNumber}</span>
              </a>
              <button
                type="button"
                onClick={scrollToCheckout}
                className="px-3.5 py-1.5 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white rounded-[3px] text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                অর্ডার করুন
              </button>
            </div>
          </div>
        </header>

        {/* 3. Accent Strip */}
        <div
          style={{ backgroundColor: primary }}
          className="text-white text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-semibold"
        >
          {badgeTag} — স্টক শেষ হওয়ার আগেই অর্ডার কনফার্ম করুন
        </div>

        {/* 4. Split Hero */}
        <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-5 @[640px]:py-10">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-5 @[640px]:gap-9 items-center">
            <div className="@[900px]:col-span-6">
              <div className="relative bg-white border border-[#E5E0D8] overflow-hidden">
                {discountPercent > 0 && (
                  <span
                    style={{ backgroundColor: primary }}
                    className="absolute top-3 left-3 z-10 px-2.5 py-0.5 text-white text-[10px] @[640px]:text-xs font-bold tabular-nums"
                  >
                    {discountPercent}% ছাড়
                  </span>
                )}
                <img
                  src={mainPhoto}
                  alt={title}
                  className="w-full aspect-[4/3] @[640px]:aspect-square object-cover block"
                />
              </div>
            </div>

            <div className="@[900px]:col-span-6 space-y-3.5">
              <div className="space-y-1.5">
                <h1 className="font-bn-display text-2xl @[640px]:text-[34px] @[900px]:text-[38px] font-bold leading-[1.2] text-[#1C1917]">
                  {heroHeadline}
                </h1>
                <p className="text-xs @[640px]:text-sm font-medium text-[#57534E]">
                  {heroSpecSubtitle}
                </p>
              </div>

              <p className="text-xs @[640px]:text-sm text-[#57534E] leading-relaxed line-clamp-2">
                {heroHook}
              </p>

              {/* Price with "থেকে" prefix + signature slanted strike line */}
              <div className="space-y-1 tabular-nums pt-0.5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-xs font-medium text-[#78716C]">থেকে</span>
                  <span style={{ color: primary }} className="text-3xl @[640px]:text-4xl font-bold tracking-tight">
                    ৳{unitPrice}
                  </span>
                  {regularPrice > unitPrice && (
                    <span className="relative inline-block text-base @[640px]:text-lg font-medium text-[#9CA3AF]">
                      ৳{regularPrice}
                      <span
                        style={{ backgroundColor: primary }}
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] -rotate-12"
                      />
                    </span>
                  )}
                </div>
                {savingsAmount > 0 && (
                  <div className="text-xs font-semibold text-emerald-700">
                    সাশ্রয় ৳{savingsAmount}
                  </div>
                )}
              </div>

              {/* Crisp White Bordered Offer Timer Box */}
              <div className="bg-white border border-[#E5E0D8] px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] @[640px]:text-xs font-semibold text-[#1C1917]">
                  অফার শেষ হচ্ছে
                </span>
                <div className="flex items-center gap-1.5 tabular-nums">
                  {[
                    { val: String(countdown.hours).padStart(2, '0'), lbl: 'ঘণ্টা' },
                    { val: String(countdown.minutes).padStart(2, '0'), lbl: 'মিনিট' },
                    { val: String(countdown.seconds).padStart(2, '0'), lbl: 'সেকেন্ড' },
                  ].map((t) => (
                    <div
                      key={t.lbl}
                      className="border border-[#E5E0D8] px-2 py-1 text-center min-w-[44px]"
                    >
                      <div className="text-xs @[640px]:text-sm font-bold leading-none">{t.val}</div>
                      <div className="text-[9px] text-[#78716C] mt-0.5">{t.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side-by-Side Buttons */}
              <div className="flex flex-col @[480px]:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={scrollToCheckout}
                  style={{ backgroundColor: primary }}
                  className="flex-1 py-3 px-4 text-white text-xs @[640px]:text-sm font-bold rounded-[4px] cursor-pointer"
                >
                  {ctaText} — ক্যাশ অন ডেলিভারি
                </button>
                <a
                  href={`tel:${whatsappNumber}`}
                  className="py-3 px-4 bg-white border border-[#D6D3D1] text-[#1C1917] text-xs @[640px]:text-sm font-semibold rounded-[4px] inline-flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>কল করে অর্ডার</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3 text-[11px] text-[#78716C] pt-0.5">
                <span>• কোনো অগ্রিম লাগবে না</span>
                <span>• সারাদেশে হোম ডেলিভারি</span>
                <span>• ৩ দিনে সহজ রিটার্ন</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4-Cell Hairline Trust Grid */}
        <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 pb-6">
          <div className="bg-white border border-[#E5E0D8] grid grid-cols-2 @[768px]:grid-cols-4 divide-y @[768px]:divide-y-0 @[768px]:divide-x divide-[#E5E0D8]">
            {[
              { icon: Lock, t: 'ক্যাশ অন ডেলিভারি', s: 'হাতে পেয়ে মূল্য দিন' },
              { icon: Truck, t: 'দ্রুত ডেলিভারি', s: '১–৩ দিনে হোম ডেলিভারি' },
              { icon: RefreshCw, t: 'সহজ রিটার্ন', s: 'সমস্যা থাকলে ফ্রি বদল' },
              { icon: ShieldCheck, t: 'মান যাচাইকৃত', s: 'প্রতিটি অর্ডার চেকড' },
            ].map((c) => (
              <div key={c.t} className="p-3.5 @[640px]:p-4 space-y-1">
                <c.icon className="w-4 h-4 text-[#57534E]" />
                <div className="text-xs font-bold text-[#1C1917]">{c.t}</div>
                <div className="text-[11px] text-[#78716C]">{c.s}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Story Split with Small Orange Square Bullets */}
        <section id="fx-benefits" className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-6 @[640px]:py-10">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-6 items-center">
            <div className="@[900px]:col-span-5">
              <img
                src={gallery[1] || mainPhoto}
                alt={title}
                className="w-full aspect-square object-cover border border-[#E5E0D8] bg-white"
              />
            </div>
            <div className="@[900px]:col-span-7 space-y-3.5">
              <h2 className="font-bn-display text-xl @[640px]:text-3xl font-bold leading-snug">{benefitsHeading}</h2>
              <p className="text-xs @[640px]:text-sm text-[#57534E] leading-relaxed">{benefitsIntro}</p>
              {storySecondParagraph && (
                <p className="text-xs @[640px]:text-sm text-[#57534E] leading-relaxed">{storySecondParagraph}</p>
              )}
              <div className="divide-y divide-[#E5E0D8] border-t border-b border-[#E5E0D8]">
                {structuredBenefits.map((b, idx) => (
                  <div key={idx} className="py-2.5 flex items-start gap-2.5 text-xs @[640px]:text-sm">
                    <span style={{ backgroundColor: primary }} className="w-2 h-2 shrink-0 mt-1.5" />
                    <div>
                      {b.lead && <strong className="font-semibold mr-1">{b.lead}</strong>}
                      <span className="text-[#44403C]">{b.body}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={scrollToCheckout}
                style={{ backgroundColor: primary }}
                className="px-6 py-2.5 text-white text-xs @[640px]:text-sm font-bold rounded-[4px] cursor-pointer tabular-nums"
              >
                অর্ডার করুন | ৳{unitPrice}
              </button>
            </div>
          </div>
        </section>

        {/* 7. 4-Photo Gallery Strip */}
        <section id="fx-gallery" className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-5">
          <h3 className="font-bn-display text-lg @[640px]:text-2xl font-bold mb-1">
            বাস্তব ছবিগুলো কাছ থেকে দেখুন
          </h3>
          <p className="text-xs text-[#78716C] mb-3.5">কোনো কৃত্রিম ফিল্টার ছাড়াই মূল প্রোডাক্টের ছবি</p>
          <div className="grid grid-cols-2 @[640px]:grid-cols-4 gap-2.5 @[640px]:gap-3.5">
            {gallery.map((src, idx) => (
              <div key={idx} className="aspect-square overflow-hidden border border-[#E5E0D8] bg-white">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {renderReviewsSection()}
        {renderFaqSection()}
        {renderCheckoutSection(true)}
        {renderFooterAndFloatingContacts()}
      </div>
    );
  }

  // =========================================================================
  // ENGINE 2: HALO (Matches halo-three-piece.webp 1:1)
  // =========================================================================
  if (engine === 'halo') {
    return (
      <div
        style={{ backgroundColor: pageBg, color: textColor }}
        className="@container min-h-screen w-full overflow-x-hidden antialiased"
      >
        <div
          style={{ backgroundColor: primary }}
          className="text-white text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-medium"
        >
          সারাদেশে ক্যাশ অন ডেলিভারি · ৩ দিনের সহজ এক্সচেঞ্জ
        </div>

        <header className="bg-white border-b border-[#E5E7EB] h-11 @[640px]:h-12 flex items-center justify-center px-4">
          <span className="font-bold text-sm @[640px]:text-base text-[#0F172A] truncate">{brandName}</span>
        </header>

        <section className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-6 @[640px]:py-10">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-6 @[640px]:gap-10 items-center">
            <div className="@[900px]:col-span-6">
              <div className="rounded-[10px] overflow-hidden shadow-xs bg-white border border-[#E5E7EB]">
                <img
                  src={mainPhoto}
                  alt={title}
                  className="w-full h-[260px] @[640px]:h-[430px] object-cover"
                />
              </div>
            </div>

            <div className="@[900px]:col-span-6 space-y-3.5">
              <div className="space-y-1.5">
                <span style={{ color: primary }} className="text-[11px] font-semibold tracking-wider uppercase">
                  {badgeTag}
                </span>
                <h1 className="font-bn-display text-2xl @[640px]:text-[34px] @[900px]:text-[38px] font-bold leading-[1.2] text-[#0F172A]">
                  {heroHeadline}
                </h1>
                <p className="text-xs @[640px]:text-sm text-[#64748B] font-medium">
                  {heroSpecSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-baseline gap-2.5 tabular-nums pt-0.5">
                <span className="text-2xl @[640px]:text-3xl font-bold text-[#0F172A]">৳{unitPrice}</span>
                {regularPrice > unitPrice && (
                  <span className="text-sm @[640px]:text-base line-through text-[#94A3B8]">
                    ৳{regularPrice}
                  </span>
                )}
                {savingsAmount > 0 && (
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    সাশ্রয় ৳{savingsAmount}
                  </span>
                )}
              </div>

              {/* Signature Halo 2-Row Metadata Spec Table */}
              <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0] text-xs">
                {nicheCopy.specRows.map((row) => (
                  <div key={row.label} className="py-2.5 flex items-center gap-4">
                    <span className="w-20 text-[#64748B] font-medium shrink-0">{row.label}</span>
                    <span className="font-semibold text-[#0F172A]">{row.value}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToCheckout}
                style={{ backgroundColor: primary }}
                className="w-full py-3 px-5 rounded-full text-white text-xs @[640px]:text-sm font-bold cursor-pointer shadow-xs"
              >
                {ctaText}
              </button>

              <p className="text-[11px] @[640px]:text-xs text-[#475569] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>ক্যাশ অন ডেলিভারি। পার্সেল হাতে পেয়ে চেক করে পেমেন্ট করুন।</span>
              </p>
            </div>
          </div>

          {/* 4-Photo Gallery Strip right under Hero */}
          <div className="grid grid-cols-4 gap-2.5 @[640px]:gap-4 mt-6">
            {gallery.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActivePhotoIndex(i)}
                className="rounded-[8px] overflow-hidden aspect-square border-2 cursor-pointer"
                style={{ borderColor: activePhotoIndex === i ? primary : '#E2E8F0' }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        {/* Signature Deep-Teal Rounded Split Panel with 2x2 Hairline Feature Grid */}
        <section id="fx-benefits" className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-4">
          <div
            style={{ backgroundColor: primary }}
            className="rounded-[12px] overflow-hidden grid grid-cols-1 @[900px]:grid-cols-12 text-white"
          >
            <div className="@[900px]:col-span-5 h-[220px] @[900px]:h-auto">
              <img src={gallery[1] || mainPhoto} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="@[900px]:col-span-7 p-5 @[640px]:p-8 space-y-4 flex flex-col justify-center">
              <h2 className="font-bn-display text-xl @[640px]:text-2xl font-bold leading-snug">
                {benefitsHeading}
              </h2>
              <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-4">
                {structuredBenefits.slice(0, 4).map((b, idx) => (
                  <div key={idx} className="border-t border-white/25 pt-3 space-y-1">
                    <span className="inline-flex w-5 h-5 rounded-full bg-white/15 items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-200" />
                    </span>
                    {b.lead && <div className="text-xs @[640px]:text-sm font-semibold">{b.lead.replace(/:$/, '')}</div>}
                    <div className="text-xs text-white/85 leading-relaxed">{b.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {renderReviewsSection()}
        {renderFaqSection()}
        {renderCheckoutSection(true)}
        {renderFooterAndFloatingContacts()}
      </div>
    );
  }

  // =========================================================================
  // ENGINE 3: MUSE (Matches muse-saree.webp / muse-skincare.webp 1:1)
  // =========================================================================
  if (engine === 'muse') {
    return (
      <div
        style={{ backgroundColor: pageBg, color: textColor }}
        className="@container min-h-screen w-full overflow-x-hidden antialiased"
      >
        <div
          style={{ backgroundColor: topBarBg }}
          className="text-white text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-medium tabular-nums"
        >
          {title} — মাত্র ৳{unitPrice} {regularPrice > unitPrice ? `(আগে ছিল ৳${regularPrice})` : ''}
        </div>

        <header className="bg-white/95 border-b border-[#E9DDD5] sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 h-12 @[640px]:h-14 flex items-center justify-between gap-3">
            <span className="font-serif font-semibold text-base @[640px]:text-xl truncate">{brandName}</span>
            <nav className="hidden @[768px]:flex items-center gap-6 text-xs font-medium opacity-80">
              <a href="#fx-benefits">বিশেষত্ব</a>
              <a href="#fx-reviews">রিভিউ</a>
              <a href="#fx-faq">FAQ</a>
            </nav>
            <div className="flex items-center gap-3 shrink-0">
              <a href={`tel:${whatsappNumber}`} className="hidden @[640px]:inline-flex items-center gap-1 text-xs font-semibold tabular-nums">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{whatsappNumber}</span>
              </a>
              <button
                type="button"
                onClick={scrollToCheckout}
                className="px-4 py-1.5 rounded-full border border-current text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                অর্ডার করুন
              </button>
            </div>
          </div>
        </header>

        {/* Editorial Hero with Architectural Blush Block + Arched Portrait */}
        <section className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-6 @[640px]:py-12">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-6 @[640px]:gap-10 items-center">
            <div className="@[900px]:col-span-6 order-last @[900px]:order-first space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {discountPercent > 0 && (
                  <span
                    style={{ backgroundColor: '#F2E4DE', color: primary }}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums"
                  >
                    {discountPercent}% ছাড়
                  </span>
                )}
                <span style={{ color: mutedColor }} className="text-[11px] font-medium">
                  {badgeTag}
                </span>
              </div>

              <h1 className="font-serif text-2xl @[640px]:text-[36px] font-semibold leading-[1.24]">
                {heroHeadline}
              </h1>

              <p style={{ color: mutedColor }} className="text-xs font-medium">
                {heroSpecSubtitle}
              </p>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-amber-500 font-bold">★★★★☆</span>
                <span style={{ color: mutedColor }} className="tabular-nums">৪.৮ (১২৫+ রিভিউ)</span>
              </div>

              <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed line-clamp-2">
                {heroHook}
              </p>

              <div className="flex items-baseline gap-2.5 tabular-nums pt-0.5">
                <span style={{ color: primary }} className="text-2xl @[640px]:text-4xl font-serif font-semibold">
                  ৳{unitPrice}
                </span>
                {regularPrice > unitPrice && (
                  <span className="text-sm @[640px]:text-base line-through opacity-50">৳{regularPrice}</span>
                )}
              </div>

              <button
                type="button"
                onClick={scrollToCheckout}
                style={{ backgroundColor: primary }}
                className="w-full @[480px]:w-auto px-8 py-3 rounded-full text-white text-xs @[640px]:text-sm font-semibold cursor-pointer shadow-xs"
              >
                {ctaText}
              </button>

              <div style={{ color: mutedColor }} className="flex flex-wrap gap-4 text-[11px]">
                <span className="inline-flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> ক্যাশ অন ডেলিভারি</span>
                <span className="inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> সারাদেশে হোম ডেলিভারি</span>
              </div>
            </div>

            <div className="@[900px]:col-span-6 order-first @[900px]:order-last relative pt-3 pr-3">
              <div
                style={{ backgroundColor: '#F2E4DE' }}
                className="absolute top-0 right-0 w-4/5 h-4/5 rounded-sm z-0"
              />
              <div className="relative z-10 rounded-t-[160px] @[640px]:rounded-t-full rounded-b-[12px] overflow-hidden shadow-md border border-[#E9DDD5] bg-white">
                <img
                  src={mainPhoto}
                  alt={title}
                  className="w-full h-[260px] @[640px]:h-[430px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Story Split with Second Arched Portrait + 2 Warm Narrative Paragraphs */}
        <section id="fx-benefits" className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-7 @[640px]:py-12">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-8 items-center">
            <div className="@[900px]:col-span-6 space-y-3.5">
              <h2 className="font-serif text-xl @[640px]:text-3xl font-semibold leading-snug">{benefitsHeading}</h2>
              <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed">
                {benefitsIntro}
              </p>
              {storySecondParagraph && (
                <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed">
                  {storySecondParagraph}
                </p>
              )}
              <ul className="space-y-2 text-xs @[640px]:text-sm pt-1">
                {structuredBenefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span style={{ backgroundColor: primary }} className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" />
                    <span>
                      {b.lead && <strong className="font-semibold mr-1">{b.lead}</strong>}
                      {b.body}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={scrollToCheckout}
                className="px-6 py-2 rounded-full border border-current text-xs font-semibold cursor-pointer"
              >
                অর্ডার করুন
              </button>
            </div>
            <div className="@[900px]:col-span-6 relative pb-3 pr-3">
              <div
                style={{ backgroundColor: '#F2E4DE' }}
                className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-sm z-0"
              />
              <div className="relative z-10 rounded-t-[140px] @[640px]:rounded-t-full rounded-b-[12px] overflow-hidden shadow-sm border border-[#E9DDD5] bg-white">
                <img src={gallery[1] || mainPhoto} alt="" className="w-full h-[240px] @[640px]:h-[380px] object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Centered Craftsmanship Showcase flanked by 2 Cards */}
        <section className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-6">
          <div className="text-center max-w-xl mx-auto space-y-1.5 mb-6">
            <h3 className="font-serif text-xl @[640px]:text-3xl font-semibold">বছরের পর বছর ব্যবহারের উপযোগী</h3>
            <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm">
              নিখুঁত কারিগরি ও প্রিমিয়াম উপাদানের সমন্বয়ে তৈরি প্রতিটি পিস।
            </p>
          </div>
          <div className="grid grid-cols-1 @[768px]:grid-cols-12 gap-5 items-center">
            <div
              style={{ backgroundColor: cardBg, borderColor }}
              className="@[768px]:col-span-4 rounded-[10px] border p-4 space-y-1"
            >
              <div className="text-xs font-semibold" style={{ color: primary }}>
                {structuredBenefits[0]?.lead.replace(/:$/, '') || 'নিখুঁত বুনন'}
              </div>
              <p style={{ color: mutedColor }} className="text-xs leading-relaxed">
                {structuredBenefits[0]?.body || heroHook}
              </p>
            </div>
            <div className="@[768px]:col-span-4 flex justify-center">
              <div className="w-48 h-48 @[640px]:w-56 @[640px]:h-56 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img src={gallery[2] || mainPhoto} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div
              style={{ backgroundColor: cardBg, borderColor }}
              className="@[768px]:col-span-4 rounded-[10px] border p-4 space-y-1"
            >
              <div className="text-xs font-semibold" style={{ color: primary }}>
                {structuredBenefits[1]?.lead.replace(/:$/, '') || 'প্রিমিয়াম মান'}
              </div>
              <p style={{ color: mutedColor }} className="text-xs leading-relaxed">
                {structuredBenefits[1]?.body || nicheCopy.specSubline}
              </p>
            </div>
          </div>
        </section>

        {renderReviewsSection()}
        {renderFaqSection()}
        {renderCheckoutSection(true)}
        {renderFooterAndFloatingContacts()}
      </div>
    );
  }

  // =========================================================================
  // ENGINE 4: SWIFT (Matches swift-dates.webp / swift-mango.webp 1:1)
  // =========================================================================
  if (engine === 'swift') {
    return (
      <div
        style={{ backgroundColor: pageBg, color: textColor }}
        className="@container min-h-screen w-full overflow-x-hidden antialiased"
      >
        <div
          style={{ backgroundColor: topBarBg }}
          className="text-white text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-medium tabular-nums"
        >
          {title} — মাত্র ৳{unitPrice} {regularPrice > unitPrice ? `(আগে ছিল ৳${regularPrice})` : ''}
        </div>

        <section className="max-w-5xl mx-auto px-3.5 @[640px]:px-6 py-5 @[640px]:py-10">
          <div className="grid grid-cols-1 @[900px]:grid-cols-12 gap-6 @[640px]:gap-9 items-center">
            <div className="@[900px]:col-span-6 order-last @[900px]:order-first space-y-3">
              <p style={{ color: primary }} className="text-[11px] @[640px]:text-xs font-semibold">
                {badgeTag}
              </p>

              <h1 className="font-bn-display text-2xl @[640px]:text-[34px] @[900px]:text-[38px] font-bold leading-[1.22]">
                {heroHeadline}
              </h1>

              <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm font-medium">
                {heroSpecSubtitle}
              </p>

              <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed line-clamp-2">
                {heroHook}
              </p>

              <div className="flex flex-wrap items-baseline gap-2.5 tabular-nums pt-0.5">
                <span className="text-xs opacity-75">শুরু</span>
                <span className="text-3xl @[640px]:text-4xl font-bold tracking-tight">৳{unitPrice}</span>
                {regularPrice > unitPrice && (
                  <span className="text-sm line-through opacity-50">৳{regularPrice}</span>
                )}
                {savingsAmount > 0 && (
                  <span
                    style={{ backgroundColor: '#F3E7D8', color: '#7C2D12' }}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  >
                    সাশ্রয় ৳{savingsAmount}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={scrollToCheckout}
                style={{ backgroundColor: primary }}
                className="w-full @[480px]:w-56 py-3 px-6 rounded-[6px] text-white text-sm font-bold cursor-pointer shadow-xs"
              >
                {ctaText}
              </button>

              <div className="flex flex-wrap gap-4 text-[11px] opacity-80 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> ক্যাশ অন ডেলিভারি
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> সারাদেশে হোম ডেলিভারি
                </span>
              </div>
            </div>

            {/* Right Image Switcher with Badges + 3 Square Thumbnails */}
            <div className="@[900px]:col-span-6 order-first @[900px]:order-last space-y-2.5">
              <div className="relative rounded-[12px] overflow-hidden bg-white shadow-xs border border-[#E5DDD5]">
                <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-[4px] bg-white/95 text-[#1C1917] text-[10px] font-semibold shadow-2xs">
                  নতুন ব্যাচ
                </span>
                <span className="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-[4px] bg-black/70 text-white text-[10px] font-medium">
                  {categoryName}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((i) => (i + 1) % gallery.length)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/95 text-[#1C1917] shadow-md flex items-center justify-center cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <img
                  src={mainPhoto}
                  alt={title}
                  className="w-full aspect-[4/3] @[640px]:aspect-square object-cover"
                />
              </div>

              <div className="flex items-center gap-2">
                {gallery.slice(0, 3).map((g, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    style={{ borderColor: activePhotoIndex === idx ? primary : '#E5DDD5' }}
                    className="w-14 h-14 @[640px]:w-16 @[640px]:h-16 rounded-[8px] overflow-hidden border-2 cursor-pointer"
                  >
                    <img src={g} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <hr className="my-7 @[640px]:my-9 border-[#E5DDD5]" />

          {/* 2x2 Clean Typographic Feature Grid */}
          <div id="fx-benefits" className="space-y-4">
            <h2 className="font-bn-display text-lg @[640px]:text-2xl font-bold">
              {benefitsHeading}
            </h2>
            <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-x-8 gap-y-4">
              {structuredBenefits.slice(0, 4).map((b, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span
                    style={{ backgroundColor: primary }}
                    className="w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <div className="text-xs @[640px]:text-sm leading-relaxed">
                    {b.lead && <strong className="font-semibold mr-1">{b.lead}</strong>}
                    <span style={{ color: mutedColor }}>{b.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warm Beige Countdown Bar with Colon-Separated White Cards */}
          <div className="mt-7 bg-[#F3ECE2] rounded-[10px] px-4 py-3.5 @[640px]:px-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs @[640px]:text-sm font-bold">
              আজকের স্পেশাল অফার শেষ হচ্ছে
            </div>
            <div className="flex items-center gap-1.5 tabular-nums">
              {[
                { val: String(countdown.hours).padStart(2, '0'), lbl: 'Hours' },
                { val: String(countdown.minutes).padStart(2, '0'), lbl: 'Minutes' },
                { val: String(countdown.seconds).padStart(2, '0'), lbl: 'Seconds' },
              ].map((t, idx) => (
                <React.Fragment key={t.lbl}>
                  <div className="bg-white rounded-[6px] px-2.5 py-1.5 text-center shadow-2xs min-w-[48px]">
                    <div className="text-sm @[640px]:text-base font-bold leading-none">{t.val}</div>
                    <div className="text-[8px] text-[#78716C] mt-0.5">{t.lbl}</div>
                  </div>
                  {idx < 2 && <span className="font-bold text-sm opacity-60">:</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Value Deals Section (Separated above #F4EEE6 Checkout Wrapper!) */}
        {data?.sections?.showCheckout !== false && (
          <section className="max-w-[600px] mx-auto px-3.5 @[640px]:px-6 pt-2 pb-8 space-y-4">
            <div className="text-center space-y-1">
              <h2 className="font-bn-display text-lg @[640px]:text-2xl font-bold">
                ভ্যালু ডিল ও প্যাকেজ
              </h2>
              <p style={{ color: mutedColor }} className="text-xs">
                পছন্দের প্যাক বেছে নিলে নিচের মোট দাম আপনা-আপনি আপডেট হবে
              </p>
            </div>
            {renderValueDealCards()}
          </section>
        )}

        {renderCheckoutSection(true, false)}
        {renderReviewsSection()}
        {renderFaqSection()}
        {renderFooterAndFloatingContacts()}
      </div>
    );
  }

  // =========================================================================
  // STOREFRONT THEMES (11 Distinct FrameX Storefront Engines)
  // =========================================================================
  const catalogCopy = nicheCopy.catalogItems || [];
  const showcaseCatalog = [
    {
      name: catalogCopy[0]?.name || `${title} (${packages[0].label})`,
      price: packages[0].price,
      old: packages[0].oldPrice,
      img: gallery[0],
      tag: catalogCopy[0]?.tag || 'BEST SELLER',
      idx: 0,
    },
    {
      name: catalogCopy[1]?.name || `${title} (${packages[1].label})`,
      price: packages[1].price,
      old: packages[1].oldPrice,
      img: gallery[1] || gallery[0],
      tag: catalogCopy[1]?.tag || 'POPULAR',
      idx: 1,
    },
    {
      name: catalogCopy[2]?.name || `${title} (${packages[2].label})`,
      price: packages[2].price,
      old: packages[2].oldPrice,
      img: gallery[2] || gallery[0],
      tag: catalogCopy[2]?.tag || (discountPercent > 0 ? `-${discountPercent}%` : 'SAVE'),
      idx: 2,
    },
    {
      name: catalogCopy[3]?.name || `${brandName} কম্বো সেট`,
      price: packages[1].price,
      old: packages[1].oldPrice,
      img: gallery[3] || gallery[0],
      tag: catalogCopy[3]?.tag || 'NEW IN',
      idx: 1,
    },
  ];

  const isBasicDark = engine === 'basic-dark';
  const isGrace = engine === 'grace';
  const isAurora = engine === 'aurora';
  const isBasic = engine === 'basic';
  const isBliss = engine === 'bliss';
  const isClassicStore = engine === 'classic-store';
  const isEmber = engine === 'ember';
  const isHarvest = engine === 'harvest';
  const isHaven = engine === 'haven';
  const isHorizon = engine === 'horizon';
  const isLily = engine === 'lily';
  const isNova = engine === 'nova';

  const catItems = nicheCopy.categories.map((catLabel, i) => ({
    label: catLabel,
    img: gallery[i % gallery.length],
  }));

  return (
    <div
      style={{ backgroundColor: pageBg, color: textColor }}
      className="@container min-h-screen w-full overflow-x-hidden antialiased"
    >
      {/* Top Announcement Bar */}
      <div
        style={{
          backgroundColor: isNova ? '#FFFFFF' : topBarBg,
          color: isBasicDark ? '#0F0F10' : isNova ? '#1E40AF' : '#FFFFFF',
        }}
        className={`text-center py-1.5 px-3 text-[11px] @[640px]:text-xs font-bold ${
          isNova ? 'border-b border-[#E2E8F0]' : ''
        }`}
      >
        {isBliss && (
          <span className="inline-block bg-[#2563EB] text-white text-[9px] px-1.5 py-0.5 rounded mr-2">
            DEAL
          </span>
        )}
        <span>ফ্রি ডেলিভারি ৳২,০০০+ অর্ডারে · সারাদেশে ক্যাশ অন ডেলিভারি</span>
      </div>

      {/* Theme-Accurate Navbar */}
      {isNova ? (
        <div className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 pt-3">
          <header className="bg-white border border-[#E2E8F0] rounded-full px-4 h-12 @[640px]:h-14 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-[6px] bg-[#1D4ED8] text-white font-bold text-xs flex items-center justify-center">
                {brandName.slice(0, 1)}
              </span>
              <span className="font-bold text-sm @[640px]:text-base text-[#0F172A] truncate">
                {brandName}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden @[640px]:inline-flex w-8 h-8 rounded-full bg-[#F1F5F9] items-center justify-center">
                <Search className="w-3.5 h-3.5 text-[#475569]" />
              </span>
              <span className="hidden @[640px]:inline-flex w-8 h-8 rounded-full bg-[#F1F5F9] items-center justify-center">
                <Heart className="w-3.5 h-3.5 text-[#475569]" />
              </span>
              <button
                type="button"
                onClick={scrollToCheckout}
                className="px-4 py-1.5 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer tabular-nums"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>অর্ডার (৳{unitPrice})</span>
              </button>
            </div>
          </header>
        </div>
      ) : (
        <header
          style={{
            backgroundColor: isDark ? '#0F0F10' : isHorizon ? '#1F1B18' : '#FFFFFF',
            borderColor: isDark ? '#27272A' : '#E5E7EB',
            color: isDark || isHorizon ? '#FFFFFF' : '#111827',
          }}
          className="border-b sticky top-0 z-30"
        >
          <div className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 h-12 @[640px]:h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Menu className="w-4 h-4 shrink-0 opacity-75 @[768px]:hidden" />
              {!isBasic && !isEmber && !isLily && (
                <span
                  style={{ color: isBasicDark ? primary : isAurora || isClassicStore ? primary : 'inherit' }}
                  className={`${headingFont} text-base @[640px]:text-xl ${headingWeight} truncate`}
                >
                  {brandName}
                </span>
              )}
              {(isBasic || isEmber || isLily) && (
                <span className="hidden @[768px]:inline-flex items-center gap-1.5 text-xs opacity-75">
                  <Search className="w-3.5 h-3.5" />
                  <span>খুঁজুন...</span>
                </span>
              )}
            </div>

            {(isBasic || isEmber || isLily) ? (
              <span
                style={{ color: isBasic ? primary : 'inherit' }}
                className={`${headingFont} text-base @[640px]:text-xl ${headingWeight} tracking-wide truncate`}
              >
                {brandName}
              </span>
            ) : (isGrace || isHaven) ? (
              <nav className="hidden @[768px]:flex items-center gap-6 text-xs font-medium opacity-80">
                <a href="#fx-catalog">ক্যাটাগরি</a>
                <a href="#fx-catalog">বেস্টসেলার</a>
                <a href="#fx-benefits">গুণমান</a>
                <a href="#fx-checkout">অর্ডার</a>
              </nav>
            ) : !isHorizon && (
              <div className="hidden @[768px]:flex items-center flex-1 max-w-md mx-4">
                <div
                  style={{ borderColor: isDark ? '#3F3F46' : '#E2E8F0', backgroundColor: isDark ? '#18181B' : '#F8FAFC' }}
                  className={`w-full flex items-center border overflow-hidden h-9 ${
                    isBasicDark ? 'rounded-[3px]' : 'rounded-full'
                  }`}
                >
                  <input
                    type="text"
                    readOnly
                    value={`কী খুঁজছেন? ${title}`}
                    className="bg-transparent text-xs w-full px-3 focus:outline-none opacity-75"
                  />
                  {isClassicStore || isBasicDark ? (
                    <span
                      style={{ backgroundColor: primary, color: isBasicDark ? '#0F0F10' : '#FFFFFF' }}
                      className="h-full px-3.5 flex items-center text-xs font-semibold shrink-0"
                    >
                      Search
                    </span>
                  ) : (
                    <Search className="w-3.5 h-3.5 mr-3 opacity-60 shrink-0" />
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden @[640px]:inline-flex p-1.5 opacity-75"><Heart className="w-4 h-4" /></span>
              <span className="hidden @[640px]:inline-flex p-1.5 opacity-75"><User className="w-4 h-4" /></span>
              <button
                type="button"
                onClick={scrollToCheckout}
                style={{
                  backgroundColor: isBasicDark || isAurora || isBasic || isHarvest || isClassicStore ? primary : isHorizon ? '#FFFFFF' : '#111827',
                  color: isBasicDark || isHorizon ? '#0F0F10' : '#FFFFFF',
                }}
                className={`px-3 py-1.5 text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap ${
                  isAurora || isBasic || isHarvest ? 'rounded-full' : 'rounded-[4px]'
                }`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>অর্ডার (৳{unitPrice})</span>
              </button>
            </div>
          </div>

          {/* Sub-navigation bar for Classic Store, Harvest, and Aurora */}
          {(isClassicStore || isHarvest) && (
            <div style={{ backgroundColor: primary }} className="text-white px-4 py-1.5">
              <div className="max-w-6xl mx-auto flex items-center gap-5 overflow-x-auto text-[11px] @[640px]:text-xs font-semibold whitespace-nowrap">
                <span className="bg-white text-[#111827] px-2.5 py-0.5 rounded-full">সব ক্যাটাগরি</span>
                {nicheCopy.categories.map((c) => (
                  <a key={c} href="#fx-catalog" className="opacity-95 hover:opacity-100">{c}</a>
                ))}
              </div>
            </div>
          )}

          {isAurora && (
            <div className="bg-white border-t border-[#F1F5F9] px-3.5 py-2">
              <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto whitespace-nowrap">
                {catItems.map((ci, idx) => (
                  <a
                    key={ci.label}
                    href="#fx-catalog"
                    style={idx === 0 ? { backgroundColor: primary, color: '#FFFFFF' } : {}}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                      idx === 0 ? 'border-transparent' : 'border-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    <img src={ci.img} alt="" className="w-4 h-4 rounded-full object-cover" />
                    <span>{ci.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </header>
      )}

      {/* THEME-SPECIFIC HERO */}
      {isGrace ? (
        /* Grace 3-Panel Hero (Matches grace-default.webp 1:1) */
        <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-5 @[640px]:py-8">
          <div
            style={{ borderColor }}
            className="grid grid-cols-1 @[768px]:grid-cols-3 rounded-[10px] overflow-hidden border"
          >
            <div className="h-52 @[768px]:h-[400px]">
              <img src={gallery[0]} alt={title} className="w-full h-full object-cover" />
            </div>
            <div className="bg-[#F4F4F5] text-[#0F172A] p-6 @[640px]:p-8 flex flex-col items-center justify-center text-center space-y-3">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                {badgeTag}
              </span>
              <h1 className="font-bn-display text-2xl @[640px]:text-3xl font-bold leading-snug">
                {heroHeadline}
              </h1>
              <p className="text-xs text-[#64748B]">{heroSpecSubtitle}</p>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-2xl font-bold" style={{ color: primary }}>৳{unitPrice}</span>
                {regularPrice > unitPrice && (
                  <span className="text-sm line-through text-[#94A3B8]">৳{regularPrice}</span>
                )}
              </div>
              <button
                type="button"
                onClick={scrollToCheckout}
                style={{ backgroundColor: primary }}
                className="px-6 py-2.5 text-white text-xs font-semibold rounded-[3px] cursor-pointer"
              >
                {nicheCopy.storeHeroCta}
              </button>
            </div>
            <div className="hidden @[768px]:block h-[400px]">
              <img src={gallery[1] || gallery[0]} alt={title} className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      ) : (
        <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-4 @[640px]:py-6">
          <div
            style={{ borderColor }}
            className={`relative overflow-hidden min-h-[290px] @[640px]:min-h-[420px] flex border ${
              isHaven || isBliss ? 'items-center justify-center text-center' : 'items-end'
            } ${isBasicDark || isEmber || isLily || isHorizon ? 'rounded-none' : 'rounded-[12px]'}`}
          >
            <img src={mainPhoto} alt={title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div
              className={`relative z-10 p-5 @[640px]:p-10 text-white max-w-2xl space-y-2.5 @[640px]:space-y-3.5 ${
                isHaven || isBliss ? 'mx-auto' : ''
              }`}
            >
              <span className="inline-block text-[10px] @[640px]:text-xs font-semibold tracking-widest uppercase text-white/90">
                {badgeTag}
              </span>
              <h1 className={`${headingFont} text-2xl @[640px]:text-4xl @[1024px]:text-[44px] ${headingWeight} leading-[1.18]`}>
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-sm text-white/90 line-clamp-2">{heroHook}</p>
              <div
                className={`flex flex-wrap items-center gap-2.5 pt-1 ${
                  isHaven || isBliss ? 'justify-center' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={scrollToCheckout}
                  style={{
                    backgroundColor: isAurora || isBliss || isEmber || isHorizon || isLily
                      ? '#FFFFFF'
                      : primary,
                    color: isAurora
                      ? primary
                      : isBasicDark
                        ? '#0F0F10'
                        : isBliss || isEmber || isHorizon || isLily
                          ? '#111827'
                          : '#FFFFFF',
                  }}
                  className={`px-6 py-2.5 text-xs @[640px]:text-sm font-bold cursor-pointer tabular-nums ${
                    isAurora || isBasic || isClassicStore || isNova || isHaven || isHarvest || isBliss
                      ? 'rounded-full'
                      : 'rounded-[3px]'
                  }`}
                >
                  {nicheCopy.storeHeroCta} · ৳{unitPrice}
                </button>
                {(isBasicDark || isEmber || isHorizon || isLily) && (
                  <a
                    href={`tel:${whatsappNumber}`}
                    className="px-5 py-2.5 text-xs @[640px]:text-sm font-semibold border border-white/75 text-white hover:bg-white/15 rounded-[3px]"
                  >
                    কল করুন
                  </a>
                )}
              </div>
            </div>

            {/* Minimal slider dots on Aurora / Classic / Haven */}
            {(isAurora || isClassicStore || isHaven || isNova) && (
              <div className="absolute bottom-3 right-4 z-10 flex items-center gap-1.5">
                <span className="w-5 h-1 rounded-full bg-white" />
                <span className="w-2.5 h-1 rounded-full bg-white/50" />
                <span className="w-2.5 h-1 rounded-full bg-white/50" />
                <span className="w-6 h-6 rounded-full bg-black/35 text-white flex items-center justify-center ml-1">
                  <Pause className="w-3 h-3" />
                </span>
              </div>
            )}
          </div>

          {(isEmber || isHorizon) && (
            <div className="bg-[#111827] text-white text-[10px] @[640px]:text-xs font-medium py-2 px-3 text-center tracking-wider">
              ক্যাশ অন ডেলিভারি · ৩ দিনে ফ্রি সাইজ এক্সচেঞ্জ · বিকাশ ও নগদ পেমেন্ট
            </div>
          )}
        </section>
      )}

      {/* Trust Features List */}
      <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 pb-6">
        <div
          style={{ backgroundColor: cardBg, borderColor }}
          className="grid grid-cols-1 @[640px]:grid-cols-3 border rounded-[10px] divide-y @[640px]:divide-y-0 @[640px]:divide-x overflow-hidden"
        >
          {nicheCopy.storeTrustItems.map((it, idx) => {
            const Icon = idx === 0 ? Truck : idx === 1 ? ShieldCheck : Lock;
            return (
              <div key={it.title} className="p-3.5 @[640px]:p-4 flex items-start gap-3">
                <span
                  style={{ backgroundColor: isDark ? '#27272A' : '#F1F5F9', color: primary }}
                  className="w-8 h-8 rounded-[6px] flex items-center justify-center shrink-0"
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs @[640px]:text-sm font-bold">{it.title}</div>
                  <div style={{ color: mutedColor }} className="text-[11px] mt-0.5">{it.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shop By Category Row */}
      <section className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className={`${headingFont} text-lg @[640px]:text-2xl ${headingWeight}`}>
            ক্যাটাগরি অনুযায়ী দেখুন
          </h2>
          <a href="#fx-catalog" className="text-xs font-semibold underline">সব দেখুন →</a>
        </div>

        <div className="grid grid-cols-2 @[768px]:grid-cols-4 gap-3 @[640px]:gap-4">
          {catItems.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={scrollToCheckout}
              style={{ backgroundColor: cardBg, borderColor }}
              className={`group text-left overflow-hidden border cursor-pointer ${
                isEmber || isHorizon || isBasicDark ? 'rounded-[4px]' : 'rounded-[10px]'
              }`}
            >
              <div className={`relative overflow-hidden ${isEmber || isHaven ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                {(isEmber || isGrace || isHaven) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-3">
                    <span className="text-white text-xs @[640px]:text-sm font-semibold">{cat.label} →</span>
                  </div>
                )}
              </div>
              {!(isEmber || isGrace || isHaven) && (
                <div className="p-2.5 text-xs @[640px]:text-sm font-semibold flex items-center justify-between">
                  <span className="truncate">{cat.label}</span>
                  <span>→</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Harvest Bento Promo Strip */}
        {isHarvest && (
          <div className="grid grid-cols-1 @[768px]:grid-cols-12 gap-3.5 pt-2">
            <div className="@[768px]:col-span-7 bg-[#EBF5EE] rounded-[12px] overflow-hidden grid grid-cols-2 items-center">
              <div className="p-4 @[640px]:p-6 space-y-2.5">
                <h3 className="text-base @[640px]:text-xl font-bold text-[#14532D]">{title}</h3>
                <p className="text-xs text-[#3F624D] line-clamp-2">{heroHook}</p>
                <button
                  type="button"
                  onClick={scrollToCheckout}
                  style={{ backgroundColor: primary }}
                  className="px-4 py-1.5 rounded-full text-white text-xs font-semibold cursor-pointer"
                >
                  এখনই কিনুন →
                </button>
              </div>
              <img src={gallery[0]} alt="" className="w-full h-full min-h-[160px] object-cover" />
            </div>
            <div className="@[768px]:col-span-5 grid grid-rows-2 gap-3.5">
              <div className="bg-[#FDF0ED] rounded-[12px] overflow-hidden grid grid-cols-2 items-center">
                <div className="p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#111827]">{packages[1].label}</div>
                  <div className="text-xs font-semibold text-[#DC2626]">৳{packages[1].price}</div>
                </div>
                <img src={gallery[1] || gallery[0]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="bg-[#EDF5F1] rounded-[12px] overflow-hidden grid grid-cols-2 items-center">
                <div className="p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#111827]">{packages[2].label}</div>
                  <div className="text-xs font-semibold text-[#15803D]">৳{packages[2].price}</div>
                </div>
                <img src={gallery[2] || gallery[0]} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Catalog Grid Matching Theme Card Patterns */}
      <section id="fx-catalog" className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span style={{ color: primary }} className="text-[11px] font-semibold tracking-wide uppercase">
              প্যাকেজ ও অফার
            </span>
            <h2 className={`${headingFont} text-xl @[640px]:text-2xl ${headingWeight}`}>
              বেস্টসেলার ও কম্বো কালেকশন
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold border-b" style={{ borderColor }}>
            {[
              { id: 'best' as const, label: 'জনপ্রিয়' },
              { id: 'new' as const, label: 'নতুন' },
              { id: 'sale' as const, label: 'ডিসকাউন্ট' },
            ].map((tb) => (
              <button
                key={tb.id}
                type="button"
                onClick={() => setActiveStoreTab(tb.id)}
                style={{
                  borderColor: activeStoreTab === tb.id ? primary : 'transparent',
                  color: activeStoreTab === tb.id ? primary : mutedColor,
                }}
                className="pb-2 border-b-2 cursor-pointer"
              >
                {tb.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 @[768px]:grid-cols-4 gap-3 @[640px]:gap-4">
          {showcaseCatalog.map((card, i) => (
            <div
              key={i}
              style={{ backgroundColor: cardBg, borderColor }}
              className={`border overflow-hidden flex flex-col justify-between ${
                isBasicDark ? 'rounded-none' : 'rounded-[10px]'
              }`}
            >
              <div>
                {isBasicDark && (
                  <div className="px-2.5 pt-2 pb-1 text-[10px] font-condensed font-bold tracking-widest uppercase" style={{ color: primary }}>
                    {card.tag}
                  </div>
                )}
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  {!isBasicDark && (
                    <span
                      style={{
                        backgroundColor: isAurora ? '#0D7A5F' : '#DC2626',
                        color: '#FFFFFF',
                      }}
                      className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-bold rounded-[3px]"
                    >
                      {card.tag}
                    </span>
                  )}
                  {isHorizon && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackIdx(card.idx);
                        scrollToCheckout();
                      }}
                      className="absolute top-2 right-2 z-10 w-7 h-7 bg-white text-[#111827] font-bold text-sm flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      +
                    </button>
                  )}
                  <img src={card.img} alt={card.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-2.5 @[640px]:p-3 space-y-1">
                  <div className="text-xs @[640px]:text-sm font-semibold line-clamp-2">{card.name}</div>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span style={{ color: isDark ? primary : '#111827' }} className="text-sm font-bold">
                      ৳{card.price}
                    </span>
                    {card.old > card.price && (
                      <span className="text-[11px] line-through opacity-50">৳{card.old}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-2.5 @[640px]:p-3 pt-0 space-y-1.5">
                {isBasic ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackIdx(card.idx);
                        scrollToCheckout();
                      }}
                      style={{ borderColor: primary, color: primary }}
                      className="w-full py-1.5 text-[11px] font-semibold rounded-full border cursor-pointer"
                    >
                      প্যাক সিলেক্ট করুন
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackIdx(card.idx);
                        scrollToCheckout();
                      }}
                      style={{ backgroundColor: primary }}
                      className="w-full py-1.5 text-[11px] font-semibold text-white rounded-full cursor-pointer"
                    >
                      এখনই কিনুন
                    </button>
                  </>
                ) : isNova ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackIdx(card.idx);
                        scrollToCheckout();
                      }}
                      className="flex-1 py-2 text-xs font-semibold rounded-full bg-[#DBEAFE] text-[#1D4ED8] cursor-pointer"
                    >
                      অর্ডার করুন
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackIdx(card.idx);
                        scrollToCheckout();
                      }}
                      className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackIdx(card.idx);
                      scrollToCheckout();
                    }}
                    style={{
                      backgroundColor: isBasicDark || isClassicStore || isAurora ? primary : '#111827',
                      color: isBasicDark ? '#0F0F10' : '#FFFFFF',
                    }}
                    className={`w-full py-2 text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5 ${
                      isClassicStore || isAurora ? 'rounded-full' : 'rounded-[3px]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>অর্ডার করুন</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Split */}
      <section id="fx-benefits" className="max-w-6xl mx-auto px-3.5 @[640px]:px-6 py-5">
        <div
          style={{ backgroundColor: cardBg, borderColor }}
          className="rounded-[12px] border p-4 @[640px]:p-8 grid grid-cols-1 @[900px]:grid-cols-12 gap-5 items-center"
        >
          <div className="@[900px]:col-span-5">
            <img
              src={gallery[1] || mainPhoto}
              alt={title}
              className="w-full aspect-video @[900px]:aspect-square object-cover rounded-[8px]"
            />
          </div>
          <div className="@[900px]:col-span-7 space-y-3">
            <h2 className={`${headingFont} text-lg @[640px]:text-2xl ${headingWeight}`}>{benefitsHeading}</h2>
            <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed">{benefitsIntro}</p>
            {storySecondParagraph && (
              <p style={{ color: mutedColor }} className="text-xs @[640px]:text-sm leading-relaxed">{storySecondParagraph}</p>
            )}
            <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-2.5 pt-1">
              {structuredBenefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2 text-xs @[640px]:text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: primary }} />
                  <span>
                    {b.lead && <strong className="font-semibold mr-1">{b.lead}</strong>}
                    {b.body}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {renderReviewsSection()}
      {renderFaqSection()}
      {renderCheckoutSection(false)}
      {renderFooterAndFloatingContacts()}
    </div>
  );
};
