import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Upload,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Smartphone,
  Monitor,
  Download,
  Copy,
  Check,
  Settings,
  Image as ImageIcon,
  RotateCcw,
  Loader2,
  Eye,
  AlertCircle,
  Plus,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Menu,
  LogIn,
  LogOut,
} from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import {
  GeneratedEcommerceLandingPage,
  LandingPageData,
} from './GeneratedEcommerceLandingPage';
import { LandingPageAdminPanel, OrderRecord } from './LandingPageAdminPanel';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';
import {
  LANDING_TEMPLATES,
  LandingTemplateId,
  TemplateCategory,
  getTemplateMeta,
} from '../data/landingTemplates';
import { ClientPlanState, getTrialStatusInfo } from '../utils/subscriptionState';

interface ProductLandingPageGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: LandingPageData;
  isEditingExisting?: boolean;
  preselectedTemplateId?: LandingTemplateId | null;
  clientPlan?: ClientPlanState;
  onOpenUpgradeModal?: (plan: 'monthly' | 'permanent') => void;
  authUser?: User | null;
  onRequireLogin?: (pendingData: LandingPageData) => void;
  onOpenLoginView?: () => void;
  onSignOut?: () => void;
  onGenerated?: (data: LandingPageData) => void;
  onNavigateToAdmin?: () => void;
  onNavigateToLivePage?: () => void;
}

export const ProductLandingPageGeneratorModal: React.FC<ProductLandingPageGeneratorModalProps> = ({
  isOpen,
  onClose,
  initialData,
  isEditingExisting = false,
  preselectedTemplateId = null,
  clientPlan,
  onOpenUpgradeModal,
  authUser = null,
  onRequireLogin,
  onOpenLoginView,
  onSignOut,
  onGenerated,
  onNavigateToAdmin,
  onNavigateToLivePage,
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<LandingTemplateId>('emerald-split');
  const [templateFilter, setTemplateFilter] = useState<'all' | TemplateCategory>('all');
  const [templateGroupFilter, setTemplateGroupFilter] = useState<string>('all');
  const [previewModalTemplate, setPreviewModalTemplate] = useState<LandingTemplateId | null>(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const [productTitle, setProductTitle] = useState('');
  const [brandName, setBrandName] = useState('');
  const [heroBadgeTag, setHeroBadgeTag] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [unitLabel, setUnitLabel] = useState('');
  const [customSlug, setCustomSlug] = useState('');

  const [regularPrice, setRegularPrice] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [applyOffer, setApplyOffer] = useState(true);
  const [packageSummaryText, setPackageSummaryText] = useState('');
  const [ctaButtonText, setCtaButtonText] = useState('');
  const [countdownDays, setCountdownDays] = useState('');
  const [countdownHours, setCountdownHours] = useState('');

  const [benefitsHeading, setBenefitsHeading] = useState('');
  const [benefitsIntroText, setBenefitsIntroText] = useState('');
  const [benefitRows, setBenefitRows] = useState<string[]>(['']);
  const [whyChooseHeading, setWhyChooseHeading] = useState('');
  const [whyRows, setWhyRows] = useState<string[]>(['']);

  const [insideDhakaCharge, setInsideDhakaCharge] = useState('');
  const [outsideDhakaCharge, setOutsideDhakaCharge] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [checkoutHeading, setCheckoutHeading] = useState('');

  const [paymentMethods, setPaymentMethods] = useState({
    bkash: true,
    nagad: true,
    cod: true,
  });

  const [showReviewsSection, setShowReviewsSection] = useState(false);
  const [showPackagesSection, setShowPackagesSection] = useState(false);
  const [showCheckoutSection, setShowCheckoutSection] = useState(true);

  const [productImages, setProductImages] = useState<string[]>([]);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [aiPromptNote, setAiPromptNote] = useState('');
  const [aiOverwriteExisting] = useState(false);
  const [isAiHelping, setIsAiHelping] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiSuccessMsg, setAiSuccessMsg] = useState('');

  const [isFetchingPexels, setIsFetchingPexels] = useState(false);
  const [pexelsError, setPexelsError] = useState('');
  const [pexelsQueryUsed, setPexelsQueryUsed] = useState('');
  const [pexelsResults, setPexelsResults] = useState<
    Array<{ id: number; url: string; thumbUrl: string; alt: string; photographer?: string }>
  >([]);

  const [viewMode, setViewMode] = useState<'generator' | 'admin' | 'live-page'>('generator');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [studioPreviewDevice, setStudioPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [mobileShowPreview, setMobileShowPreview] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLiveMenuOpen, setIsLiveMenuOpen] = useState(false);
  const previewViewportRef = useRef<HTMLDivElement>(null);
  const [previewViewportWidth, setPreviewViewportWidth] = useState(540);

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ck_orders_clean_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const handleUpdateOrders = (newOrders: OrderRecord[]) => {
    setOrders(newOrders);
    try {
      localStorage.setItem('ck_orders_clean_v1', JSON.stringify(newOrders));
    } catch {}
  };

  const handleAddNewOrder = (newOrder: OrderRecord) => {
    handleUpdateOrders([newOrder, ...orders]);
  };

  const parseLinesToRows = (raw?: string): string[] => {
    if (!raw || !raw.trim()) return [''];
    const lines = raw
      .split('\n')
      .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
    return lines.length > 0 ? lines : [''];
  };

  const rowsToMultiline = (rows: string[]): string =>
    rows
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => `• ${r}`)
      .join('\n');

  const resetAllFieldsToBlank = (keepTemplate: LandingTemplateId = 'emerald-split') => {
    setSelectedTemplateId(keepTemplate);
    setProductTitle('');
    setBrandName('');
    setHeroBadgeTag('');
    setProductCategory('');
    setUnitLabel('');
    setCustomSlug('');
    setRegularPrice('');
    setOfferPrice('');
    setApplyOffer(true);
    setPackageSummaryText('');
    setCtaButtonText('');
    setCountdownDays('');
    setCountdownHours('');
    setBenefitsHeading('');
    setBenefitsIntroText('');
    setBenefitRows(['']);
    setWhyChooseHeading('');
    setWhyRows(['']);
    setInsideDhakaCharge('');
    setOutsideDhakaCharge('');
    setWhatsappNumber('');
    setCheckoutHeading('');
    setPaymentMethods({ bkash: true, nagad: true, cod: true });
    setShowReviewsSection(false);
    setShowPackagesSection(false);
    setShowCheckoutSection(true);
    setProductImages([]);
    setAiPromptNote('');
    setAiError('');
    setAiSuccessMsg('');
    setPexelsError('');
    setPexelsQueryUsed('');
    setPexelsResults([]);
    setValidationError('');
    setShowMoreOptions(false);
    setMobileShowPreview(false);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isOpen) return;

    if (isEditingExisting && initialData && initialData.productTitle) {
      setSelectedTemplateId(initialData.templateId || 'emerald-split');
      setProductTitle(initialData.productTitle || '');
      setBrandName(initialData.brandName || '');
      setHeroBadgeTag(initialData.heroBadgeTag || '');
      setProductCategory(initialData.productCategory || '');
      setUnitLabel(initialData.unitLabel || '');
      setCustomSlug(initialData.customSlug || '');
      setRegularPrice(initialData.regularPrice ? String(initialData.regularPrice) : '');
      setOfferPrice(initialData.offerPrice ? String(initialData.offerPrice) : '');
      setApplyOffer(initialData.applyOffer ?? true);
      setPackageSummaryText(initialData.packageSummaryText || '');
      setCtaButtonText(initialData.ctaButtonText || '');
      setCountdownDays(initialData.countdownDays !== undefined ? String(initialData.countdownDays) : '');
      setCountdownHours(initialData.countdownHours !== undefined ? String(initialData.countdownHours) : '');
      setBenefitsHeading(initialData.benefitsHeading || '');
      setBenefitsIntroText(initialData.benefitsIntroText || '');
      setBenefitRows(parseLinesToRows(initialData.keyBenefits));
      setWhyChooseHeading(initialData.whyChooseHeading || '');
      setWhyRows(parseLinesToRows(initialData.whyChoosePoints));
      setCheckoutHeading(initialData.checkoutHeading || '');
      setInsideDhakaCharge(initialData.insideDhakaCharge !== undefined ? String(initialData.insideDhakaCharge) : '');
      setOutsideDhakaCharge(
        initialData.outsideDhakaCharge !== undefined ? String(initialData.outsideDhakaCharge) : ''
      );
      setWhatsappNumber(initialData.whatsappNumber || '');
      setPaymentMethods(initialData.paymentMethods || { bkash: true, nagad: true, cod: true });
      setShowReviewsSection(initialData.sections?.showReviews ?? false);
      setShowPackagesSection(initialData.sections?.showPackages ?? false);
      setShowCheckoutSection(initialData.sections?.showCheckout ?? true);
      setProductImages(initialData.productImages || []);
      setViewMode('generator');
      setIsGenerating(false);
      setValidationError('');
      setMobileShowPreview(false);
    } else {
      resetAllFieldsToBlank(preselectedTemplateId || 'emerald-split');
      setViewMode('generator');
      setIsGenerating(false);
    }
  }, [isOpen, isEditingExisting, initialData, preselectedTemplateId]);

  useEffect(() => {
    if (!isOpen || viewMode !== 'generator') return;
    const el = previewViewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setPreviewViewportWidth(el.clientWidth);
      }
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, viewMode, studioPreviewDevice, mobileShowPreview]);

  if (!isOpen) return null;

  const handleAiAssistCopy = async () => {
    const effectiveTitle = productTitle.trim() || aiPromptNote.trim();
    if (!effectiveTitle) {
      setAiError('AI সহায়তার জন্য আগে পণ্যের নাম লিখুন।');
      return;
    }

    setAiError('');
    setAiSuccessMsg('');
    setIsAiHelping(true);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);

    try {
      const selectedMeta = getTemplateMeta(selectedTemplateId);
      const res = await fetch('/api/ai-landing-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          productTitle: effectiveTitle,
          productCategory: productCategory.trim(),
          brandName: brandName.trim(),
          promptNote: aiPromptNote.trim(),
          templateName: `${selectedMeta.name} (${selectedMeta.englishName})`,
        }),
      });

      const rawBody = await res.text();
      let payload: { data?: Record<string, unknown>; error?: string } = {};
      try {
        payload = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        setAiError('সার্ভার থেকে সঠিক উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।');
        return;
      }

      if (!res.ok || !payload.data) {
        setAiError(payload.error || 'AI থেকে তথ্য তৈরি করা সম্ভব হয়নি। আবার চেষ্টা করুন।');
        return;
      }

      const aiData = payload.data as {
        productTitle?: string;
        productCategory?: string;
        heroBadgeTag?: string;
        unitLabel?: string;
        ctaButtonText?: string;
        benefitsHeading?: string;
        benefitsIntroText?: string;
        keyBenefits?: string[];
        whyChooseHeading?: string;
        whyChoosePoints?: string[];
        packageSummaryText?: string;
        checkoutHeading?: string;
      };

      const shouldFill = (current: string) => aiOverwriteExisting || !current.trim();

      if (aiData.productTitle && shouldFill(productTitle)) setProductTitle(aiData.productTitle);
      if (aiData.productCategory && shouldFill(productCategory)) setProductCategory(aiData.productCategory);
      if (aiData.heroBadgeTag && shouldFill(heroBadgeTag)) setHeroBadgeTag(aiData.heroBadgeTag);
      if (aiData.unitLabel && shouldFill(unitLabel)) setUnitLabel(aiData.unitLabel);
      if (aiData.ctaButtonText && shouldFill(ctaButtonText)) setCtaButtonText(aiData.ctaButtonText);
      if (aiData.packageSummaryText && shouldFill(packageSummaryText)) setPackageSummaryText(aiData.packageSummaryText);
      if (aiData.checkoutHeading && shouldFill(checkoutHeading)) setCheckoutHeading(aiData.checkoutHeading);
      if (aiData.benefitsHeading) setBenefitsHeading(aiData.benefitsHeading);
      if (aiData.benefitsIntroText) setBenefitsIntroText(aiData.benefitsIntroText);

      if (Array.isArray(aiData.keyBenefits) && aiData.keyBenefits.length > 0) {
        setBenefitRows(aiData.keyBenefits.map((line) => line.replace(/^[•\-*]\s*/, '').trim()).filter(Boolean));
      }

      if (aiData.whyChooseHeading) setWhyChooseHeading(aiData.whyChooseHeading);
      if (Array.isArray(aiData.whyChoosePoints) && aiData.whyChoosePoints.length > 0) {
        setWhyRows(aiData.whyChoosePoints.map((line) => line.replace(/^[•\-*]\s*/, '').trim()).filter(Boolean));
      }

      const introWords = aiData.benefitsIntroText ? aiData.benefitsIntroText.trim().split(/\s+/).length : 0;

      let addedPhotos = 0;
      if (productImages.length === 0) {
        addedPhotos = await fetchPexelsProductPhotos({
          titleOverride: aiData.productTitle || productTitle || aiPromptNote,
          categoryOverride: aiData.productCategory || productCategory,
          autoAttachCount: 2,
          silentIfMissingKey: true,
        });
      }

      setValidationError('');
      setAiSuccessMsg(
        addedPhotos > 0
          ? `সম্পন্ন! ${introWords} শব্দের বিবরণ ও ${addedPhotos}টি ছবি যুক্ত হয়েছে।`
          : `সম্পন্ন! ${introWords} শব্দের বিবরণ ও পয়েন্ট বসে গেছে।`
      );
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAiError('AI রেসপন্স আসতে দেরি হচ্ছে। আবার চেষ্টা করুন।');
      } else {
        setAiError('সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে।');
      }
    } finally {
      window.clearTimeout(timer);
      setIsAiHelping(false);
    }
  };

  const fetchPexelsProductPhotos = async (options?: {
    titleOverride?: string;
    categoryOverride?: string;
    autoAttachCount?: number;
    silentIfMissingKey?: boolean;
  }): Promise<number> => {
    const titleVal = (options?.titleOverride ?? productTitle).trim();
    const catVal = (options?.categoryOverride ?? productCategory).trim();
    const noteVal = aiPromptNote.trim();

    if (!titleVal && !catVal && !noteVal) {
      if (!options?.silentIfMissingKey) {
        setPexelsError('ছবি আনতে আগে পণ্যের নাম লিখুন।');
      }
      return 0;
    }

    setIsFetchingPexels(true);
    setPexelsError('');

    try {
      const resp = await fetch('/api/ai-product-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: titleVal,
          productCategory: catVal,
          promptNote: noteVal,
          count: 6,
        }),
      });

      const raw = await resp.text();
      let payload: {
        query?: string;
        photos?: Array<{ id: number; url: string; thumbUrl: string; alt: string; photographer?: string }>;
        error?: string;
        missingKey?: boolean;
      } = {};

      try {
        payload = raw ? JSON.parse(raw) : {};
      } catch {
        if (!options?.silentIfMissingKey) {
          setPexelsError('সার্ভার থেকে সঠিক ছবি পাওয়া যায়নি।');
        }
        return 0;
      }

      if (!resp.ok || !payload.photos?.length) {
        if (!(options?.silentIfMissingKey && (payload.missingKey || resp.status === 503))) {
          setPexelsError(payload.error || 'ছবি আনা সম্ভব হয়নি।');
        }
        return 0;
      }

      setPexelsQueryUsed(payload.query || '');
      setPexelsResults(payload.photos);

      const attachCount = options?.autoAttachCount ?? 2;
      if (attachCount > 0) {
        const pickedUrls = payload.photos.slice(0, attachCount).map((p) => p.url);
        let actuallyAdded = 0;
        setProductImages((prev) => {
          const existing = new Set(prev);
          const fresh = pickedUrls.filter((u) => !existing.has(u));
          actuallyAdded = fresh.length;
          return [...prev, ...fresh].slice(0, 8);
        });
        return actuallyAdded || pickedUrls.length;
      }

      return payload.photos.length;
    } catch {
      if (!options?.silentIfMissingKey) {
        setPexelsError('ছবি আনতে নেটওয়ার্ক সমস্যা হয়েছে।');
      }
      return 0;
    } finally {
      setIsFetchingPexels(false);
    }
  };

  const compressImageDataUrl = (dataUrl: string): Promise<string> =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });

  const processImageFiles = (files: FileList | File[]) => {
    const filesArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    filesArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          const optimized = await compressImageDataUrl(reader.result);
          setProductImages((prev) => [...prev, optimized].slice(0, 8));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processImageFiles(e.target.files);
      e.target.value = '';
    }
  };

  const makePrimaryImage = (index: number) => {
    if (index <= 0 || index >= productImages.length) return;
    const copy = [...productImages];
    const [picked] = copy.splice(index, 1);
    copy.unshift(picked);
    setProductImages(copy);
  };

  const removeImage = (index: number) => {
    setProductImages((prev) => prev.filter((_, i) => i !== index));
  };

  const buildLandingData = (): LandingPageData => {
    const activeMeta = getTemplateMeta(selectedTemplateId);
    const sample = activeMeta.defaultSample;
    const isFx = activeMeta.id.startsWith('fx-');

    const cleanTitle =
      productTitle.trim() ||
      aiPromptNote.trim() ||
      (isFx ? '' : 'আপনার পণ্য');
    const cleanUnit = unitLabel.trim() || sample?.unitLabel || 'পিস';
    const parsedReg =
      parseInt(regularPrice, 10) ||
      parseInt(offerPrice, 10) ||
      sample?.regularPrice ||
      1200;
    const parsedOffer = applyOffer
      ? parseInt(offerPrice, 10) || sample?.offerPrice || Math.round(parsedReg * 0.8)
      : parsedReg;

    const activePayments =
      paymentMethods.cod || paymentMethods.bkash || paymentMethods.nagad
        ? paymentMethods
        : { cod: true, bkash: false, nagad: false };

    return {
      templateId: selectedTemplateId || 'emerald-split',
      productTitle: cleanTitle || sample?.productTitle || 'আপনার পণ্য',
      productCategory: productCategory.trim() || sample?.category || 'অনলাইন স্টোর',
      brandName: brandName.trim() || (isFx ? '' : 'OFFICIAL BD STORE'),
      heroBadgeTag:
        heroBadgeTag.trim() ||
        (isFx ? '' : productCategory.trim() || '১০০% অরিজিনাল পণ্য'),
      unitLabel: cleanUnit,
      regularPrice: parsedReg,
      offerPrice: parsedOffer,
      applyOffer,
      packageSummaryText:
        packageSummaryText.trim() ||
        `১ ${cleanUnit} ${cleanTitle || sample?.productTitle || 'পণ্য'} — মাত্র ৳${parsedOffer} টাকা`,
      ctaButtonText: ctaButtonText.trim() || 'অর্ডার করতে ক্লিক করুন',
      benefitsHeading:
        benefitsHeading.trim() ||
        (isFx ? '' : `${cleanTitle || 'পণ্য'} কেন নেবেন?`),
      benefitsIntroText:
        benefitsIntroText.trim() ||
        (isFx
          ? ''
          : `${cleanTitle} তৈরি করা হয়েছে দৈনন্দিন ব্যবহারের সর্বোচ্চ মান ও দীর্ঘস্থায়ী কার্যকারিতা নিশ্চিত করতে। প্রতিটি ব্যাচ সতর্কতার সাথে যাচাই করে প্রিমিয়াম প্যাকেজিংয়ে সারা বাংলাদেশে পৌঁছে দেওয়া হয়—যাতে আপনি প্রথম ব্যবহার থেকেই সেরা অভিজ্ঞতা পান।`),
      keyBenefits: rowsToMultiline(benefitRows),
      whyChooseHeading: whyChooseHeading.trim() || 'আমাদের কাছ থেকে কেন কিনবেন?',
      whyChoosePoints: rowsToMultiline(whyRows),
      checkoutHeading: checkoutHeading.trim() || 'অর্ডার করতে নিচের ফর্মটি সঠিকভাবে পূরণ করুন',
      insideDhakaCharge: insideDhakaCharge !== '' ? parseInt(insideDhakaCharge, 10) || 0 : 60,
      outsideDhakaCharge: outsideDhakaCharge !== '' ? parseInt(outsideDhakaCharge, 10) || 0 : 120,
      countdownDays: countdownDays !== '' ? parseInt(countdownDays, 10) || 0 : 0,
      countdownHours: countdownHours !== '' ? parseInt(countdownHours, 10) || 0 : 11,
      whatsappNumber: whatsappNumber.trim() || '01869721691',
      customSlug:
        customSlug.trim() ||
        (cleanTitle || sample?.productTitle || 'bd-product-page')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') ||
        'bd-product-page',
      paymentMethods: activePayments,
      sections: {
        showReviews: showReviewsSection,
        showPackages: showPackagesSection,
        showCheckout: showCheckoutSection,
      },
      productImages: productImages,
    };
  };

  const handleGenerate = () => {
    const resolvedTitle = productTitle.trim() || aiPromptNote.trim();
    if (!resolvedTitle) {
      setValidationError('দয়া করে পণ্যের নাম লিখুন অথবা AI বাটনে ক্লিক করে তৈরি করে নিন।');
      setMobileShowPreview(false);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!productTitle.trim() && aiPromptNote.trim()) {
      setProductTitle(aiPromptNote.trim());
    }

    setValidationError('');
    const finalLandingData = buildLandingData();

    if (!authUser && onRequireLogin) {
      onRequireLogin(finalLandingData);
      return;
    }

    setIsGenerating(true);
    setProgress(25);
    const chosenTpl = getTemplateMeta(selectedTemplateId);
    setGenerationStep(`"${chosenTpl.name}" প্রস্তুত হচ্ছে...`);

    const steps = [
      { p: 60, text: 'ডিজাইন ও কালার বসানো হচ্ছে...' },
      { p: 90, text: 'চেকআউট ফর্ম ও কুরিয়ার যুক্ত হচ্ছে...' },
      { p: 100, text: 'সম্পন্ন! লাইভ পেজে নেওয়া হচ্ছে...' },
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        setProgress(steps[currentIdx].p);
        setGenerationStep(steps[currentIdx].text);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          onGenerated?.(finalLandingData);
          if (onNavigateToLivePage) {
            onClose();
            onNavigateToLivePage();
          } else if (onNavigateToAdmin) {
            onClose();
            onNavigateToAdmin();
          } else {
            setViewMode('live-page');
          }
        }, 180);
      }
    }, 150);
  };

  const copyShareableLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const currentLandingData = buildLandingData();

  const handleUpdatePageDataFromAdmin = (newData: LandingPageData) => {
    if (newData.templateId) setSelectedTemplateId(newData.templateId);
    setProductTitle(newData.productTitle);
    setBrandName(newData.brandName || '');
    setProductCategory(newData.productCategory || '');
    setRegularPrice(String(newData.regularPrice));
    setOfferPrice(String(newData.offerPrice));
    setInsideDhakaCharge(String(newData.insideDhakaCharge ?? 60));
    setOutsideDhakaCharge(String(newData.outsideDhakaCharge ?? 120));
    setWhatsappNumber(newData.whatsappNumber || '');
    setBenefitRows(parseLinesToRows(newData.keyBenefits));
  };

  const regNum = parseInt(regularPrice, 10);
  const offNum = parseInt(offerPrice, 10);
  const discountPercent =
    applyOffer && regNum > 0 && offNum > 0 && regNum > offNum
      ? Math.round(((regNum - offNum) / regNum) * 100)
      : 0;
  const savingsAmount = discountPercent > 0 ? regNum - offNum : 0;

  if (viewMode === 'admin') {
    return (
      <div className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#F8FAFC]">
        <LandingPageAdminPanel
          pageData={currentLandingData}
          onUpdatePageData={handleUpdatePageDataFromAdmin}
          orders={orders}
          onUpdateOrders={handleUpdateOrders}
          onViewLivePage={() => setViewMode('live-page')}
          onExitToMainSite={() => {
            setViewMode('generator');
            onClose();
          }}
        />
      </div>
    );
  }

  if (viewMode === 'live-page') {
    return (
      <div className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#F8FAFC] flex flex-col">
        {isLiveMenuOpen && (
          <div
            onClick={() => setIsLiveMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/15"
          />
        )}
        <div className="fixed top-14 right-3 xl:top-4 xl:right-4 z-50 flex flex-col items-end">
          <button
            type="button"
            onClick={() => setIsLiveMenuOpen((prev) => !prev)}
            aria-label="মেনু খুলুন"
            className="w-10 h-10 rounded-lg bg-white/95 backdrop-blur-md text-[#0F172A] border border-slate-300 shadow-lg hover:bg-slate-100 flex items-center justify-center transition cursor-pointer"
          >
            {isLiveMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {isLiveMenuOpen && (
            <div className="mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-2xl py-1.5 text-[#0F172A] overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  setIsLiveMenuOpen(false);
                  onClose();
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs font-bold hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-slate-600 shrink-0" />
                <span>ফিরুন</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLiveMenuOpen(false);
                  setViewMode('generator');
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs font-bold hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FD7F30] shrink-0" />
                <span>এডিট</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLiveMenuOpen(false);
                  setViewMode('admin');
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs font-bold hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#003366] shrink-0" />
                <span>অ্যাডমিন</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  copyShareableLink();
                  setIsLiveMenuOpen(false);
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs font-bold hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-600 shrink-0" />
                )}
                <span>{copiedLink ? 'লিংক কপি হয়েছে' : 'লিংক কপি'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLiveMenuOpen(false);
                  downloadSingleHtmlFile(currentLandingData);
                }}
                className="w-full px-3.5 py-2.5 text-left text-xs font-bold hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer border-t border-slate-100"
              >
                <Download className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>ডাউনলোড</span>
              </button>

              {authUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveMenuOpen(false);
                    onSignOut?.();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 cursor-pointer border-t border-slate-100"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>লগআউট</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveMenuOpen(false);
                    onOpenLoginView?.();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-[#003366] hover:bg-slate-100 flex items-center gap-2.5 cursor-pointer border-t border-slate-100"
                >
                  <LogIn className="w-4 h-4 text-[#FD7F30] shrink-0" />
                  <span>লগইন / অ্যাকাউন্ট</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div
          className={`flex-1 w-full ${
            previewDevice === 'mobile' ? 'bg-[#E2E8F0] py-8 px-4 flex justify-center items-start' : 'p-0'
          }`}
        >
          <div
            className={`transition-all duration-300 ${
              previewDevice === 'mobile'
                ? 'w-full max-w-[420px] bg-white rounded-[44px] shadow-2xl border-8 border-neutral-800 overflow-hidden relative'
                : 'w-full'
            }`}
          >
            <GeneratedEcommerceLandingPage
              data={currentLandingData}
              onPlaceOrder={handleAddNewOrder}
              isMobilePreview={previewDevice === 'mobile'}
            />
          </div>
        </div>
      </div>
    );
  }

  const introWordCount = benefitsIntroText.trim() ? benefitsIntroText.trim().split(/\s+/).length : 0;

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#F7FAFC] text-black flex flex-col antialiased selection:bg-[#FD7F30] selection:text-white"
    >
      {/* ==================== CLEAN TOP NAVIGATION BAR (Matching Code Karigor Design) ==================== */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E2E8F0] shadow-2xs shrink-0">
        <div className="w-full max-w-[1200px] mx-auto flex items-center justify-between gap-2 px-3 sm:px-6 h-14 sm:h-16">
          {/* Left: Brand + Back */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-[5px] border border-[#003366]/25 bg-white hover:bg-[#003366] text-[#003366] hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>হোম</span>
            </button>
            <span className="font-display text-sm sm:text-lg font-extrabold text-[#003366] tracking-tight truncate">
              Studio Builder
            </span>
          </div>

          {/* Right: Mobile Preview Toggle, Reset & Publish CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileShowPreview((v) => !v)}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[5px] border border-[#003366] bg-white text-[#003366] text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>{mobileShowPreview ? 'ফর্ম' : 'প্রিভিউ'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetAllFieldsToBlank('emerald-split')}
              className="inline-flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 rounded-[5px] text-xs font-semibold text-[#4A5568] hover:text-[#003366] hover:bg-[#EDF2F7] transition-colors cursor-pointer whitespace-nowrap"
              title="সব মুছে নতুন করে শুরু করুন"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">রিসেট</span>
            </button>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-1.5 sm:py-2 bg-[#FD7F30] hover:bg-[#003366] text-white text-xs sm:text-sm font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">তৈরি করুন</span>
              <span className="hidden sm:inline">লাইভ পেজ তৈরি করুন</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== GENERATING TRANSITION ==================== */}
      {isGenerating ? (
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white border-2 border-[#003366] rounded-[10px] p-8 sm:p-10 text-center space-y-5 shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-full border-4 border-[#FD7F30] border-t-transparent animate-spin" />
            <div className="space-y-1.5">
              <h2 className="font-bn-display text-xl font-bold text-[#003366]">{generationStep}</h2>
              <p className="text-sm text-[#4A5568]">আপনার ল্যান্ডিং পেজ প্রস্তুত হচ্ছে...</p>
            </div>
            <div className="w-full bg-[#EDF2F7] rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#FD7F30] h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-4 sm:space-y-5 min-w-0">
          {/* Compact Navy Title Strip (Focused, Not a Marketing Hero) */}
          <div className="bg-[#003366] text-white rounded-[8px] px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-bn-display text-lg sm:text-2xl font-bold text-white leading-snug">
                ল্যান্ডিং পেজের তথ্য দিন
              </h1>
              <p className="text-xs sm:text-sm text-[#ECECEC] mt-0.5 tabular-nums">
                {clientPlan
                  ? `${getTrialStatusInfo(clientPlan).label} · ৮৭% ছাড়ে ৳৪৯/মাস অথবা ৳১৯৯ পার্মানেন্ট`
                  : 'নিচের ফর্মে পণ্যের তথ্য পূরণ করলেই লাইভ পেজ তৈরি হয়ে যাবে'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
              {clientPlan?.tier === 'trial' && onOpenUpgradeModal && (
                <button
                  type="button"
                  onClick={() => onOpenUpgradeModal('permanent')}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#FD7F30] hover:bg-white text-white hover:text-[#003366] text-xs font-bold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>৳১৯৯ পার্মানেন্ট / ৳৪৯ মাস</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => downloadSingleHtmlFile(currentLandingData)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white hover:bg-[#FFF7F2] text-[#003366] hover:text-[#FD7F30] text-xs font-bold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>HTML ডাউনলোড</span>
              </button>
            </div>
          </div>

          {validationError && (
            <div className="bg-rose-50 border border-rose-300 text-rose-800 px-4 py-3 rounded-[8px] text-sm font-semibold flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{validationError}</span>
              </div>
              <button
                type="button"
                onClick={() => setValidationError('')}
                className="text-rose-600 hover:text-rose-900 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ==================== FOCUSED 2-COLUMN WORKSPACE: INFO FORM + LIVE PREVIEW ==================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* LEFT: CLEAN INFO ENTRY FORM */}
            <div
              className={`lg:col-span-6 min-w-0 space-y-4 sm:space-y-5 ${
                mobileShowPreview ? 'hidden lg:block' : 'block'
              }`}
            >
              {/* 1. Compact AI Auto-Fill Bar (Dashed Border matching HomePage) */}
              <div className="bg-white border border-dashed border-[#003366]/65 rounded-[10px] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-bn-display text-sm font-bold text-[#003366] inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#FD7F30] shrink-0" />
                    <span>AI দিয়ে অটো-লিখুন (ঐচ্ছিক)</span>
                  </span>
                  <span className="text-xs text-[#4A5568]">১ ক্লিকে বিবরণ ও ফিচার</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={aiPromptNote}
                    onChange={(e) => {
                      setAiPromptNote(e.target.value);
                      if (!productTitle.trim()) setProductTitle(e.target.value);
                    }}
                    placeholder="পণ্যের নাম বা ধরন লিখুন (যেমন: খাঁটি সরিষার তেল)"
                    className="w-full min-w-0 flex-1 h-[42px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  />
                  <button
                    type="button"
                    disabled={isAiHelping}
                    onClick={handleAiAssistCopy}
                    className="h-[42px] px-5 bg-[#FD7F30] hover:bg-[#003366] disabled:opacity-60 text-white text-sm font-semibold rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap"
                  >
                    {isAiHelping ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>লিখছে...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>AI লিখুন</span>
                      </>
                    )}
                  </button>
                </div>

                {aiError && <p className="text-xs font-semibold text-rose-600">{aiError}</p>}
                {aiSuccessMsg && (
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{aiSuccessMsg}</span>
                  </p>
                )}
              </div>

              {/* 2. Compact Template Selector */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h2 className="font-bn-display text-base font-bold text-[#003366]">
                    ১. ডিজাইন টেমপ্লেট বাছাই করুন
                  </h2>
                  <span className="text-xs font-semibold text-[#FD7F30]">
                    {getTemplateMeta(selectedTemplateId).name}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `সব (${LANDING_TEMPLATES.length})` },
                      {
                        id: 'classic',
                        label: `ক্লাসিক (${LANDING_TEMPLATES.filter((t) => t.category === 'classic').length})`,
                      },
                      {
                        id: 'framex-landing',
                        label: `ল্যান্ডিং (${LANDING_TEMPLATES.filter((t) => t.category === 'framex-landing').length})`,
                      },
                      {
                        id: 'framex-theme',
                        label: `স্টোর থিম (${LANDING_TEMPLATES.filter((t) => t.category === 'framex-theme').length})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setTemplateFilter(tab.id);
                        setTemplateGroupFilter('all');
                      }}
                      className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold border transition-colors cursor-pointer ${
                        templateFilter === tab.id
                          ? 'bg-[#003366] text-white border-[#003366]'
                          : 'bg-[#F8FAFC] text-[#003366] border-[#CBD5E1] hover:border-[#FD7F30]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {(() => {
                  const byCat =
                    templateFilter === 'all'
                      ? LANDING_TEMPLATES
                      : LANDING_TEMPLATES.filter((t) => t.category === templateFilter);
                  const groups = Array.from(new Set(byCat.map((t) => t.groupName)));
                  const displayed =
                    templateGroupFilter === 'all'
                      ? byCat
                      : byCat.filter((t) => t.groupName === templateGroupFilter);
                  return (
                    <>
                      {groups.length > 1 && (
                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setTemplateGroupFilter('all')}
                            className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold border cursor-pointer ${
                              templateGroupFilter === 'all'
                                ? 'bg-[#FD7F30] text-white border-[#FD7F30]'
                                : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#003366]'
                            }`}
                          >
                            সব ({byCat.length})
                          </button>
                          {groups.map((grp) => (
                            <button
                              key={grp}
                              type="button"
                              onClick={() => setTemplateGroupFilter(grp)}
                              className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold border cursor-pointer ${
                                templateGroupFilter === grp
                                  ? 'bg-[#FD7F30] text-white border-[#FD7F30]'
                                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#003366]'
                              }`}
                            >
                              {grp}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[340px] overflow-y-auto pr-1">
                        {displayed.map((tpl) => {
                          const isSelected = selectedTemplateId === tpl.id;
                          return (
                            <div
                              key={tpl.id}
                              onClick={() => {
                                setSelectedTemplateId(tpl.id);
                                setValidationError('');
                              }}
                              className={`group relative rounded-[8px] border-2 overflow-hidden cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-[#FD7F30] ring-2 ring-[#FD7F30]/25'
                                  : 'border-[#E2E8F0] hover:border-[#003366]'
                              }`}
                            >
                              <div className="h-20 bg-[#F9F9FB] overflow-hidden relative">
                                <img
                                  src={tpl.previewImage}
                                  alt={tpl.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover object-top"
                                />
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewModalTemplate(tpl.id);
                                  }}
                                  className="absolute top-1.5 right-1.5 bg-white/95 text-[#003366] p-1 rounded-[4px] border border-[#CBD5E1] cursor-pointer shadow-2xs"
                                  title="বড় করে দেখুন"
                                >
                                  <Eye className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="px-2.5 py-2 bg-white flex items-center justify-between gap-1.5">
                                <span className="text-xs font-bold text-[#003366] truncate">{tpl.name}</span>
                                <span
                                  className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/15"
                                  style={{ backgroundColor: tpl.primaryColor }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* 3. Product Core Info */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-4">
                <h2 className="font-bn-display text-base font-bold text-[#003366] pb-2 border-b border-dashed border-[#D6D6D6]">
                  ২. পণ্যের তথ্য ও বিবরণ
                </h2>

                <div className="space-y-1.5">
                  <label htmlFor="f-title" className="block text-xs font-bold text-[#003366]">
                    পণ্যের নাম *
                  </label>
                  <input
                    id="f-title"
                    type="text"
                    value={productTitle}
                    onChange={(e) => {
                      setProductTitle(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="যেমন: প্রিমিয়াম সুন্দরবনের অর্গানিক মধু"
                    className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-semibold text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="f-brand" className="block text-xs font-bold text-[#003366]">
                      ব্র্যান্ড / শপের নাম
                    </label>
                    <input
                      id="f-brand"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="যেমন: সুন্দরবন হানি"
                      className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="f-category" className="block text-xs font-bold text-[#003366]">
                      ক্যাটাগরি
                    </label>
                    <input
                      id="f-category"
                      type="text"
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                      placeholder="যেমন: অর্গানিক ফুড"
                      className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="f-intro" className="block text-xs font-bold text-[#003366]">
                      বিস্তারিত বিবরণ
                    </label>
                    <span className="text-[11px] font-semibold text-[#718096] tabular-nums">
                      {introWordCount} শব্দ
                    </span>
                  </div>
                  <textarea
                    id="f-intro"
                    rows={3}
                    value={benefitsIntroText}
                    onChange={(e) => setBenefitsIntroText(e.target.value)}
                    placeholder="আপনার পণ্য সম্পর্কে সংক্ষিপ্ত ও আকর্ষণীয় বিবরণ লিখুন..."
                    className="w-full p-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40 leading-relaxed"
                  />
                </div>
              </div>

              {/* 4. Pricing, Delivery & Payments */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[#D6D6D6]">
                  <h2 className="font-bn-display text-base font-bold text-[#003366]">
                    ৩. মূল্য, ডেলিভারি ও পেমেন্ট
                  </h2>
                  <div className="flex items-center gap-3 text-xs">
                    {discountPercent > 0 && (
                      <span className="font-bold text-[#FD7F30] tabular-nums">
                        {discountPercent}% ছাড় (সাশ্রয় ৳{savingsAmount})
                      </span>
                    )}
                    <label className="inline-flex items-center gap-1.5 font-bold text-[#003366] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={applyOffer}
                        onChange={(e) => setApplyOffer(e.target.checked)}
                        className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                      />
                      <span>অফার প্রযোজ্য</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label htmlFor="f-reg-price" className="block text-xs font-bold text-[#003366]">
                      নিয়মিত দাম (৳)
                    </label>
                    <input
                      id="f-reg-price"
                      type="number"
                      value={regularPrice}
                      onChange={(e) => setRegularPrice(e.target.value)}
                      placeholder="1200"
                      className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="f-offer-price" className="block text-xs font-bold text-[#FD7F30]">
                      অফার দাম (৳)
                    </label>
                    <input
                      id="f-offer-price"
                      type="number"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      disabled={!applyOffer}
                      placeholder="890"
                      className="w-full h-[43px] px-3.5 bg-white border-2 border-[#FD7F30] rounded-[5px] text-sm font-bold tabular-nums text-black disabled:opacity-45 disabled:border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="f-dhaka" className="block text-xs font-bold text-[#003366]">
                      ঢাকার ভিতরে চার্জ (৳)
                    </label>
                    <input
                      id="f-dhaka"
                      type="number"
                      value={insideDhakaCharge}
                      onChange={(e) => setInsideDhakaCharge(e.target.value)}
                      placeholder="60"
                      className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="f-outside" className="block text-xs font-bold text-[#003366]">
                      ঢাকার বাইরে চার্জ (৳)
                    </label>
                    <input
                      id="f-outside"
                      type="number"
                      value={outsideDhakaCharge}
                      onChange={(e) => setOutsideDhakaCharge(e.target.value)}
                      placeholder="120"
                      className="w-full h-[43px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {[
                    { key: 'cod' as const, label: 'Cash on Delivery' },
                    { key: 'bkash' as const, label: 'bKash' },
                    { key: 'nagad' as const, label: 'Nagad' },
                  ].map((pm) => {
                    const checked = paymentMethods[pm.key];
                    return (
                      <label
                        key={pm.key}
                        className={`flex items-center justify-start sm:justify-center gap-2 px-3 py-2.5 rounded-[5px] border-2 text-xs font-bold cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#FFF7F2] border-[#FD7F30] text-[#003366]'
                            : 'bg-[#F9F9FB] border-[#CBD5E1] text-[#4A5568] hover:border-[#003366]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setPaymentMethods({ ...paymentMethods, [pm.key]: e.target.checked })
                          }
                          className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer shrink-0"
                        />
                        <span className="truncate">{pm.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 5. Product Photos */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[#D6D6D6]">
                  <h2 className="font-bn-display text-base font-bold text-[#003366] tabular-nums">
                    ৪. পণ্যের ছবি ({productImages.length}/8)
                  </h2>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isFetchingPexels}
                      onClick={() =>
                        fetchPexelsProductPhotos({ autoAttachCount: productImages.length === 0 ? 2 : 0 })
                      }
                      className="px-3 py-1.5 rounded-[5px] bg-[#FD7F30] hover:bg-[#003366] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                    >
                      {isFetchingPexels ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>খুঁজছে...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>AI ছবি</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-[5px] border border-[#003366] bg-white hover:bg-[#003366] text-xs font-bold text-[#003366] hover:text-white inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>আপলোড</span>
                    </button>
                  </div>
                </div>

                {pexelsError && (
                  <div className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-300 px-3 py-2 rounded-[5px]">
                    {pexelsError}
                  </div>
                )}

                {pexelsResults.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#4A5568]">
                      <span>HD Photos · {pexelsQueryUsed || 'Product'}</span>
                      <span className="font-semibold text-[#003366]">ক্লিক করে যোগ বা বাদ দিন</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {pexelsResults.map((photo) => {
                        const isPicked = productImages.includes(photo.url);
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => {
                              setProductImages((prev) =>
                                prev.includes(photo.url)
                                  ? prev.filter((u) => u !== photo.url)
                                  : [...prev, photo.url].slice(0, 8)
                              );
                            }}
                            className={`relative aspect-[4/3] rounded-[6px] overflow-hidden border-2 transition-all cursor-pointer ${
                              isPicked
                                ? 'border-[#FD7F30] ring-2 ring-[#FD7F30]/30'
                                : 'border-[#CBD5E1] hover:border-[#003366]'
                            }`}
                          >
                            <img
                              src={photo.thumbUrl}
                              alt={photo.alt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span
                              className={`absolute bottom-1 right-1 px-1.5 py-0.5 rounded-[3px] text-[10px] font-bold ${
                                isPicked ? 'bg-[#FD7F30] text-white' : 'bg-[#003366]/85 text-white'
                              }`}
                            >
                              {isPicked ? '✓ যুক্ত' : '+ নিন'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  multiple
                  accept="image/*"
                  className="hidden"
                />

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingImage(true);
                  }}
                  onDragLeave={() => setIsDraggingImage(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingImage(false);
                    if (e.dataTransfer.files?.length) {
                      processImageFiles(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-[8px] p-4 text-center cursor-pointer transition-colors ${
                    isDraggingImage
                      ? 'border-[#FD7F30] bg-[#FD7F30]/10'
                      : 'border-[#003366]/45 bg-[#F9F9FB] hover:border-[#FD7F30]'
                  }`}
                >
                  <ImageIcon className="w-6 h-6 text-[#003366] mx-auto mb-1" />
                  <p className="text-xs font-bold text-[#003366]">
                    ক্লিক বা ড্র্যাগ করে পণ্যের ছবি আপলোড করুন
                  </p>
                </div>

                {productImages.length > 0 && (
                  <div className="grid grid-cols-4 gap-2.5">
                    {productImages.map((img, i) => (
                      <div
                        key={i}
                        className={`relative aspect-square rounded-[6px] overflow-hidden border-2 bg-white ${
                          i === 0 ? 'border-[#FD7F30]' : 'border-[#CBD5E1]'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Product ${i + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        {i > 0 && (
                          <button
                            type="button"
                            onClick={() => makePrimaryImage(i)}
                            className="absolute bottom-1 left-1 bg-[#003366] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] cursor-pointer"
                          >
                            Main
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          className="absolute top-1 right-1 bg-black/75 hover:bg-rose-600 text-white rounded-full p-1 cursor-pointer transition-colors"
                          aria-label="Remove image"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 6. Key Benefits, Hotline & Section Controls */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-4">
                <h2 className="font-bn-display text-base font-bold text-[#003366] pb-2 border-b border-dashed border-[#D6D6D6]">
                  ৫. সুবিধাসমূহ, হটলাইন ও সেকশন অপশন
                </h2>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#003366]">
                    পণ্যের মূল সুবিধাসমূহ (Key Benefits)
                  </label>
                  {benefitRows.map((rowVal, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={rowVal}
                        onChange={(e) => {
                          const updated = [...benefitRows];
                          updated[idx] = e.target.value;
                          setBenefitRows(updated);
                        }}
                        placeholder={`পয়েন্ট ${idx + 1} (যেমন: ১০০% খাঁটি ও স্বাস্থ্যসম্মত)`}
                        className="w-full min-w-0 flex-1 h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                      />
                      {benefitRows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setBenefitRows(benefitRows.filter((_, i) => i !== idx))}
                          className="p-2 text-[#4A5568] hover:text-rose-600 bg-[#F9F9FB] border border-[#CBD5E1] rounded-[5px] cursor-pointer"
                          aria-label="Remove point"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setBenefitRows([...benefitRows, ''])}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#FD7F30] hover:text-[#003366] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>আরও পয়েন্ট যোগ করুন</span>
                  </button>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#EDF2F7]">
                  <label htmlFor="f-whatsapp" className="block text-xs font-bold text-[#003366]">
                    হটলাইন / WhatsApp নম্বর
                  </label>
                  <input
                    id="f-whatsapp"
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="01800000000"
                    className="w-full h-[42px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-mono text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#EDF2F7]">
                  <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] border border-[#E2E8F0] bg-[#F9F9FB] cursor-pointer text-xs font-bold text-[#003366]">
                    <span>কাস্টমার রিভিউ</span>
                    <input
                      type="checkbox"
                      checked={showReviewsSection}
                      onChange={(e) => setShowReviewsSection(e.target.checked)}
                      className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] border border-[#E2E8F0] bg-[#F9F9FB] cursor-pointer text-xs font-bold text-[#003366]">
                    <span>প্যাকেজ বক্স</span>
                    <input
                      type="checkbox"
                      checked={showPackagesSection}
                      onChange={(e) => setShowPackagesSection(e.target.checked)}
                      className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] border border-[#E2E8F0] bg-[#F9F9FB] cursor-pointer text-xs font-bold text-[#003366]">
                    <span>অর্ডার ফর্ম</span>
                    <input
                      type="checkbox"
                      checked={showCheckoutSection}
                      onChange={(e) => setShowCheckoutSection(e.target.checked)}
                      className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* 7. Collapsible Extra Options (Matching HomePage FAQ Accordion Style) */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setShowMoreOptions((v) => !v)}
                  className={`w-full bg-white border border-[#EAEAEA] rounded-[10px] overflow-hidden flex items-center justify-between text-left transition-colors cursor-pointer ${
                    showMoreOptions ? 'text-[#FD7F30]' : 'text-black hover:text-[#003366]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-12 self-stretch bg-[#242424] text-[#EDEDED] flex items-center justify-center py-3 shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </span>
                    <span className="py-3 pr-2 text-sm font-semibold">
                      অতিরিক্ত কাস্টমাইজেশন (স্লোগান, বাটন লেখা, কাউন্টডাউন, লিংক)
                    </span>
                  </div>
                  <span className="pr-4 text-[#333333] shrink-0">
                    {showMoreOptions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {showMoreOptions && (
                  <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="f-tag" className="block text-xs font-bold text-[#003366]">
                          হিরো ব্যাজ / স্লোগান
                        </label>
                        <input
                          id="f-tag"
                          type="text"
                          value={heroBadgeTag}
                          onChange={(e) => setHeroBadgeTag(e.target.value)}
                          placeholder="১০০% খাঁটি ও অরিজিনাল"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-unit" className="block text-xs font-bold text-[#003366]">
                          পণ্যের একক (Unit)
                        </label>
                        <input
                          id="f-unit"
                          type="text"
                          value={unitLabel}
                          onChange={(e) => setUnitLabel(e.target.value)}
                          placeholder="কেজি / পিস"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-pkg-summary" className="block text-xs font-bold text-[#003366]">
                          অফার হাইলাইট টেক্সট
                        </label>
                        <input
                          id="f-pkg-summary"
                          type="text"
                          value={packageSummaryText}
                          onChange={(e) => setPackageSummaryText(e.target.value)}
                          placeholder="১ কেজি — ৳৮৯০"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-cta" className="block text-xs font-bold text-[#003366]">
                          অর্ডার বাটনের লেখা
                        </label>
                        <input
                          id="f-cta"
                          type="text"
                          value={ctaButtonText}
                          onChange={(e) => setCtaButtonText(e.target.value)}
                          placeholder="অর্ডার করতে ক্লিক করুন"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-ben-head" className="block text-xs font-bold text-[#003366]">
                          সুবিধা সেকশন শিরোনাম
                        </label>
                        <input
                          id="f-ben-head"
                          type="text"
                          value={benefitsHeading}
                          onChange={(e) => setBenefitsHeading(e.target.value)}
                          placeholder="এই পণ্যটি কেন নেবেন?"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-slug" className="block text-xs font-bold text-[#003366]">
                          কাস্টম URL স্লাগ
                        </label>
                        <input
                          id="f-slug"
                          type="text"
                          value={customSlug}
                          onChange={(e) => setCustomSlug(e.target.value)}
                          placeholder="premium-honey"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm font-mono text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-cd-days" className="block text-xs font-bold text-[#003366]">
                          কাউন্টডাউন দিন
                        </label>
                        <input
                          id="f-cd-days"
                          type="number"
                          min={0}
                          value={countdownDays}
                          onChange={(e) => setCountdownDays(e.target.value)}
                          placeholder="0"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-cd-hours" className="block text-xs font-bold text-[#003366]">
                          কাউন্টডাউন ঘণ্টা
                        </label>
                        <input
                          id="f-cd-hours"
                          type="number"
                          min={0}
                          max={23}
                          value={countdownHours}
                          onChange={(e) => setCountdownHours(e.target.value)}
                          placeholder="11"
                          className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="f-checkout-heading" className="block text-xs font-bold text-[#003366]">
                        চেকআউট ফর্ম শিরোনাম
                      </label>
                      <input
                        id="f-checkout-heading"
                        type="text"
                        value={checkoutHeading}
                        onChange={(e) => setCheckoutHeading(e.target.value)}
                        placeholder="অর্ডার করতে নিচের ফর্মটি পূরণ করুন"
                        className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Clean Submit Footer inside Form Column */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="flex-1 py-3 px-5 bg-[#FD7F30] hover:bg-[#003366] text-white text-sm sm:text-base font-bold rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>লাইভ পেজ তৈরি করুন</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadSingleHtmlFile(currentLandingData)}
                  className="py-3 px-5 border-2 border-[#003366] bg-white hover:bg-[#003366] text-[#003366] hover:text-white text-sm font-bold rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>HTML ডাউনলোড</span>
                </button>
              </div>
            </div>

            {/* RIGHT: STICKY LIVE STOREFRONT PREVIEW */}
            <div
              className={`lg:col-span-6 min-w-0 lg:sticky lg:top-20 ${
                mobileShowPreview ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="bg-white border-2 border-[#003366] rounded-[10px] overflow-hidden shadow-md flex flex-col">
                <div className="px-3 sm:px-4 py-2.5 bg-[#003366] border-b border-[#002244] flex flex-wrap items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-display text-xs font-bold text-white whitespace-nowrap">
                      Live Preview
                    </span>
                    <select
                      aria-label="Switch Template"
                      value={selectedTemplateId}
                      onChange={(e) => setSelectedTemplateId(e.target.value as LandingTemplateId)}
                      className="text-xs font-bold text-[#003366] bg-white border border-[#CBD5E1] rounded-[4px] px-2 py-1 focus:outline-none cursor-pointer truncate max-w-[140px] sm:max-w-[190px]"
                    >
                      {LANDING_TEMPLATES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1 p-0.5 bg-[#002244] border border-white/15 rounded-[4px] shrink-0">
                    <button
                      type="button"
                      onClick={() => setStudioPreviewDevice('desktop')}
                      className={`p-1.5 rounded-[3px] transition-colors cursor-pointer ${
                        studioPreviewDevice === 'desktop'
                          ? 'bg-[#FD7F30] text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                      title="Desktop View"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudioPreviewDevice('mobile')}
                      className={`p-1.5 rounded-[3px] transition-colors cursor-pointer ${
                        studioPreviewDevice === 'mobile'
                          ? 'bg-[#FD7F30] text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                      title="Mobile View"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div
                  ref={previewViewportRef}
                  className={`h-[calc(100vh-150px)] min-h-[520px] overflow-y-auto overflow-x-hidden ${
                    studioPreviewDevice === 'mobile' ? 'bg-[#E2E8F0] py-6 px-3' : 'bg-white'
                  }`}
                >
                  <div
                    className={
                      studioPreviewDevice === 'mobile'
                        ? 'max-w-[390px] mx-auto bg-white rounded-[32px] border-4 border-[#0F172A] overflow-hidden shadow-xl'
                        : 'w-full'
                    }
                    style={
                      studioPreviewDevice === 'desktop' && previewViewportWidth > 0 && previewViewportWidth < 980
                        ? {
                            width: '980px',
                            zoom: previewViewportWidth / 980,
                          }
                        : undefined
                    }
                  >
                    <GeneratedEcommerceLandingPage
                      data={currentLandingData}
                      onPlaceOrder={handleAddNewOrder}
                      isMobilePreview={studioPreviewDevice === 'mobile'}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Template Full Zoom Modal */}
      {previewModalTemplate && (
        <div
          onClick={() => setPreviewModalTemplate(null)}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-[#003366] text-[#003366] rounded-[10px] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 bg-[#003366] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-white truncate">
                  {getTemplateMeta(previewModalTemplate).name}
                </h3>
                <p className="text-xs text-[#FFB53F] truncate">
                  {getTemplateMeta(previewModalTemplate).englishName}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplateId(previewModalTemplate);
                    setPreviewModalTemplate(null);
                  }}
                  className="bg-[#FD7F30] hover:bg-white hover:text-[#003366] text-white text-xs font-bold px-3.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  এই ডিজাইন নিন
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewModalTemplate(null)}
                  className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4">
              <img
                src={getTemplateMeta(previewModalTemplate).previewImage}
                alt={getTemplateMeta(previewModalTemplate).name}
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-lg shadow"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
