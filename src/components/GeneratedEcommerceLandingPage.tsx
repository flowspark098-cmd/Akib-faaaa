import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingCart,
  Lock,
  Check,
  ChevronDown,
  CheckCheck,
  ArrowRightCircle,
  PhoneCall,
  AlertCircle,
  MessageCircle,
  Play,
  Sparkles,
  PackageCheck,
  X,
} from 'lucide-react';
import { LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import { getNicheCopyPack } from '../data/nicheCopyPacks';
import { FramexLandingTemplates } from './FramexLandingTemplates';
import fallbackImg1 from '../assets/images/organic_honey_jar_1795856278769.jpg';
import fallbackImg2 from '../assets/images/product_watch_1792204562245.jpg';

export type LandingThemeStyle =
  | 'auto'
  | 'espresso-gold'
  | 'royal-burgundy'
  | 'tech-navy'
  | 'organic-green'
  | 'terracotta-craft';

export interface LandingPageSections {
  showReviews?: boolean;
  showPackages?: boolean;
  showCheckout?: boolean;
}

export interface LandingPageData {
  templateId?: LandingTemplateId;
  productTitle: string;
  productCategory?: string;
  brandName?: string;
  heroBadgeTag?: string;
  themeStyle?: LandingThemeStyle;
  unitLabel?: string;
  regularPrice: number;
  offerPrice: number;
  applyOffer?: boolean;
  packageSummaryText?: string;
  ctaButtonText?: string;
  benefitsHeading?: string;
  benefitsIntroText?: string;
  keyBenefits?: string;
  whyChooseHeading?: string;
  whyChoosePoints?: string;
  checkoutHeading?: string;
  insideDhakaCharge?: number;
  outsideDhakaCharge?: number;
  countdownDays?: number;
  countdownHours?: number;
  whatsappNumber?: string;
  paymentMethods?: {
    bkash: boolean;
    nagad: boolean;
    cod: boolean;
  };
  sections?: LandingPageSections;
  productImages: string[];
  customSlug?: string;
}

export interface SavedLandingPageRecord {
  id: string;
  savedAt: string;
  data: LandingPageData;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryArea: 'inside' | 'outside';
  packageTitle: string;
  packagePrice: number;
  quantity: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  courierTrackingId?: string;
  notes?: string;
}

interface GeneratedEcommerceLandingPageProps {
  data?: LandingPageData;
  onBackToEditor?: () => void;
  onOpenAdminPanel?: () => void;
  onPlaceOrder?: (order: OrderRecord) => void;
  isMobilePreview?: boolean;
}

interface ReviewItem {
  name: string;
  city: string;
  quote: string;
  tag: string;
}

const ClassicGeneratedEcommerceLandingPage: React.FC<GeneratedEcommerceLandingPageProps> = ({
  data,
  onPlaceOrder,
}) => {
  const templateId: LandingTemplateId = data?.templateId || 'emerald-split';
  const checkoutRef = useRef<HTMLElement>(null);
  const hotlineRef = useRef<HTMLElement>(null);

  const showReviews = data?.sections?.showReviews ?? false;
  const showPackages = data?.sections?.showPackages ?? false;
  const showCheckout = data?.sections?.showCheckout ?? true;

  const [quantity, setQuantity] = useState(1);
  const [deliveryArea, setDeliveryArea] = useState<'inside' | 'outside'>('inside');
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>(() => {
    const pm = data?.paymentMethods;
    if (!pm || pm.cod) return 'cod';
    if (pm.bkash) return 'bkash';
    return 'nagad';
  });
  const [formError, setFormError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [activeReviewModal, setActiveReviewModal] = useState<ReviewItem | null>(null);

  const [countdown, setCountdown] = useState({
    days: data?.countdownDays ?? 0,
    hours: data?.countdownHours ?? 11,
    minutes: 57,
    seconds: 52,
  });

  useEffect(() => {
    setCountdown((prev) => ({
      ...prev,
      days: data?.countdownDays ?? 0,
      hours: data?.countdownHours ?? 11,
    }));
  }, [data?.countdownDays, data?.countdownHours]);

  useEffect(() => {
    const pm = data?.paymentMethods;
    if (pm) {
      if (pm.cod) setPaymentMethod('cod');
      else if (pm.bkash) setPaymentMethod('bkash');
      else if (pm.nagad) setPaymentMethod('nagad');
    }
  }, [data?.paymentMethods]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { days: prev.days, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return {
          days: data?.countdownDays ?? 0,
          hours: data?.countdownHours ?? 11,
          minutes: 57,
          seconds: 52,
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [data?.countdownDays, data?.countdownHours]);

  const templateMeta = getTemplateMeta(templateId);
  const nicheCopy = getNicheCopyPack(templateMeta.nicheKey);

  const userProvidedTitle = (data?.productTitle || '').trim();
  const isGenericPlaceholderTitle =
    !userProvidedTitle ||
    userProvidedTitle === 'আপনার পণ্য' ||
    userProvidedTitle === 'আপনার প্রিমিয়াম পণ্য';

  const productTitle = !isGenericPlaceholderTitle
    ? userProvidedTitle
    : templateMeta.defaultSample?.productTitle || 'প্রিমিয়াম অর্গানিক প্রোডাক্ট';
  const heroHeadline = !isGenericPlaceholderTitle
    ? userProvidedTitle
    : nicheCopy.heroHeadline || productTitle;
  const heroSpecSubtitle = !isGenericPlaceholderTitle
    ? nicheCopy.specSubline
    : `${productTitle} · ${nicheCopy.specSubline}`;
  const brandName = (data?.brandName || '').trim() || templateMeta.defaultSample?.brandName || 'TRUSTED BD STORE';
  const heroBadgeTag = (data?.heroBadgeTag || '').trim() || data?.productCategory || nicheCopy.heroKicker;
  const unitLabel = (data?.unitLabel || '').trim() || templateMeta.defaultSample?.unitLabel || 'পিস';

  const applyOffer = data?.applyOffer !== false;
  const regularPrice = data?.regularPrice || 1200;
  const unitPrice = applyOffer ? data?.offerPrice || 900 : regularPrice;
  const discountPercent =
    applyOffer && regularPrice > unitPrice
      ? Math.round(((regularPrice - unitPrice) / regularPrice) * 100)
      : 0;
  const insideCharge = data?.insideDhakaCharge ?? 60;
  const outsideCharge = data?.outsideDhakaCharge ?? 120;
  const deliveryFee = deliveryArea === 'inside' ? insideCharge : outsideCharge;

  const subtotal = unitPrice * quantity;
  const total = subtotal + deliveryFee;

  const packageSummaryText =
    (data?.packageSummaryText || '').trim() || `১ ${unitLabel} ${productTitle} — মাত্র ৳${unitPrice} টাকা`;
  const ctaButtonText = (data?.ctaButtonText || '').trim() || 'অর্ডার করতে ক্লিক করুন';
  const benefitsHeading =
    (data?.benefitsHeading || '').trim() ||
    nicheCopy.storyTitle ||
    nicheCopy.benefitsHeading;
  const benefitsIntroText =
    (data?.benefitsIntroText || '').trim() || nicheCopy.benefitsIntro;
  const heroHookText = (() => {
    const rawIntro = (data?.benefitsIntroText || '').trim();
    if (!rawIntro) return nicheCopy.heroHook;
    const cleaned = rawIntro.replace(/\s+/g, ' ').trim();
    const firstSentence = (cleaned.match(/^[^।.!?]+[।.!?]?/)?.[0] || cleaned).trim();
    if (firstSentence.length <= 105) return firstSentence;
    const clipped = firstSentence.slice(0, 102);
    const lastSpace = clipped.lastIndexOf(' ');
    return `${(lastSpace > 45 ? clipped.slice(0, lastSpace) : clipped).trim()}...`;
  })();
  const whyChooseHeading = (data?.whyChooseHeading || '').trim() || 'আমাদের কাছ থেকে কেন কিনবেন?';
  const checkoutHeading =
    (data?.checkoutHeading || '').trim() || 'নিচের ফর্মে অর্ডার কনফার্ম করুন';
  const whatsappNumber = (data?.whatsappNumber || '').trim() || '01869721691';
  const cleanWaDigits = whatsappNumber.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanWaDigits.startsWith('0') ? `88${cleanWaDigits}` : cleanWaDigits}`;

  const enabledPayments = data?.paymentMethods || { bkash: true, nagad: true, cod: true };

  const parsedBenefits = (data?.keyBenefits || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const benefitsList =
    parsedBenefits.length > 0
      ? parsedBenefits
      : nicheCopy.benefits.map((b) => `${b.title} ${b.desc}`);

  const parsedWhyChoose = (data?.whyChoosePoints || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const whyChooseList =
    parsedWhyChoose.length > 0
      ? parsedWhyChoose
      : nicheCopy.storeTrustItems.map((it) => `${it.title} — ${it.desc}`);

  const normalizeImg = (raw: string): string => {
    if (raw === '/src/assets/images/organic_honey_jar_1795856278769.jpg') return fallbackImg1;
    if (raw === '/src/assets/images/product_watch_1792204562245.jpg') return fallbackImg2;
    return raw;
  };

  const rawImages = (data?.productImages || []).filter(Boolean).map(normalizeImg);
  const galleryImages =
    rawImages.length >= 2
      ? rawImages
      : rawImages.length === 1
      ? [rawImages[0], rawImages[0]]
      : [fallbackImg1, fallbackImg2];

  const displayImage = galleryImages[activeGalleryIdx] || galleryImages[0];
  const displayImage2 = galleryImages[1] || galleryImages[0];

  const customerReviews: ReviewItem[] = [
    {
      name: 'মাহমুদুল হাসান',
      city: 'ঢাকা',
      tag: 'ভেরিফায়েড ক্রেতা',
      quote: `${productTitle} ব্যবহার করে সত্যিই দারুণ অভিজ্ঞতা পেয়েছি। প্যাকেজিং বেশ প্রিমিয়াম ছিল এবং ঠিক সময়ে হাতে পেয়েছি।`,
    },
    {
      name: 'নুসরাত জাহান',
      city: 'চট্টগ্রাম',
      tag: 'ক্যাশ অন ডেলিভারি',
      quote: 'একদম আসল পণ্য পেয়েছি। কোনো অগ্রিম টাকা ছাড়াই ডেলিভারিম্যানের সামনে দেখে নিয়ে টাকা পরিশোধ করেছি।',
    },
    {
      name: 'রফিকুল ইসলাম',
      city: 'সিলেট',
      tag: 'রিপিট কাস্টমার',
      quote: `${brandName} এর ব্যবহার ও ডেলিভারি গতি দুটোই প্রশংসনীয়। পরিবারের জন্য দ্বিতীয়বার অর্ডার করলাম।`,
    },
    {
      name: 'সাদিয়া আফরিন',
      city: 'রাজশাহী',
      tag: 'গিফট অর্ডার',
      quote: 'কোয়ালিটি ছবির চেয়েও সুন্দর। পরিবারের সবাই ব্যবহার করে খুবই খুশি হয়েছে।',
    },
    {
      name: 'কামরুল আলম',
      city: 'খুলনা',
      tag: 'হোম ডেলিভারি',
      quote: 'হাতে পেয়ে খুলে চেক করে তারপর টাকা দিয়েছি—কোনো ঝামেলা হয়নি। এই দামে সেরা মান।',
    },
    {
      name: 'জাহিদুল হক',
      city: 'কুমিল্লা',
      tag: '৫★ রেটিং',
      quote: `${productTitle} আসলেই মানসম্মত। কাস্টমার কেয়ার থেকে কল করে কনফার্ম করেছে, খুবই পেশাদার সার্ভিস।`,
    },
  ];

  const scrollToOrderForm = (qtyOverride?: number) => {
    if (typeof qtyOverride === 'number') {
      setQuantity(qtyOverride);
    }
    if (showCheckout && checkoutRef.current) {
      checkoutRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (hotlineRef.current) {
      hotlineRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }
  };

  const playSuccessSound = () => {
    try {
      const audioCtx = new (
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      )();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(783.99, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } catch {}
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('দয়া করে আপনার নাম, সম্পূর্ণ ঠিকানা এবং সঠিক ফোন নম্বরটি লিখুন।');
      return;
    }
    setFormError('');

    const prefix =
      (data?.customSlug || 'ORD')
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 4)
        .toUpperCase() || 'ORD';
    const generatedId = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setOrderSuccess(true);
    playSuccessSound();

    if (onPlaceOrder) {
      const now = new Date();
      const timeStr = 'আজ, ' + now.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
      onPlaceOrder({
        id: generatedId,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerAddress: customerAddress.trim(),
        deliveryArea,
        packageTitle: `${quantity} ${unitLabel} ${productTitle}`,
        packagePrice: unitPrice,
        quantity,
        deliveryFee,
        grandTotal: total,
        paymentMethod,
        status: 'pending',
        createdAt: timeStr,
      });
    }

    setTimeout(() => {
      checkoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const renderPhotoThumbnails = (accentHex: string) =>
    galleryImages.length > 1 ? (
      <div className="flex items-center justify-center gap-2 pt-3 flex-wrap">
        {galleryImages.slice(0, 5).map((imgUrl, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveGalleryIdx(idx)}
            style={{
              borderColor: activeGalleryIdx === idx ? accentHex : '#e5e7eb',
            }}
            className="w-12 h-12 rounded-lg overflow-hidden border-2 bg-white cursor-pointer transition hover:opacity-90 shrink-0"
          >
            <img src={imgUrl} alt={`${productTitle} ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    ) : null;

  // OPTIONAL SECTION 1: Customer Reviews (1-col mobile -> 2-col -> 3-col desktop matching screenshot)
  const renderOptionalReviews = (accentHex: string, darkStyle = false) => {
    if (!showReviews) return null;

    if (darkStyle) {
      return (
        <section className="relative text-white py-12 @[768px]:py-16 px-4" style={{ backgroundColor: accentHex }}>
          <div className="max-w-4xl mx-auto space-y-7 text-center">
            <div className="space-y-1.5">
              <h3 className="text-xl @[768px]:text-3xl font-bold leading-snug">
                সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা
              </h3>
              <p className="text-xs @[768px]:text-sm text-white/85">
                হাজার হাজার কাস্টমার আমাদের পণ্য ব্যবহার করে সন্তুষ্টি প্রকাশ করেছেন
              </p>
            </div>

            <div className="grid grid-cols-1 @[560px]:grid-cols-2 @[768px]:grid-cols-3 gap-4 text-left">
              {customerReviews.map((rev, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveReviewModal(rev)}
                  className="bg-neutral-950 border border-white/25 rounded-xl overflow-hidden shadow-lg text-left flex flex-col justify-between cursor-pointer group hover:border-white/60 transition"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
                    <img
                      src={i % 2 === 0 ? displayImage : displayImage2}
                      alt={rev.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute top-2 left-2 text-[11px] font-bold text-white bg-black/65 px-2 py-0.5 rounded">
                      {rev.city} · {rev.tag}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-7 rounded-md bg-red-600 text-white flex items-center justify-center shadow-md">
                        <Play className="w-3.5 h-3.5 fill-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-neutral-100 leading-relaxed">“{rev.quote}”</p>
                    <div className="flex items-center justify-between text-xs font-bold pt-1.5 border-t border-white/10">
                      <span className="text-white">— {rev.name}</span>
                      <span className="text-amber-300">★★★★★</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="w-full bg-white py-12 @[768px]:py-16 px-4 border-t border-neutral-100">
        <div className="max-w-4xl mx-auto space-y-7 text-center">
          <div className="space-y-1.5">
            <h2 className="text-xl @[768px]:text-3xl font-bold text-neutral-900">
              সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা
            </h2>
            <p className="text-xs @[768px]:text-sm text-neutral-600">
              সারাদেশের সন্তুষ্ট ক্রেতাদের বাস্তব অভিজ্ঞতা
            </p>
          </div>

          <div className="grid grid-cols-1 @[560px]:grid-cols-2 @[768px]:grid-cols-3 gap-4 text-left">
            {customerReviews.map((rev, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveReviewModal(rev)}
                className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 flex flex-col justify-between text-left cursor-pointer hover:border-neutral-400 transition shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-amber-400 font-bold">★★★★★</span>
                    <span style={{ color: accentHex }} className="font-semibold">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">“{rev.quote}”</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-neutral-200 flex items-center justify-between text-xs font-bold text-neutral-900">
                  <span>— {rev.name}, {rev.city}</span>
                  <span className="opacity-70">দেখুন →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // OPTIONAL SECTION 2: Package Selector (1-col mobile -> 3-col desktop)
  const renderOptionalPackages = (accentHex: string, ctaHex: string, softTintBg: string) => {
    if (!showPackages) return null;

    const packs = [
      {
        qty: 1,
        name: `১ ${unitLabel} স্ট্যান্ডার্ড প্যাক`,
        tag: 'রেগুলার অফার',
        desc: `১ ${unitLabel} ${productTitle} + প্রিমিয়াম প্যাকেজিং`,
        price: unitPrice,
        oldPrice: regularPrice,
        popular: false,
      },
      {
        qty: 2,
        name: `২ ${unitLabel} জনপ্রিয় কম্বো`,
        tag: 'সবচেয়ে বেশি বিক্রিত',
        desc: `২ ${unitLabel} ${productTitle} + প্রায়োরিটি ফাস্ট ডেলিভারি`,
        price: unitPrice * 2,
        oldPrice: regularPrice * 2,
        popular: true,
      },
      {
        qty: 3,
        name: `৩ ${unitLabel} ফ্যামিলি প্যাক`,
        tag: 'সর্বোচ্চ সাশ্রয়ী',
        desc: `৩ ${unitLabel} ${productTitle} + গিফট-রেডি সুরক্ষিত বক্স`,
        price: unitPrice * 3,
        oldPrice: regularPrice * 3,
        popular: false,
      },
    ];

    return (
      <section style={{ backgroundColor: softTintBg }} className="w-full py-12 @[768px]:py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-7 text-center">
          <div className="space-y-1.5">
            <h2 className="text-xl @[768px]:text-3xl font-bold text-neutral-900">
              আপনার পছন্দের প্যাকেজটি বেছে নিন
            </h2>
            <p className="text-xs @[768px]:text-sm text-neutral-600">
              যেকোনো প্যাকেজে ক্লিক করলেই পরিমাণ সেট হয়ে যাবে
            </p>
          </div>

          <div className="grid grid-cols-1 @[768px]:grid-cols-3 gap-5 text-left items-stretch">
            {packs.map((pack) => {
              const isSelected = quantity === pack.qty;
              return (
                <div
                  key={pack.qty}
                  style={{
                    borderColor: isSelected || pack.popular ? accentHex : '#e5e7eb',
                  }}
                  className={`rounded-2xl border-2 bg-white p-5 flex flex-col justify-between transition shadow-sm ${
                    pack.popular ? 'ring-2 ring-offset-1 ring-amber-400/50' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span style={{ color: accentHex }}>{pack.tag}</span>
                      {discountPercent > 0 && (
                        <span className="text-rose-600">-{discountPercent}% ছাড়</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-neutral-900">{pack.name}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{pack.desc}</p>
                    <div className="pt-1 flex items-baseline gap-2 tabular-nums">
                      <span className="text-2xl font-bold" style={{ color: accentHex }}>
                        ৳{pack.price}
                      </span>
                      {applyOffer && pack.oldPrice > pack.price && (
                        <span className="text-xs line-through text-neutral-400 font-bold">
                          ৳{pack.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToOrderForm(pack.qty)}
                    style={{
                      backgroundColor: isSelected ? accentHex : ctaHex,
                    }}
                    className="mt-5 w-full py-2.5 rounded-lg text-white font-bold text-xs cursor-pointer hover:opacity-95 transition flex items-center justify-center gap-1.5"
                  >
                    <PackageCheck className="w-4 h-4 shrink-0" />
                    <span>{isSelected ? 'সিলেক্টেড — অর্ডার করুন' : 'এই প্যাকেজটি নিন'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  // OPTIONAL SECTION 3: 2-Column Desktop / 1-Column Mobile WooCommerce Checkout matching ALL screenshots
  const renderCheckoutBox = (borderColor: string, accentColor: string, ctaBgColor: string) => {
    if (!showCheckout) return null;

    return (
      <section
        id="checkout-order-form"
        ref={checkoutRef}
        className="max-w-[640px] mx-auto px-3.5 @[640px]:px-6 py-8 @[768px]:py-12 scroll-mt-6"
      >
        <div
          style={{ borderColor }}
          className="border rounded-xl p-4 @[640px]:p-6 bg-white shadow-sm space-y-5"
        >
          <div className="text-center border-b border-neutral-100 pb-3.5 space-y-1">
            <p className="text-[11px] @[640px]:text-xs font-bold text-emerald-700">
              ক্যাশ অন ডেলিভারি · অগ্রিম টাকা লাগবে না
            </p>
            <h3 style={{ color: accentColor }} className="text-lg @[768px]:text-2xl font-bold leading-snug">
              {checkoutHeading}
            </h3>
          </div>

          {formError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs font-bold text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {orderSuccess ? (
            <div className="py-7 text-center space-y-3.5 bg-emerald-50 rounded-xl p-5 border border-emerald-200">
              <div
                style={{ backgroundColor: accentColor }}
                className="w-14 h-14 text-white rounded-full flex items-center justify-center mx-auto shadow-sm"
              >
                <Check className="w-7 h-7 stroke-[3]" />
              </div>
              <h4 className="text-lg @[640px]:text-xl font-bold text-neutral-900">
                ধন্যবাদ {customerName}! আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে।
              </h4>
              <p className="text-xs @[640px]:text-sm text-neutral-700">
                অর্ডার আইডি: <strong className="font-mono text-neutral-900">{orderId}</strong>
              </p>
              <div className="p-3.5 bg-white rounded-lg border border-neutral-200 max-w-md mx-auto text-xs text-left space-y-1 tabular-nums">
                <div><strong>পণ্য:</strong> {productTitle} × {quantity} {unitLabel}</div>
                <div><strong>মোবাইল:</strong> {customerPhone}</div>
                <div><strong>ঠিকানা:</strong> {customerAddress}</div>
                <div><strong>সর্বমোট বিল:</strong> ৳{total}.00</div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <a
                  href={`${waHref}?text=${encodeURIComponent(
                    `নতুন অর্ডার #${orderId} | পণ্য: ${productTitle} (${quantity} ${unitLabel}) | নাম: ${customerName} | মোবাইল: ${customerPhone} | ঠিকানা: ${customerAddress} | বিল: ৳${total}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#25D366] text-white font-bold text-xs rounded-lg shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>হোয়াটসঅ্যাপে কনফার্ম করুন</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOrderSuccess(false)}
                  style={{ backgroundColor: accentColor }}
                  className="px-5 py-2.5 text-white font-bold text-xs rounded-lg shadow-xs cursor-pointer"
                >
                  নতুন অর্ডার করুন
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs text-neutral-700 font-bold">আপনার নাম *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                    className="w-full h-[42px] px-3 rounded-lg border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs text-neutral-700 font-bold">আপনার মোবাইল নাম্বার *</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full h-[42px] px-3 rounded-lg border border-neutral-300 text-sm font-mono text-neutral-900 focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs text-neutral-700 font-bold">আপনার সম্পূর্ণ ঠিকানা *</label>
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="বাড়ি নং, রোড নং, থানা ও জেলা"
                  className="w-full h-[42px] px-3 rounded-lg border border-neutral-300 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setDeliveryArea('inside')}
                  style={{
                    borderColor: deliveryArea === 'inside' ? accentColor : '#D4D4D4',
                    backgroundColor: deliveryArea === 'inside' ? '#FFFBF5' : '#FAFAFA',
                  }}
                  className="py-2.5 px-3 rounded-lg border text-center cursor-pointer tabular-nums text-neutral-900"
                >
                  ঢাকার ভিতরে · {insideCharge === 0 ? 'ফ্রি' : `৳${insideCharge}`}
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryArea('outside')}
                  style={{
                    borderColor: deliveryArea === 'outside' ? accentColor : '#D4D4D4',
                    backgroundColor: deliveryArea === 'outside' ? '#FFFBF5' : '#FAFAFA',
                  }}
                  className="py-2.5 px-3 rounded-lg border text-center cursor-pointer tabular-nums text-neutral-900"
                >
                  ঢাকার বাইরে · {outsideCharge === 0 ? 'ফ্রি' : `৳${outsideCharge}`}
                </button>
              </div>

              {/* Clean Hairline Order Summary with Integrated Quantity Stepper */}
              <div className="border-t border-b border-neutral-200 py-3 space-y-2 text-xs tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={displayImage} alt={productTitle} className="w-9 h-9 object-cover rounded border shrink-0" />
                    <span className="font-bold text-neutral-800 truncate">
                      {productTitle} ({unitLabel})
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="flex items-center border border-neutral-300 rounded bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-7 h-7 flex items-center justify-center font-bold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-7 text-center text-xs font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-7 h-7 flex items-center justify-center font-bold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-neutral-900">৳{subtotal}</span>
                  </div>
                </div>

                <div className="flex justify-between text-neutral-600">
                  <span>ডেলিভারি চার্জ</span>
                  <span className="font-bold text-neutral-900">
                    {deliveryFee === 0 ? 'ফ্রি' : `৳${deliveryFee}`}
                  </span>
                </div>

                <div className="flex justify-between pt-1 text-sm font-bold text-neutral-900">
                  <span>সর্বমোট বিল</span>
                  <span style={{ color: accentColor }}>৳{total}</span>
                </div>
              </div>

              {/* Compact Payment Method Selector */}
              <div className="grid grid-cols-3 gap-2 text-[11px] @[640px]:text-xs font-bold">
                {enabledPayments.cod && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    style={{
                      borderColor: paymentMethod === 'cod' ? accentColor : '#D4D4D4',
                      color: paymentMethod === 'cod' ? accentColor : '#374151',
                    }}
                    className="py-2 px-2 rounded-lg border bg-neutral-50 text-center cursor-pointer truncate"
                  >
                    ক্যাশ অন ডেলিভারি
                  </button>
                )}
                {enabledPayments.bkash && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bkash')}
                    style={{
                      borderColor: paymentMethod === 'bkash' ? accentColor : '#D4D4D4',
                      color: paymentMethod === 'bkash' ? '#DB2777' : '#374151',
                    }}
                    className="py-2 px-2 rounded-lg border bg-white text-center cursor-pointer truncate"
                  >
                    bKash
                  </button>
                )}
                {enabledPayments.nagad && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('nagad')}
                    style={{
                      borderColor: paymentMethod === 'nagad' ? accentColor : '#D4D4D4',
                      color: paymentMethod === 'nagad' ? '#EA580C' : '#374151',
                    }}
                    className="py-2 px-2 rounded-lg border bg-white text-center cursor-pointer truncate"
                  >
                    Nagad
                  </button>
                )}
              </div>

              <button
                type="submit"
                style={{ backgroundColor: ctaBgColor }}
                className="w-full py-3.5 text-white font-bold text-sm @[640px]:text-base rounded-lg shadow-sm transition hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer tabular-nums"
              >
                <Lock className="w-4 h-4 shrink-0" />
                <span>অর্ডার কনফার্ম করুন · ৳{total}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    );
  };

  const renderFooter = (bgClass = 'bg-neutral-950 text-neutral-300') => (
    <footer className={`w-full py-7 px-4 text-center text-xs ${bgClass}`}>
      <p>
        Copyright © {new Date().getFullYear()} <strong className="text-white">{brandName}</strong> | হটলাইন:{' '}
        {whatsappNumber}
      </p>
    </footer>
  );

  const renderReviewModal = () =>
    activeReviewModal ? (
      <div
        onClick={() => setActiveReviewModal(null)}
        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white text-neutral-900 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-neutral-200"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <div>
              <div className="text-sm font-bold">{activeReviewModal.name}</div>
              <div className="text-xs text-neutral-500">
                {activeReviewModal.city} · {activeReviewModal.tag}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveReviewModal(null)}
              className="p-1.5 text-neutral-500 hover:text-neutral-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200">
            <img src={displayImage} alt={productTitle} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
          <div className="text-amber-400 text-sm">★★★★★</div>
          <p className="text-sm text-neutral-800 leading-relaxed">“{activeReviewModal.quote}”</p>
          <button
            type="button"
            onClick={() => {
              setActiveReviewModal(null);
              scrollToOrderForm();
            }}
            className="w-full py-2.5 rounded-lg bg-neutral-900 text-white text-xs font-bold cursor-pointer"
          >
            {ctaButtonText}
          </button>
        </div>
      </div>
    ) : null;

  // =========================================================================
  // TEMPLATE 1: spotlight-dark (Matches IMG_4edf6f15 Screenshot)
  // =========================================================================
  if (templateId === 'spotlight-dark') {
    return (
      <>
        <div className="@container w-full min-h-screen bg-white text-neutral-900 font-sans">
          {/* 1. Dark Photo Backdrop Hero */}
          <section className="relative bg-[#171717] text-white py-20 @[768px]:py-32 px-4 text-center overflow-hidden">
            <img src={displayImage} alt={productTitle} referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover opacity-35" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h1 className="font-bn-display text-2xl @[640px]:text-4xl @[768px]:text-5xl font-bold leading-[1.2] text-white drop-shadow">
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-sm text-neutral-300 font-medium">{heroSpecSubtitle}</p>
              <p className="text-sm @[640px]:text-base text-neutral-200 font-semibold">{packageSummaryText}</p>
              <div>
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="bg-[#EE4D2D] hover:bg-[#d94122] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded shadow-lg cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>
          </section>

          {/* 2. Yellow Alert Strip + Red Tagline + Product Showcase Frame */}
          <section className="max-w-4xl mx-auto px-4 py-10 @[768px]:py-14 space-y-6 text-center">
            <div className="bg-[#F7D02C] text-neutral-950 font-bold text-sm @[640px]:text-base px-5 py-3.5 rounded-lg shadow-xs leading-relaxed">
              {benefitsIntroText}
            </div>
            <p className="text-xs @[640px]:text-sm font-bold text-[#EE4D2D]">{heroBadgeTag}</p>

            <div className="max-w-2xl mx-auto border border-neutral-200 rounded-2xl p-2.5 bg-neutral-50 shadow-sm">
              <img src={displayImage} alt={productTitle} referrerPolicy="no-referrer" className="w-full aspect-[16/10] object-cover rounded-xl" />
              {renderPhotoThumbnails('#EE4D2D')}
            </div>

            <button
              type="button"
              onClick={() => scrollToOrderForm()}
              className="bg-[#EE4D2D] hover:bg-[#d94122] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded shadow cursor-pointer"
            >
              {ctaButtonText}
            </button>
          </section>

          {renderOptionalReviews('#16304B', false)}

          {/* 3. Dark Overlay Benefits Band */}
          <section className="relative bg-[#171717] text-white py-14 @[768px]:py-20 px-4 text-center overflow-hidden">
            <img src={displayImage2} alt="" referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-xl @[640px]:text-3xl font-bold text-white">{benefitsHeading}</h2>
              <div className="space-y-3 text-left max-w-xl mx-auto">
                {benefitsList.map((b, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm @[640px]:text-base text-neutral-100 font-medium">
                    <span className="text-[#F7D02C] font-bold shrink-0">•</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="bg-[#EE4D2D] hover:bg-[#d94122] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded shadow cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>
          </section>

          {/* 4. Secondary Showcase Photo + Deep Navy Promise Box */}
          <section className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-center">
            <div className="border-2 border-neutral-200 rounded-2xl overflow-hidden shadow-md bg-white p-2">
              <img src={displayImage2} alt={productTitle} referrerPolicy="no-referrer" className="w-full aspect-[16/9] object-cover rounded-xl" />
            </div>

            <div className="bg-[#16304B] text-white rounded-xl p-6 @[640px]:p-8 space-y-3 text-left">
              <h3 className="text-base @[640px]:text-xl font-bold text-[#F7D02C] text-center pb-1">{whyChooseHeading}</h3>
              {whyChooseList.map((w, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-neutral-100 leading-relaxed">
                  <Check className="w-4 h-4 text-[#F7D02C] shrink-0 mt-0.5" />
                  <span>{w}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToOrderForm()}
              className="bg-[#EE4D2D] hover:bg-[#d94122] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded shadow cursor-pointer"
            >
              {ctaButtonText}
            </button>
          </section>

          {renderOptionalPackages('#16304B', '#EE4D2D', '#F8FAFC')}

          {/* 5. Solid Pure Black Price Offer Band */}
          <section ref={hotlineRef} className="w-full bg-black text-white py-11 px-4 text-center space-y-2.5 tabular-nums">
            {applyOffer && (
              <div className="text-lg @[640px]:text-2xl font-bold">
                রেগুলার প্রাইস <span className="line-through decoration-red-500 decoration-2 text-red-400">{regularPrice}</span> টাকা
              </div>
            )}
            <div className="text-2xl @[640px]:text-4xl font-bold text-white">
              {applyOffer ? 'অফার প্রাইস' : 'মূল্য'} <span className="text-[#F7D02C]">{unitPrice}/=</span> টাকা
            </div>
            <div className="text-xs @[640px]:text-sm text-neutral-300">(সীমিত সময়ের জন্য)</div>
            <p className="text-xs @[640px]:text-sm text-neutral-400 pt-1">
              {packageSummaryText} · হটলাইন: {whatsappNumber}
            </p>
          </section>

          {renderCheckoutBox('#EE4D2D', '#16304B', '#EE4D2D')}
          {renderFooter()}
        </div>
        {renderReviewModal()}
      </>
    );
  }

  // =========================================================================
  // TEMPLATE 2 & 4: emerald-split & emerald-pro (Matches IMG_8a570c74 & IMG_3d7e31d5)
  // =========================================================================
  if (templateId === 'emerald-split' || templateId === 'emerald-pro') {
    const isPro = templateId === 'emerald-pro';
    const ctaHex = isPro ? '#DC2626' : '#008E48';
    return (
      <>
        <div className="@container w-full min-h-screen bg-white text-neutral-900 font-sans">
          {/* 1. Top Slim White Urgency & Countdown Bar */}
          <div className="w-full bg-white border-b border-neutral-200 py-2.5 px-3 @[640px]:px-4">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => scrollToOrderForm()}
                className="bg-[#DC2626] hover:bg-[#b91c1c] text-white font-bold text-xs px-3.5 @[640px]:px-5 py-2 rounded shadow-xs cursor-pointer whitespace-nowrap shrink-0"
              >
                {ctaButtonText} ✚
              </button>
              <div className="flex items-center gap-2.5 @[640px]:gap-3.5 font-mono text-neutral-900 tabular-nums shrink-0">
                {[
                  { val: `0${countdown.days}`, lbl: 'DAYS' },
                  { val: String(countdown.hours).padStart(2, '0'), lbl: 'HRS' },
                  { val: String(countdown.minutes).padStart(2, '0'), lbl: 'MINS' },
                  { val: String(countdown.seconds).padStart(2, '0'), lbl: 'SECS' },
                ].map((t, i) => (
                  <div key={i} className="text-center leading-none">
                    <div className="text-sm @[640px]:text-base font-bold">{t.val}</div>
                    <div className="text-[9px] text-neutral-500 font-bold mt-0.5">{t.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Solid Rich Emerald Hero with Centered Mint Product Card */}
          <section className="bg-gradient-to-b from-[#008E48] to-[#00773C] text-white py-7 @[768px]:py-14 px-3.5 @[640px]:px-4 text-center space-y-5">
            <div className="max-w-3xl mx-auto space-y-2">
              <h1 className="font-bn-display text-2xl @[640px]:text-4xl @[768px]:text-5xl font-bold leading-[1.2] text-white">
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-base text-emerald-50 font-medium leading-relaxed max-w-xl mx-auto line-clamp-2">
                {heroHookText}
              </p>
            </div>

            {/* Mint Gradient Split Product Card */}
            <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#F1FBF5] via-[#E5F7EC] to-[#D1F0DD] text-neutral-900 rounded-2xl p-5 @[640px]:p-8 shadow-xl border border-white/70">
              <div className="flex items-center justify-between text-xs font-bold text-[#008E48] mb-3 gap-2">
                <span className="truncate">{brandName}</span>
                <span className="truncate">{heroBadgeTag}</span>
              </div>
              <h2 className="text-lg @[640px]:text-2xl font-bold text-neutral-900 mb-5">{benefitsHeading}</h2>

              <div className="grid grid-cols-1 @[640px]:grid-cols-12 gap-5 @[640px]:gap-6 items-center">
                <div className="@[640px]:col-span-7 border border-[#008E48]/50 bg-white/95 rounded-xl p-4 @[640px]:p-5 text-left space-y-2.5 shadow-xs">
                  {benefitsList.slice(0, 6).map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm font-bold text-neutral-800">
                      <span className="w-4 h-4 rounded-full bg-[#008E48] text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                        ✓
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="@[640px]:col-span-5">
                  <img
                    src={displayImage}
                    alt={productTitle}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover rounded-xl shadow-lg border-2 border-white"
                  />
                  {renderPhotoThumbnails('#008E48')}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-sm @[640px]:text-lg font-bold text-amber-200 tabular-nums">
                {packageSummaryText}
              </div>
              <button
                type="button"
                onClick={() => scrollToOrderForm()}
                className="border-2 border-white bg-[#006B36] hover:bg-[#00582c] text-white font-bold text-sm @[640px]:text-base px-9 py-3 rounded-lg shadow-md cursor-pointer transition"
              >
                {ctaButtonText}
              </button>
            </div>
          </section>

          {/* 3. White Section with Floating Heading Pill & Lime Showcase Card */}
          <section className="max-w-4xl mx-auto px-4 py-12 @[768px]:py-16">
            <div className="relative border border-neutral-200 rounded-2xl p-5 @[640px]:p-9 shadow-sm bg-white pt-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#008E48] text-white text-xs @[640px]:text-sm font-bold px-6 py-1.5 rounded-full whitespace-nowrap shadow max-w-[92%] truncate">
                {whyChooseHeading}
              </div>

              <div className="grid grid-cols-1 @[768px]:grid-cols-12 gap-7 items-center">
                <div className="@[768px]:col-span-7 space-y-3.5 text-left">
                  {(isPro ? whyChooseList : benefitsList).map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm font-semibold text-neutral-800">
                      <CheckCheck className="w-4 h-4 text-[#008E48] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="@[768px]:col-span-5 bg-gradient-to-br from-[#F6FBE9] to-[#E3F3BF] border border-[#C7E4A6] rounded-xl p-4 @[640px]:p-5 space-y-3 text-center shadow-xs">
                  <div className="text-xs font-bold text-[#065F46]">{heroBadgeTag}</div>
                  <img
                    src={displayImage2}
                    alt={productTitle}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover rounded-lg shadow"
                  />
                  <div className="text-sm font-bold text-neutral-900 tabular-nums">
                    {applyOffer ? `অফার মূল্য: ৳${unitPrice} (রেগুলার ৳${regularPrice})` : `মূল্য: ৳${unitPrice}`}
                  </div>
                </div>
              </div>

              <div className="text-center pt-7">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  style={{ backgroundColor: ctaHex }}
                  className="text-white font-bold text-sm @[640px]:text-base px-9 py-3 rounded-lg shadow cursor-pointer hover:opacity-95"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>
          </section>

          {renderOptionalReviews('#008E48', true)}
          {renderOptionalPackages('#008E48', ctaHex, '#F2FBF5')}

          {/* 6. Direct Hotline Banner */}
          <section ref={hotlineRef} className="w-full bg-[#008E48] text-white py-9 px-4 text-center space-y-3">
            <h3 className="text-base @[640px]:text-2xl font-bold">যেকোনো প্রয়োজনে সরাসরি কল বা হোয়াটসঅ্যাপ করুন</h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${whatsappNumber}`}
                className="inline-flex items-center gap-2 bg-white text-[#008E48] font-bold text-xs @[640px]:text-sm px-6 py-2.5 rounded-lg shadow tabular-nums"
              >
                <PhoneCall className="w-4 h-4" />
                <span>কল করুন: {whatsappNumber}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold text-xs @[640px]:text-sm px-6 py-2.5 rounded-lg shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>হোয়াটসঅ্যাপ</span>
              </a>
            </div>
          </section>

          {renderCheckoutBox('#008E48', '#008E48', ctaHex)}
          {renderFooter('bg-[#00592D] text-emerald-50')}
        </div>
        {renderReviewModal()}
      </>
    );
  }

  // =========================================================================
  // TEMPLATE 3: leaf-curved (Matches IMG_b11efce4 Screenshot)
  // =========================================================================
  if (templateId === 'leaf-curved') {
    return (
      <>
        <div className="@container w-full min-h-screen bg-white text-neutral-900 font-sans">
          {/* 1. Curved Leaf-Green Hero */}
          <section className="relative bg-[#4B9B16] text-white pt-6 pb-16 @[640px]:pt-9 @[640px]:pb-22 px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="inline-block bg-white text-[#4B9B16] font-bold text-xs px-3.5 py-1.5 rounded-md shadow">
                {brandName}
              </div>
              <h1 className="font-bn-display text-2xl @[640px]:text-4xl @[768px]:text-5xl font-bold text-[#FDE047] leading-[1.2]">
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-base text-white/95 max-w-xl mx-auto leading-relaxed line-clamp-2">
                {heroHookText}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="bg-[#F95B0D] hover:bg-[#e14d05] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded shadow-md cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
              <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-12 @[640px]:h-16 block" fill="#FFFFFF">
                <path d="M0,10 Q720,90 1440,10 L1440,70 L0,70 Z" />
              </svg>
            </div>
          </section>

          {/* 2. Framed Center Product Showcase */}
          <section className="max-w-3xl mx-auto px-4 pt-4 pb-12 text-center space-y-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-neutral-200 max-w-lg mx-auto bg-white p-1.5">
              <img src={displayImage} alt={productTitle} referrerPolicy="no-referrer" className="w-full aspect-[4/3] object-cover rounded-xl" />
            </div>
            {renderPhotoThumbnails('#4B9B16')}
            <p className="text-base @[640px]:text-xl font-bold text-[#3B7C11]">{packageSummaryText}</p>
            <button
              type="button"
              onClick={() => scrollToOrderForm()}
              className="w-full max-w-md bg-[#F95B0D] hover:bg-[#e14d05] text-white font-bold text-sm @[640px]:text-base py-3.5 rounded shadow cursor-pointer"
            >
              {ctaButtonText}
            </button>
          </section>

          {/* 3. Split Feature Section with Dashed Divider */}
          <section className="max-w-4xl mx-auto px-4 py-12 space-y-7">
            <div className="text-center space-y-2">
              <h2 className="text-2xl @[640px]:text-3xl font-bold text-[#4B9B16]">{benefitsHeading}</h2>
              <div className="w-32 h-0.5 border-b-2 border-dashed border-[#4B9B16]/50 mx-auto" />
            </div>

            <div className="grid grid-cols-1 @[768px]:grid-cols-12 gap-7 items-center">
              <div className="@[768px]:col-span-5">
                <img src={displayImage2} alt={productTitle} referrerPolicy="no-referrer" className="w-full aspect-square object-cover rounded-2xl shadow border border-neutral-200" />
              </div>
              <div className="@[768px]:col-span-7 space-y-3.5">
                {benefitsList.map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm font-semibold text-neutral-800 border-b border-dashed border-neutral-200 pb-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#4B9B16] text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                      ✓
                    </span>
                    <span>{b}</span>
                  </div>
                ))}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToOrderForm()}
                    className="w-full bg-[#F95B0D] hover:bg-[#e14d05] text-white font-bold text-sm @[640px]:text-base py-3.5 rounded shadow cursor-pointer"
                  >
                    {ctaButtonText}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Full-Width Solid Leaf-Green Checklist Band */}
          <section className="w-full bg-[#4B9B16] text-white py-14 px-4">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-2xl @[640px]:text-3xl font-bold text-center">{whyChooseHeading}</h2>
              <div className="divide-y divide-white/25 border-y border-white/25">
                {whyChooseList.map((item, i) => (
                  <div key={i} className="py-3.5 flex items-start gap-3 text-sm @[640px]:text-base font-semibold">
                    <span className="w-5 h-5 rounded-full bg-white text-[#4B9B16] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="w-full max-w-md bg-[#F95B0D] hover:bg-[#e14d05] text-white font-bold text-sm @[640px]:text-base py-3.5 rounded shadow cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>
          </section>

          {renderOptionalReviews('#4B9B16', false)}
          {renderOptionalPackages('#4B9B16', '#F95B0D', '#F5FAEE')}

          {/* 5. Red-Bordered Offer Summary Box */}
          <section className="max-w-2xl mx-auto px-4 py-10">
            <div className="border-2 border-rose-300 rounded-xl p-6 text-center bg-white space-y-2 tabular-nums">
              <div className="text-lg @[640px]:text-2xl font-bold text-[#3B7C11]">
                {packageSummaryText}
              </div>
              <div className="text-xs @[640px]:text-sm font-bold text-rose-600">
                {applyOffer ? `রেগুলার মূল্য ৳${regularPrice} · আজকের অফার মূল্য ৳${unitPrice}` : `মূল্য ৳${unitPrice}`} · ঢাকার ভিতরে: {insideCharge === 0 ? 'ফ্রি' : `৳${insideCharge}`} · ঢাকার বাইরে: {outsideCharge === 0 ? 'ফ্রি' : `৳${outsideCharge}`}
              </div>
            </div>
          </section>

          {/* 6. Full-Width Leaf-Green Hotline Banner */}
          <section ref={hotlineRef} className="w-full bg-[#4B9B16] text-white py-8 px-4 text-center space-y-3">
            <h3 className="text-base @[640px]:text-2xl font-bold">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
            <a
              href={`tel:${whatsappNumber}`}
              className="inline-flex items-center gap-2 bg-[#F95B0D] hover:bg-[#e14d05] text-white font-bold text-xs @[640px]:text-sm px-7 py-3 rounded shadow tabular-nums"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{whatsappNumber}</span>
            </a>
          </section>

          {renderCheckoutBox('#4B9B16', '#4B9B16', '#4B9B16')}
          {renderFooter('bg-black text-neutral-300')}
        </div>
        {renderReviewModal()}
      </>
    );
  }

  // =========================================================================
  // TEMPLATE 5: classic-green (Matches IMG_7641c1e2 Screenshot)
  // =========================================================================
  if (templateId === 'classic-green') {
    return (
      <>
        <div className="@container w-full min-h-screen bg-white text-neutral-900 font-sans">
          <div className="max-w-[850px] mx-auto px-3.5 @[640px]:px-4 py-8 @[640px]:py-10 space-y-7">
            {/* 1. Centered Green Title */}
            <div className="text-center pt-2 space-y-1.5">
              <h1 className="font-bn-display text-2xl @[640px]:text-4xl @[768px]:text-5xl font-bold leading-[1.2] text-[#00A651]">
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-sm text-neutral-600 font-medium">{heroSpecSubtitle}</p>
            </div>

            {/* 2. Framed Hero Image (3px Green Border) */}
            <div className="border-[3px] border-[#00A651] p-1.5 bg-white shadow-sm">
              <div className="w-full aspect-[16/9] overflow-hidden bg-neutral-100">
                <img src={displayImage} alt={productTitle} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
            </div>
            {renderPhotoThumbnails('#00A651')}

            {/* 3. 4 Green Countdown Boxes (Fluid 4-col grid fits 320px+ phones cleanly) */}
            <div className="grid grid-cols-4 gap-2 @[640px]:gap-4 max-w-[400px] mx-auto pt-1 tabular-nums">
              {[
                { val: String(countdown.days), lbl: 'Days' },
                { val: String(countdown.hours).padStart(2, '0'), lbl: 'Hours' },
                { val: String(countdown.minutes).padStart(2, '0'), lbl: 'Minutes' },
                { val: String(countdown.seconds).padStart(2, '0'), lbl: 'Seconds' },
              ].map((t, i) => (
                <div key={i} className="bg-[#00A651] text-white py-2.5 @[640px]:py-3.5 px-1 rounded-lg text-center shadow-xs">
                  <div className="text-xl @[640px]:text-3xl font-bold leading-none">{t.val}</div>
                  <div className="text-[10px] @[640px]:text-xs font-medium mt-1">{t.lbl}</div>
                </div>
              ))}
            </div>

            {/* 4. Strikethrough & Red-Circled Price Row */}
            <div className="flex flex-wrap items-center justify-center gap-4 @[640px]:gap-6 pt-2 text-center tabular-nums">
              {applyOffer && (
                <div className="flex items-center gap-2 text-base @[640px]:text-xl font-bold text-neutral-900">
                  <span>রেগুলার মূল্য</span>
                  <span className="relative inline-block font-bold">
                    {regularPrice}
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2.5px] bg-red-600 rotate-[-12deg]" />
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 text-base @[640px]:text-xl font-bold text-neutral-900">
                <span>{applyOffer ? 'বর্তমান ডিসকাউন্ট মূল্য' : 'মূল্য'}</span>
                <span className="inline-flex items-center justify-center px-3.5 py-0.5 rounded-full border-2 border-[#E50914] text-[#E50914] font-bold text-lg @[640px]:text-2xl">
                  {unitPrice}
                </span>
                <span className="text-[#00A651] font-bold">টাকা</span>
              </div>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => scrollToOrderForm()}
                className="inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#c20710] text-white font-bold text-sm @[640px]:text-base px-9 py-3.5 rounded-md shadow-md cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{ctaButtonText}</span>
              </button>
            </div>
          </div>

          {/* 5. Full-Width Green Header 1 */}
          <div className="w-full bg-[#00A651] text-white py-4 px-4 text-center">
            <h2 className="text-lg @[640px]:text-2xl font-bold">{benefitsHeading}</h2>
          </div>

          <div className="max-w-[850px] mx-auto px-3.5 @[640px]:px-4 py-8 space-y-5">
            <p className="text-center text-[#E50914] text-sm @[640px]:text-base font-bold leading-relaxed max-w-2xl mx-auto">
              {benefitsIntroText}
            </p>

            <div className="space-y-3 pt-2">
              {benefitsList.map((text, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm @[640px]:text-base text-neutral-800 font-medium">
                  <CheckCheck className="w-4 h-4 text-[#00A651] shrink-0 mt-1" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="text-center pt-3">
              <div className="text-[#00A651] text-xl @[640px]:text-3xl font-bold tabular-nums">{packageSummaryText}</div>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => scrollToOrderForm()}
                className="inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#c20710] text-white font-bold text-sm @[640px]:text-base px-9 py-3.5 rounded-md shadow-md cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{ctaButtonText}</span>
              </button>
            </div>
          </div>

          {/* 6. Full-Width Green Header 2 + Second Image */}
          <div className="w-full bg-[#00A651] text-white py-4 px-4 text-center mt-4">
            <h2 className="text-lg @[640px]:text-2xl font-bold">{whyChooseHeading}</h2>
          </div>

          <div className="max-w-[850px] mx-auto px-3.5 @[640px]:px-4 py-8 space-y-7">
            <div className="space-y-3">
              {whyChooseList.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm @[640px]:text-base text-neutral-900 font-bold">
                  <ArrowRightCircle className="w-4 h-4 text-[#00A651] fill-[#ECFDF5] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="border-[3px] border-[#00A651] p-1.5 bg-white shadow-sm">
              <div className="w-full aspect-[16/9] overflow-hidden bg-neutral-100">
                <img src={displayImage2} alt={productTitle} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {renderOptionalReviews('#00A651', false)}
          {renderOptionalPackages('#00A651', '#E50914', '#F2FBF6')}

          {/* 7. Hotline Green Banner */}
          <section ref={hotlineRef} className="w-full bg-[#00A651] text-white py-5 px-4 text-center mt-2">
            <h3 className="text-base @[640px]:text-2xl font-bold tabular-nums">
              যে কোন প্রয়োজনে যোগাযোগ করুন {whatsappNumber}
            </h3>
          </section>

          {renderCheckoutBox('#00A651', '#00A651', '#E50914')}
          {renderFooter('bg-neutral-950 text-neutral-300')}
        </div>
        {renderReviewModal()}
      </>
    );
  }

  // =========================================================================
  // TEMPLATE 6: royal-maroon (Matches IMG_31afbb57 Screenshot)
  // =========================================================================
  return (
    <>
      <div className="@container w-full min-h-screen bg-white text-neutral-900 font-sans">
        {/* 1. Clean White Top Header Bar */}
        <header className="bg-white border-b border-neutral-100 py-3 px-4">
          <div className="max-w-[1000px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-full border-2 border-[#5B1126] text-[#5B1126] flex items-center justify-center font-bold text-xs shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="font-bold text-xs @[640px]:text-sm text-[#5B1126] uppercase tracking-wider truncate">
                {brandName}
              </span>
            </div>
            <a
              href={`tel:${whatsappNumber}`}
              className="bg-[#5B1126] hover:bg-[#460c1d] text-white text-xs font-bold px-4 py-1.5 rounded-md shadow-2xs shrink-0 whitespace-nowrap"
            >
              Contact us
            </a>
          </div>
        </header>

        {/* 2. Rich Maroon Hero with Yellow Bold Title & Right Product Visual */}
        <section className="bg-[#5B1126] text-white py-7 @[768px]:py-16 px-4">
          <div className="max-w-[1000px] mx-auto grid grid-cols-1 @[768px]:grid-cols-12 gap-5 @[768px]:gap-8 items-center">
            <div className="@[768px]:col-span-7 order-last @[768px]:order-first space-y-3.5 @[640px]:space-y-4 text-center @[768px]:text-left">
              <h1 className="font-bn-display text-2xl @[640px]:text-4xl @[900px]:text-[42px] font-bold text-[#FCD34D] leading-[1.22]">
                {heroHeadline}
              </h1>
              <p className="text-xs @[640px]:text-base text-rose-100 leading-relaxed max-w-xl mx-auto @[768px]:mx-0 line-clamp-2">
                {heroHookText}
              </p>
              <div className="flex flex-wrap items-center justify-center @[768px]:justify-start gap-3 pt-1 tabular-nums">
                {applyOffer && (
                  <span className="text-xs @[640px]:text-base line-through text-rose-200 font-bold">
                    রেগুলার ৳{regularPrice}
                  </span>
                )}
                <span className="text-lg @[640px]:text-2xl font-bold text-[#FCD34D]">
                  অফার মূল্য: ৳{unitPrice} টাকা
                </span>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="bg-[#E11D48] hover:bg-[#be123c] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded-full shadow-lg cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>

            <div className="@[768px]:col-span-5 order-first @[768px]:order-last">
              <div className="relative rounded-2xl p-1.5 bg-gradient-to-b from-[#FCD34D]/30 to-transparent">
                <img
                  src={displayImage}
                  alt={productTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-[220px] @[640px]:h-auto @[640px]:aspect-[4/3] object-cover rounded-xl shadow-2xl border-2 border-[#FCD34D]/40"
                />
              </div>
              {renderPhotoThumbnails('#FCD34D')}
            </div>
          </div>
        </section>

        {/* 3. White 2-Column Benefits Section */}
        <section className="max-w-[1000px] mx-auto px-4 py-12 @[768px]:py-16 space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl @[640px]:text-3xl font-bold text-[#5B1126]">{benefitsHeading}</h2>
            <p className="text-xs @[640px]:text-sm text-neutral-600">{heroBadgeTag}</p>
          </div>

          <div className="grid grid-cols-1 @[768px]:grid-cols-12 gap-8 items-center">
            <div className="@[768px]:col-span-5">
              <div className="border-2 border-[#5B1126] rounded-xl p-1.5 bg-white shadow-md">
                <img
                  src={displayImage2}
                  alt={productTitle}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="@[768px]:col-span-7 space-y-3.5">
              {benefitsList.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm @[640px]:text-base font-semibold text-neutral-800">
                  <span className="w-4 h-4 rounded-full bg-[#5B1126] text-white flex items-center justify-center shrink-0 mt-1 text-[10px]">
                    ✓
                  </span>
                  <span>{b}</span>
                </div>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToOrderForm()}
                  className="bg-[#E11D48] hover:bg-[#be123c] text-white font-bold text-sm @[640px]:text-base px-8 py-3 rounded-md shadow cursor-pointer"
                >
                  {ctaButtonText}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Dark Maroon Comparison Band ("আমরা VS অন্যরা") */}
        <section className="bg-[#5B1126] text-white py-12 @[768px]:py-16 px-4">
          <div className="max-w-[920px] mx-auto space-y-7 text-center">
            <div className="space-y-1">
              <h2 className="text-2xl @[640px]:text-3xl font-bold text-[#FCD34D]">আমরা VS অন্যরা</h2>
              <p className="text-xs @[640px]:text-sm text-rose-100">
                {whyChooseHeading} — চলুন দেখে নিই পার্থক্য কী
              </p>
            </div>

            <div className="grid grid-cols-1 @[768px]:grid-cols-2 gap-6 text-left">
              <div className="border border-[#FCD34D] rounded-lg p-6 bg-[#460D1E] space-y-3">
                <h3 className="text-base font-bold text-[#FCD34D] text-center border-b border-white/15 pb-2">
                  আমাদের {productTitle}
                </h3>
                {whyChooseList.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-white/95">
                    <span className="text-[#FCD34D] font-bold shrink-0">●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="border border-[#FCD34D]/60 rounded-lg p-6 bg-[#460D1E]/70 space-y-3">
                <h3 className="text-base font-bold text-rose-200 text-center border-b border-white/15 pb-2">
                  বাজারের সাধারণ পণ্য
                </h3>
                {[
                  'নকল বা নিম্নমানের ভেজাল মেশানোর ঝুঁকি থাকে',
                  'অগ্রিম টাকা ছাড়া অর্ডার নেওয়া হয় না অনেক ক্ষেত্রে',
                  'সঠিকভাবে প্যাকেজিং না হওয়ায় মান নষ্ট হয়',
                  'সমস্যা হলে রিটার্ন বা এক্সচেঞ্জ সাপোর্ট পাওয়া যায় না',
                ].map((con, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-rose-100/85">
                    <span className="text-rose-300 font-bold shrink-0">✕</span>
                    <span>{con}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {renderOptionalReviews('#5B1126', true)}
        {renderOptionalPackages('#5B1126', '#E11D48', '#FBF6F4')}

        {/* 5. Soft Cream Band with Floating Hotline Card & Checkout */}
        <div className="bg-[#F6F1EE] pt-12 pb-8">
          <div ref={hotlineRef as React.RefObject<HTMLDivElement>} className="max-w-2xl mx-auto px-4">
            <div className="bg-[#5B1126] border-2 border-[#FCD34D] rounded-xl p-7 text-center text-white space-y-3 shadow-lg">
              <h3 className="text-base @[640px]:text-xl font-bold">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
              <a
                href={`tel:${whatsappNumber}`}
                className="inline-flex items-center gap-2 bg-white text-[#5B1126] font-bold text-xs @[640px]:text-sm px-6 py-2.5 rounded-full shadow tabular-nums"
              >
                <PhoneCall className="w-4 h-4" />
                <span>ফোন করুন: {whatsappNumber}</span>
              </a>
            </div>
          </div>

          {renderCheckoutBox('#5B1126', '#5B1126', '#E11D48')}
        </div>

        {renderFooter('bg-black text-neutral-300')}
      </div>
      {renderReviewModal()}
    </>
  );
};

export const GeneratedEcommerceLandingPage: React.FC<GeneratedEcommerceLandingPageProps> = (props) => {
  const templateId: LandingTemplateId = props.data?.templateId || 'emerald-split';
  if (templateId.startsWith('fx-')) {
    return (
      <FramexLandingTemplates
        templateId={templateId}
        data={props.data}
        onPlaceOrder={props.onPlaceOrder}
      />
    );
  }
  return <ClassicGeneratedEcommerceLandingPage {...props} />;
};
