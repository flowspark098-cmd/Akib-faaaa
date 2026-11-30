import JSZip from 'jszip';
import { LandingPageData } from '../components/GeneratedEcommerceLandingPage';
import { LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import { getNicheCopyPack } from '../data/nicheCopyPacks';
import { EMBEDDED_DATES_IMAGE_1, EMBEDDED_DATES_IMAGE_2 } from '../assets/embeddedDatesImages';

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTemplateExportColors(templateId: LandingTemplateId) {
  if (templateId.startsWith('fx-')) {
    const meta = getTemplateMeta(templateId);
    const isDark = Boolean(meta.darkMode);
    return {
      border: meta.primaryColor,
      accent: meta.primaryColor,
      cta: meta.ctaColor,
      pageBg: meta.pageBg || (isDark ? '#0F0F10' : '#FAF7F2'),
      softBg: isDark ? '#18181B' : '#F4F1EA',
      footerBg: meta.topBarBg || meta.accentColor || '#1C1917',
      footerText: '#F5F5F4',
    };
  }

  switch (templateId) {
    case 'spotlight-dark':
      return {
        border: '#EE4D2D',
        accent: '#16304B',
        cta: '#EE4D2D',
        pageBg: '#FFFFFF',
        softBg: '#F8FAFC',
        footerBg: '#0a0a0a',
        footerText: '#d4d4d4',
      };
    case 'emerald-split':
      return {
        border: '#008E48',
        accent: '#008E48',
        cta: '#008E48',
        pageBg: '#FFFFFF',
        softBg: '#F2FBF5',
        footerBg: '#00592D',
        footerText: '#ecfdf5',
      };
    case 'leaf-curved':
      return {
        border: '#4B9B16',
        accent: '#4B9B16',
        cta: '#4B9B16',
        pageBg: '#FFFFFF',
        softBg: '#F5FAEE',
        footerBg: '#000000',
        footerText: '#d4d4d4',
      };
    case 'emerald-pro':
      return {
        border: '#008E48',
        accent: '#008E48',
        cta: '#DC2626',
        pageBg: '#FFFFFF',
        softBg: '#F2FBF5',
        footerBg: '#00592D',
        footerText: '#ecfdf5',
      };
    case 'classic-green':
      return {
        border: '#00A651',
        accent: '#00A651',
        cta: '#E50914',
        pageBg: '#FFFFFF',
        softBg: '#F2FBF6',
        footerBg: '#0a0a0a',
        footerText: '#d4d4d4',
      };
    case 'royal-maroon':
    default:
      return {
        border: '#5B1126',
        accent: '#5B1126',
        cta: '#E11D48',
        pageBg: '#FFFFFF',
        softBg: '#FBF6F4',
        footerBg: '#000000',
        footerText: '#d4d4d4',
      };
  }
}

export function generateFullLandingPageHtml(data: LandingPageData): string {
  const templateId: LandingTemplateId = data.templateId || 'emerald-split';
  const colors = getTemplateExportColors(templateId);

  const showReviews = data.sections?.showReviews ?? false;
  const showPackages = data.sections?.showPackages ?? false;
  const showCheckout = data.sections?.showCheckout ?? true;

  const templateMeta = getTemplateMeta(templateId);
  const nicheCopy = getNicheCopyPack(templateMeta.nicheKey);

  const rawTitle = (data.productTitle || '').trim();
  const isGenericTitle =
    !rawTitle || rawTitle === 'আপনার পণ্য' || rawTitle === 'আপনার প্রিমিয়াম পণ্য';
  const title = !isGenericTitle
    ? rawTitle
    : templateMeta.defaultSample?.productTitle || 'আপনার প্রিমিয়াম পণ্য';
  const heroHeadline = !isGenericTitle
    ? rawTitle
    : nicheCopy.heroHeadline || title;
  const brandName = (data.brandName || '').trim() || templateMeta.defaultSample?.brandName || 'TRUSTED BD STORE';
  const heroBadgeTag = (data.heroBadgeTag || '').trim() || data.productCategory || nicheCopy.heroKicker;
  const unitLabel = (data.unitLabel || '').trim() || templateMeta.defaultSample?.unitLabel || 'পিস';

  const applyOffer = data.applyOffer !== false;
  const regularPrice = data.regularPrice || 1200;
  const unitPrice = applyOffer ? data.offerPrice || 900 : regularPrice;
  const discountPercent =
    applyOffer && regularPrice > unitPrice
      ? Math.round(((regularPrice - unitPrice) / regularPrice) * 100)
      : 0;
  const insideCharge = data.insideDhakaCharge ?? 60;
  const outsideCharge = data.outsideDhakaCharge ?? 120;

  const packageSummaryText =
    (data.packageSummaryText || '').trim() || `১ ${unitLabel} ${title} — মাত্র ৳${unitPrice} টাকা`;
  const ctaButtonText = (data.ctaButtonText || '').trim() || 'অর্ডার করতে ক্লিক করুন';
  const benefitsHeading =
    (data.benefitsHeading || '').trim() ||
    nicheCopy.storyTitle ||
    nicheCopy.benefitsHeading;
  const benefitsIntroText =
    (data.benefitsIntroText || '').trim() || nicheCopy.benefitsIntro;
  const heroHookText = (() => {
    const rawIntro = (data.benefitsIntroText || '').trim();
    if (!rawIntro) return nicheCopy.heroHook;
    const cleaned = rawIntro.replace(/\s+/g, ' ').trim();
    const firstSentence = (cleaned.match(/^[^।.!?]+[।.!?]?/)?.[0] || cleaned).trim();
    if (firstSentence.length <= 105) return firstSentence;
    const clipped = firstSentence.slice(0, 102);
    const lastSpace = clipped.lastIndexOf(' ');
    return `${(lastSpace > 45 ? clipped.slice(0, lastSpace) : clipped).trim()}...`;
  })();
  const whyChooseHeading = (data.whyChooseHeading || '').trim() || 'আমাদের কাছ থেকে কেন কিনবেন?';
  const checkoutHeading =
    (data.checkoutHeading || '').trim() || 'নিচের ফর্মে অর্ডার কনফার্ম করুন';
  const whatsappNumber = (data.whatsappNumber || '').trim() || '01869721691';
  const cleanWaDigits = whatsappNumber.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanWaDigits.startsWith('0') ? `88${cleanWaDigits}` : cleanWaDigits}`;
  const daysStart = data.countdownDays ?? 0;
  const hoursStart = data.countdownHours ?? 11;

  const parsedBenefits = (data.keyBenefits || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const benefitsList =
    parsedBenefits.length > 0
      ? parsedBenefits
      : nicheCopy.benefits.map((b) => `${b.title} ${b.desc}`);

  const parsedWhyChoose = (data.whyChoosePoints || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

  const whyChooseList =
    parsedWhyChoose.length > 0
      ? parsedWhyChoose
      : nicheCopy.storeTrustItems.map((it) => `${it.title} — ${it.desc}`);

  const resolveImg = (raw: string | undefined, fallbackEmbedded: string) => {
    if (!raw) return fallbackEmbedded;
    if (raw.startsWith('data:')) return raw;
    if (raw.startsWith('/src/assets/')) return fallbackEmbedded;
    if (typeof window !== 'undefined' && raw.startsWith('/')) {
      return `${window.location.origin}${raw}`;
    }
    return raw;
  };

  const rawImgs = (data.productImages || []).filter(Boolean);
  const img1 = resolveImg(rawImgs[0], EMBEDDED_DATES_IMAGE_1);
  const img2 = resolveImg(rawImgs[1] || rawImgs[0], EMBEDDED_DATES_IMAGE_2);
  const galleryUrls =
    rawImgs.length >= 2
      ? rawImgs
          .slice(0, 5)
          .map((u, idx) => resolveImg(u, idx % 2 === 0 ? EMBEDDED_DATES_IMAGE_1 : EMBEDDED_DATES_IMAGE_2))
      : rawImgs.length === 1
      ? [img1, img1]
      : [img1, img2];

  const thumbsHtml = (borderAccent: string) =>
    galleryUrls.length > 1
      ? `<div class="thumb-row">
          ${galleryUrls
            .map(
              (u, idx) =>
                `<button type="button" onclick="selectGalleryImg(${idx}, '${borderAccent}')" class="thumb-btn" style="border-color:${idx === 0 ? borderAccent : '#e5e7eb'};"><img src="${u}" alt=""></button>`
            )
            .join('')}
        </div>`
      : '';

  const orderPrefix =
    (data.customSlug || 'ORD')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 4)
      .toUpperCase() || 'ORD';

  const enabledPayments = data.paymentMethods || { bkash: true, nagad: true, cod: true };

  const reviewsList = [
    {
      name: 'মাহমুদুল হাসান',
      city: 'ঢাকা',
      tag: 'ভেরিফায়েড ক্রেতা',
      quote: `${title} ব্যবহার করে সত্যিই দারুণ অভিজ্ঞতা পেয়েছি। প্যাকেজিং বেশ প্রিমিয়াম ছিল এবং ঠিক সময়ে হাতে পেয়েছি।`,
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
      quote: `${title} আসলেই মানসম্মত। কাস্টমার কেয়ার থেকে কল করে কনফার্ম করেছে, খুবই পেশাদার সার্ভিস।`,
    },
  ];

  // OPTIONAL SECTION 1: Reviews
  const optionalReviewsDarkHtml = (bgColor: string) =>
    showReviews
      ? `
      <section class="sec-pad" style="background:${bgColor};color:#fff;">
        <div class="wrap-4xl center">
          <h3 class="sec-h2" style="color:#fff;">সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা</h3>
          <p class="sec-sub" style="color:rgba(255,255,255,0.85);">হাজার হাজার কাস্টমার আমাদের পণ্য ব্যবহার করে সন্তুষ্টি প্রকাশ করেছেন</p>
          <div class="grid-reviews" style="text-align:left;margin-top:24px;">
            ${reviewsList
              .map(
                (rev, idx) => `
              <div style="background:#0a0a0a;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.25);display:flex;flex-direction:column;justify-content:space-between;">
                <div style="position:relative;aspect-ratio:16/9;width:100%;overflow:hidden;background:#171717;">
                  <img src="${idx % 2 === 0 ? img1 : img2}" alt="" style="width:100%;height:100%;object-fit:cover;opacity:0.55;display:block;">
                  <div style="position:absolute;top:8px;left:8px;font-size:11px;font-weight:700;color:#fff;background:rgba(0,0,0,0.65);padding:2px 8px;border-radius:4px;">${escapeHtml(rev.city)} · ${escapeHtml(rev.tag)}</div>
                </div>
                <div style="padding:14px;display:flex;flex-direction:column;justify-content:space-between;flex:1;gap:8px;">
                  <p style="font-size:12px;color:#f5f5f5;line-height:1.6;">“${escapeHtml(rev.quote)}”</p>
                  <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;padding-top:8px;border-top:1px solid rgba(255,255,255,0.1);">
                    <span>— ${escapeHtml(rev.name)}</span>
                    <span style="color:#fcd34d;">★★★★★</span>
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </section>`
      : '';

  const optionalReviewsLightHtml = showReviews
    ? `
    <section class="sec-pad" style="background:#fff;border-top:1px solid #f1f5f9;">
      <div class="wrap-4xl center">
        <h2 class="sec-h2" style="color:#171717;">সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা</h2>
        <p class="sec-sub" style="color:#525252;">সারাদেশের সন্তুষ্ট ক্রেতাদের বাস্তব অভিজ্ঞতা</p>
        <div class="grid-reviews" style="text-align:left;margin-top:24px;">
          ${reviewsList
            .map(
              (rev) => `
            <div style="background:#fafafa;border:1px solid #e5e5e5;border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;margin-bottom:8px;">
                  <span style="color:#fbbf24;font-weight:700;">★★★★★</span>
                  <span style="color:${colors.accent};font-weight:600;">${escapeHtml(rev.tag)}</span>
                </div>
                <p style="font-size:12px;color:#404040;line-height:1.6;">“${escapeHtml(rev.quote)}”</p>
              </div>
              <div style="margin-top:12px;padding-top:10px;border-top:1px solid #e5e5e5;font-size:12px;font-weight:700;color:#171717;">— ${escapeHtml(rev.name)}, ${escapeHtml(rev.city)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>`
    : '';

  // OPTIONAL SECTION 2: Packages
  const optionalPackagesHtml = showPackages
    ? `
    <section class="sec-pad" style="background:${colors.softBg};">
      <div class="wrap-4xl center">
        <h2 class="sec-h2" style="color:#111827;">আপনার পছন্দের প্যাকেজটি বেছে নিন</h2>
        <p class="sec-sub" style="color:#4b5563;">যেকোনো প্যাকেজে ক্লিক করলেই পরিমাণ সেট হয়ে যাবে</p>
        <div class="grid-packages" style="text-align:left;margin-top:24px;">
          ${[
            { qty: 1, name: `১ ${unitLabel} স্ট্যান্ডার্ড প্যাক`, tag: 'রেগুলার অফার', desc: `১ ${unitLabel} ${title} + প্রিমিয়াম প্যাকেজিং`, price: unitPrice, old: regularPrice, popular: false },
            { qty: 2, name: `২ ${unitLabel} জনপ্রিয় কম্বো`, tag: 'সবচেয়ে বেশি বিক্রিত', desc: `২ ${unitLabel} ${title} + প্রায়োরিটি ফাস্ট ডেলিভারি`, price: unitPrice * 2, old: regularPrice * 2, popular: true },
            { qty: 3, name: `৩ ${unitLabel} ফ্যামিলি প্যাক`, tag: 'সর্বোচ্চ সাশ্রয়ী', desc: `৩ ${unitLabel} ${title} + গিফট-রেডি সুরক্ষিত বক্স`, price: unitPrice * 3, old: regularPrice * 3, popular: false },
          ]
            .map(
              (p) => `
            <div style="background:#fff;border:2px solid ${p.popular ? colors.accent : '#e5e7eb'};border-radius:16px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:8px;">
                  <span style="color:${colors.accent};">${p.tag}</span>
                  ${discountPercent > 0 ? `<span style="color:#e11d48;">-${discountPercent}% ছাড়</span>` : ''}
                </div>
                <h3 style="font-size:16px;font-weight:700;color:#171717;margin-bottom:6px;">${escapeHtml(p.name)}</h3>
                <p style="font-size:12px;color:#525252;line-height:1.55;margin-bottom:12px;">${escapeHtml(p.desc)}</p>
                <div style="display:flex;align-items:baseline;gap:8px;font-variant-numeric:tabular-nums;">
                  <span style="font-size:24px;font-weight:700;color:${colors.accent};">৳${p.price}</span>
                  ${applyOffer && p.old > p.price ? `<span style="font-size:12px;text-decoration:line-through;color:#a3a3a3;font-weight:700;">৳${p.old}</span>` : ''}
                </div>
              </div>
              <button type="button" onclick="selectPackageAndScroll(${p.qty})" class="btn-main" style="width:100%;margin-top:18px;background:${colors.cta};color:#fff;font-size:12px;padding:10px 16px;">📦 এই প্যাকেজটি নিন</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>`
    : '';

  let bodySectionsHtml = '';

  if (templateId === 'spotlight-dark') {
    bodySectionsHtml = `
      <section style="position:relative;background:#171717;color:#fff;padding:88px 16px;text-align:center;overflow:hidden;">
        <img class="main-gallery-img" src="${img1}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.35;">
        <div style="position:relative;z-index:2;max-width:680px;margin:0 auto;">
          <h1 class="hero-h1" style="color:#fff;margin-bottom:16px;">${escapeHtml(heroHeadline)}</h1>
          <p class="hero-sub" style="color:#e5e7eb;font-weight:600;margin-bottom:22px;">${escapeHtml(packageSummaryText)}</p>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="wrap-4xl sec-pad center">
        <div style="background:#F7D02C;color:#111;font-weight:700;font-size:15px;padding:14px 22px;border-radius:8px;margin-bottom:16px;line-height:1.6;">${escapeHtml(benefitsIntroText)}</div>
        <p style="color:#EE4D2D;font-weight:700;font-size:13px;margin-bottom:22px;">${escapeHtml(heroBadgeTag)}</p>
        <div style="max-width:640px;margin:0 auto 24px auto;border:1px solid #e5e7eb;border-radius:16px;padding:10px;background:#f9fafb;">
          <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;display:block;" alt="">
          ${thumbsHtml('#EE4D2D')}
        </div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
      </div>
      ${optionalReviewsLightHtml}
      <section class="sec-pad" style="position:relative;background:#171717;color:#fff;text-align:center;overflow:hidden;">
        <img src="${img2}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.2;">
        <div style="position:relative;z-index:2;max-width:680px;margin:0 auto;">
          <h2 class="sec-h2" style="color:#fff;margin-bottom:22px;">${escapeHtml(benefitsHeading)}</h2>
          <div style="text-align:left;max-width:560px;margin:0 auto 26px auto;">
            ${benefitsList.map((b) => `<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:11px;font-size:15px;font-weight:500;"><span style="color:#F7D02C;font-weight:700;">•</span><span>${escapeHtml(b)}</span></div>`).join('')}
          </div>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="wrap-3xl sec-pad center">
        <div style="border:2px solid #e5e7eb;border-radius:16px;padding:8px;margin-bottom:24px;background:#fff;"><img src="${img2}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;display:block;" alt=""></div>
        <div style="background:#16304B;color:#fff;border-radius:12px;padding:24px;text-align:left;margin-bottom:24px;">
          <h3 style="color:#F7D02C;text-align:center;font-weight:700;font-size:18px;margin-bottom:14px;">${escapeHtml(whyChooseHeading)}</h3>
          ${whyChooseList.map((w) => `<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:9px;font-size:14px;line-height:1.55;"><span style="color:#F7D02C;">✓</span><span>${escapeHtml(w)}</span></div>`).join('')}
        </div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#EE4D2D;color:#fff;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
      </div>
      ${optionalPackagesHtml}
      <section id="hotline-target" style="background:#000;color:#fff;padding:44px 16px;text-align:center;font-variant-numeric:tabular-nums;">
        ${applyOffer ? `<div style="font-size:20px;font-weight:700;">রেগুলার প্রাইস <s style="color:#ef4444;">${regularPrice}</s> টাকা</div>` : ''}
        <div style="font-size:32px;font-weight:700;margin:8px 0;">${applyOffer ? 'অফার প্রাইস' : 'মূল্য'} <span style="color:#F7D02C;">${unitPrice}/=</span> টাকা</div>
        <div style="font-size:13px;color:#d4d4d4;">(সীমিত সময়ের জন্য)</div>
        <div style="font-size:13px;color:#a3a3a3;margin-top:6px;">${escapeHtml(packageSummaryText)} · হটলাইন: ${escapeHtml(whatsappNumber)}</div>
      </section>
    `;
  } else if (templateId === 'emerald-split' || templateId === 'emerald-pro') {
    const isPro = templateId === 'emerald-pro';
    const ctaBg = isPro ? '#DC2626' : '#008E48';
    bodySectionsHtml = `
      <div style="background:#fff;border-bottom:1px solid #e5e7eb;padding:10px 14px;">
        <div class="wrap-4xl" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#DC2626;color:#fff;padding:8px 16px;font-size:12px;border-radius:6px;white-space:nowrap;">${escapeHtml(ctaButtonText)} ✚</button>
          <div style="display:flex;align-items:center;gap:12px;font-family:monospace;color:#171717;font-variant-numeric:tabular-nums;">
            <div style="text-align:center;line-height:1;"><div id="days-val" style="font-size:15px;font-weight:700;">0${daysStart}</div><div style="font-size:9px;color:#737373;font-weight:700;margin-top:2px;">DAYS</div></div>
            <div style="text-align:center;line-height:1;"><div id="hours-val" style="font-size:15px;font-weight:700;">${String(hoursStart).padStart(2, '0')}</div><div style="font-size:9px;color:#737373;font-weight:700;margin-top:2px;">HRS</div></div>
            <div style="text-align:center;line-height:1;"><div id="mins-val" style="font-size:15px;font-weight:700;">57</div><div style="font-size:9px;color:#737373;font-weight:700;margin-top:2px;">MINS</div></div>
            <div style="text-align:center;line-height:1;"><div id="secs-val" style="font-size:15px;font-weight:700;">52</div><div style="font-size:9px;color:#737373;font-weight:700;margin-top:2px;">SECS</div></div>
          </div>
        </div>
      </div>
      <section class="sec-pad" style="background:linear-gradient(180deg,#008E48,#00773C);color:#fff;text-align:center;">
        <div class="wrap-3xl">
          <h1 class="hero-h1" style="color:#fff;margin-bottom:10px;">${escapeHtml(heroHeadline)}</h1>
          <p class="hero-sub" style="color:#ecfdf5;margin:0 auto 20px auto;max-width:560px;">${escapeHtml(heroHookText)}</p>
          <div style="background:linear-gradient(135deg,#F1FBF5,#D1F0DD);color:#111;border-radius:16px;padding:24px;margin-bottom:24px;border:1px solid rgba(255,255,255,0.7);box-shadow:0 10px 25px rgba(0,0,0,0.12);">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#008E48;margin-bottom:10px;gap:8px;">
              <span>${escapeHtml(brandName)}</span>
              <span>${escapeHtml(heroBadgeTag)}</span>
            </div>
            <h2 class="sec-h2" style="color:#171717;margin-bottom:20px;">${escapeHtml(benefitsHeading)}</h2>
            <div class="split-12-sm">
              <div class="col-7" style="border:1px solid rgba(0,142,72,0.45);background:rgba(255,255,255,0.95);border-radius:12px;padding:18px;text-align:left;">
                ${benefitsList.slice(0, 6).map((b) => `<div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;font-weight:700;margin-bottom:10px;line-height:1.45;"><span style="width:16px;height:16px;border-radius:999px;background:#008E48;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:10px;margin-top:2px;">✓</span><span>${escapeHtml(b)}</span></div>`).join('')}
              </div>
              <div class="col-5">
                <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;border:2px solid #fff;display:block;" alt="">
                ${thumbsHtml('#008E48')}
              </div>
            </div>
          </div>
          <div style="color:#fde68a;font-weight:700;margin-bottom:12px;font-size:16px;">${escapeHtml(packageSummaryText)}</div>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#006B36;color:#fff;border:2px solid #fff;padding:12px 36px;">${escapeHtml(ctaButtonText)}</button>
        </div>
      </section>
      <div class="wrap-4xl sec-pad">
        <div style="border:1px solid #e5e7eb;border-radius:16px;padding:36px 24px 28px 24px;position:relative;background:#fff;">
          <div style="position:absolute;top:-15px;left:50%;transform:translateX(-50%);background:#008E48;color:#fff;padding:5px 24px;border-radius:999px;font-weight:700;font-size:13px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(whyChooseHeading)}</div>
          <div class="split-12-md">
            <div class="col-7" style="text-align:left;">
              ${(isPro ? whyChooseList : benefitsList).map((b) => `<div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;font-weight:600;margin-bottom:13px;line-height:1.45;"><span style="color:#008E48;font-weight:700;flex-shrink:0;">✓✓</span><span>${escapeHtml(b)}</span></div>`).join('')}
            </div>
            <div class="col-5" style="background:linear-gradient(135deg,#F6FBE9,#E3F3BF);border:1px solid #c7e4a6;border-radius:12px;padding:18px;text-align:center;">
              <div style="font-size:12px;font-weight:700;color:#065F46;margin-bottom:8px;">${escapeHtml(heroBadgeTag)}</div>
              <img src="${img2}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;margin-bottom:10px;display:block;" alt="">
              <strong style="font-size:14px;">${applyOffer ? `অফার মূল্য: ৳${unitPrice} (রেগুলার ৳${regularPrice})` : `মূল্য: ৳${unitPrice}`}</strong>
            </div>
          </div>
          <div style="text-align:center;margin-top:26px;"><button onclick="scrollToCheckout()" class="btn-main" style="background:${ctaBg};color:#fff;padding:12px 36px;">${escapeHtml(ctaButtonText)}</button></div>
        </div>
      </div>
      ${optionalReviewsDarkHtml('#008E48')}
      ${optionalPackagesHtml}
      <section id="hotline-target" style="background:#008E48;color:#fff;padding:36px 16px;text-align:center;">
        <h3 style="font-size:20px;font-weight:700;margin-bottom:14px;">যেকোনো প্রয়োজনে সরাসরি কল বা হোয়াটসঅ্যাপ করুন</h3>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
          <a href="tel:${escapeHtml(whatsappNumber)}" class="btn-main" style="background:#fff;color:#008E48;font-size:13px;padding:10px 22px;">📞 কল করুন: ${escapeHtml(whatsappNumber)}</a>
          <a href="${waHref}" target="_blank" rel="noreferrer" class="btn-main" style="background:#25D366;color:#fff;font-size:13px;padding:10px 22px;">💬 হোয়াটসঅ্যাপ</a>
        </div>
      </section>
    `;
  } else if (templateId === 'leaf-curved') {
    bodySectionsHtml = `
      <section style="position:relative;background:#4B9B16;color:#fff;padding:36px 16px 88px 16px;text-align:center;">
        <div style="max-width:680px;margin:0 auto;">
          <div style="display:inline-block;background:#fff;color:#4B9B16;font-weight:700;font-size:12px;padding:7px 16px;border-radius:6px;margin-bottom:14px;">${escapeHtml(brandName)}</div>
          <h1 class="hero-h1" style="color:#FDE047;margin-bottom:10px;">${escapeHtml(heroHeadline)}</h1>
          <p class="hero-sub" style="margin:0 auto 18px auto;max-width:540px;">${escapeHtml(heroHookText)}</p>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
        </div>
        <div style="position:absolute;bottom:0;left:0;width:100%;overflow:hidden;line-height:0;"><svg viewBox="0 0 1440 70" preserveAspectRatio="none" style="width:100%;height:56px;display:block;" fill="#FFFFFF"><path d="M0,10 Q720,90 1440,10 L1440,70 L0,70 Z" /></svg></div>
      </section>
      <div class="wrap-3xl center" style="padding:16px 16px 44px 16px;">
        <div style="max-width:500px;margin:0 auto 14px auto;border-radius:16px;border:1px solid #e5e7eb;padding:6px;background:#fff;">
          <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block;" alt="">
        </div>
        ${thumbsHtml('#4B9B16')}
        <p style="font-size:18px;font-weight:700;color:#3B7C11;margin:16px 0;">${escapeHtml(packageSummaryText)}</p>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;max-width:440px;">${escapeHtml(ctaButtonText)}</button>
      </div>
      <div class="wrap-4xl sec-pad">
        <h2 class="sec-h2 center" style="color:#4B9B16;margin-bottom:24px;">${escapeHtml(benefitsHeading)}</h2>
        <div class="split-12-md">
          <div class="col-5"><img src="${img2}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:16px;border:1px solid #e5e7eb;display:block;" alt=""></div>
          <div class="col-7">
            ${benefitsList.map((b) => `<div style="display:flex;align-items:flex-start;gap:8px;border-bottom:1px dashed #e5e7eb;padding-bottom:9px;margin-bottom:11px;font-size:14px;font-weight:600;line-height:1.45;"><span style="width:16px;height:16px;border-radius:999px;background:#4B9B16;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:10px;margin-top:2px;">✓</span><span>${escapeHtml(b)}</span></div>`).join('')}
            <button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;margin-top:10px;">${escapeHtml(ctaButtonText)}</button>
          </div>
        </div>
      </div>
      <section class="sec-pad" style="background:#4B9B16;color:#fff;">
        <div class="wrap-3xl">
          <h2 class="sec-h2 center" style="color:#fff;margin-bottom:22px;">${escapeHtml(whyChooseHeading)}</h2>
          <div style="border-top:1px solid rgba(255,255,255,0.25);">
            ${whyChooseList.map((w) => `<div style="padding:13px 0;border-bottom:1px solid rgba(255,255,255,0.25);font-size:15px;font-weight:600;">✓ ${escapeHtml(w)}</div>`).join('')}
          </div>
          <div style="text-align:center;margin-top:24px;"><button onclick="scrollToCheckout()" class="btn-main" style="background:#F95B0D;color:#fff;width:100%;max-width:440px;">${escapeHtml(ctaButtonText)}</button></div>
        </div>
      </section>
      ${optionalReviewsLightHtml}
      ${optionalPackagesHtml}
      <div style="max-width:680px;margin:36px auto;padding:0 16px;">
        <div style="border:2px solid #fda4af;border-radius:12px;padding:22px;text-align:center;background:#fff;">
          <div style="font-size:20px;font-weight:700;color:#3B7C11;">${escapeHtml(packageSummaryText)}</div>
          <div style="font-size:13px;font-weight:700;color:#e11d48;margin-top:6px;">${applyOffer ? `রেগুলার মূল্য ৳${regularPrice} · আজকের অফার মূল্য ৳${unitPrice}` : `মূল্য ৳${unitPrice}`} · ঢাকার ভিতরে: ${insideCharge === 0 ? 'ফ্রি' : `৳${insideCharge}`} · ঢাকার বাইরে: ${outsideCharge === 0 ? 'ফ্রি' : `৳${outsideCharge}`}</div>
        </div>
      </div>
      <section id="hotline-target" style="background:#4B9B16;color:#fff;padding:32px 16px;text-align:center;">
        <h3 style="font-size:20px;font-weight:700;margin-bottom:14px;">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
        <a href="tel:${escapeHtml(whatsappNumber)}" class="btn-main" style="background:#F95B0D;color:#fff;font-size:13px;">📞 ${escapeHtml(whatsappNumber)}</a>
      </section>
    `;
  } else if (templateId === 'classic-green') {
    bodySectionsHtml = `
      <div class="wrap-3xl center" style="padding:32px 16px;">
        <h1 class="hero-h1" style="color:#00A651;margin-bottom:20px;">${escapeHtml(heroHeadline)}</h1>
        <div style="border:3px solid #00A651;padding:6px;background:#fff;margin-bottom:18px;">
          <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;" alt="">
        </div>
        ${thumbsHtml('#00A651')}
        <div class="grid-4" style="max-width:400px;margin:20px auto 22px auto;font-variant-numeric:tabular-nums;">
          <div style="background:#00A651;color:#fff;padding:12px 4px;border-radius:8px;"><div id="days-val" style="font-size:26px;font-weight:700;line-height:1;">${daysStart}</div><div style="font-size:11px;margin-top:4px;">Days</div></div>
          <div style="background:#00A651;color:#fff;padding:12px 4px;border-radius:8px;"><div id="hours-val" style="font-size:26px;font-weight:700;line-height:1;">${String(hoursStart).padStart(2, '0')}</div><div style="font-size:11px;margin-top:4px;">Hours</div></div>
          <div style="background:#00A651;color:#fff;padding:12px 4px;border-radius:8px;"><div id="mins-val" style="font-size:26px;font-weight:700;line-height:1;">57</div><div style="font-size:11px;margin-top:4px;">Minutes</div></div>
          <div style="background:#00A651;color:#fff;padding:12px 4px;border-radius:8px;"><div id="secs-val" style="font-size:26px;font-weight:700;line-height:1;">52</div><div style="font-size:11px;margin-top:4px;">Seconds</div></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;font-size:18px;font-weight:700;margin-bottom:20px;font-variant-numeric:tabular-nums;">
          ${applyOffer ? `<span>রেগুলার মূল্য <span style="position:relative;display:inline-block;">${regularPrice}<span style="position:absolute;left:0;top:50%;width:100%;height:2.5px;background:#dc2626;transform:translateY(-50%) rotate(-12deg);"></span></span></span>` : ''}
          <span>${applyOffer ? 'বর্তমান ডিসকাউন্ট মূল্য' : 'মূল্য'} <span style="border:2px solid #E50914;color:#E50914;border-radius:999px;padding:2px 14px;font-weight:700;">${unitPrice}</span> <span style="color:#00A651;">টাকা</span></span>
        </div>
        <button onclick="scrollToCheckout()" class="btn-main" style="background:#E50914;color:#fff;padding:14px 36px;">🛒 ${escapeHtml(ctaButtonText)}</button>
      </div>
      <div style="background:#00A651;color:#fff;padding:16px;text-align:center;font-size:22px;font-weight:700;">${escapeHtml(benefitsHeading)}</div>
      <div class="wrap-3xl" style="padding:30px 16px;">
        <p style="text-align:center;color:#E50914;font-weight:700;font-size:15px;margin-bottom:20px;line-height:1.65;">${escapeHtml(benefitsIntroText)}</p>
        ${benefitsList.map((b) => `<div style="margin-bottom:12px;font-size:15px;"><span style="color:#00A651;font-weight:700;margin-right:8px;">✓✓</span>${escapeHtml(b)}</div>`).join('')}
        <div style="text-align:center;color:#00A651;font-size:24px;font-weight:700;margin:22px 0;">${escapeHtml(packageSummaryText)}</div>
        <div style="text-align:center;"><button onclick="scrollToCheckout()" class="btn-main" style="background:#E50914;color:#fff;padding:14px 36px;">🛒 ${escapeHtml(ctaButtonText)}</button></div>
      </div>
      <div style="background:#00A651;color:#fff;padding:16px;text-align:center;font-size:22px;font-weight:700;">${escapeHtml(whyChooseHeading)}</div>
      <div class="wrap-3xl" style="padding:30px 16px;">
        ${whyChooseList.map((w) => `<div style="margin-bottom:12px;font-size:15px;font-weight:700;"><span style="color:#00A651;margin-right:8px;">➔</span>${escapeHtml(w)}</div>`).join('')}
        <div style="border:3px solid #00A651;padding:6px;background:#fff;margin-top:22px;"><img src="${img2}" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;" alt=""></div>
      </div>
      ${optionalReviewsLightHtml}
      ${optionalPackagesHtml}
      <div id="hotline-target" style="background:#00A651;color:#fff;padding:20px 16px;text-align:center;font-size:20px;font-weight:700;">যে কোন প্রয়োজনে যোগাযোগ করুন ${escapeHtml(whatsappNumber)}</div>
    `;
  } else if (templateId.startsWith('fx-')) {
    const fxMeta = getTemplateMeta(templateId);
    const fxDark = Boolean(fxMeta.darkMode);
    const fxText = fxDark ? '#F8FAFC' : '#1C1917';
    const fxCardBg = fxDark ? '#18181B' : '#FFFFFF';
    bodySectionsHtml = `
      <div style="background:${colors.footerBg};color:#fff;text-align:center;padding:8px 14px;font-size:12px;font-weight:700;">${escapeHtml(title)} ৳${unitPrice} · ${escapeHtml(heroBadgeTag)}</div>
      <header style="background:${fxCardBg};border-bottom:1px solid ${fxDark ? '#27272A' : '#E7E5E4'};padding:12px 16px;">
        <div class="wrap-5xl" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <strong style="color:${fxText};font-size:16px;">${escapeHtml(brandName)}</strong>
          <button onclick="scrollToCheckout()" class="btn-main" style="background:${colors.cta};color:#fff;padding:8px 18px;font-size:12px;border-radius:6px;">অর্ডার করুন · ৳${unitPrice}</button>
        </div>
      </header>
      <section class="sec-pad" style="background:${colors.pageBg};color:${fxText};">
        <div class="wrap-5xl split-12-md">
          <div class="col-6">
            <div style="background:${fxCardBg};border:1px solid ${fxDark ? '#27272A' : '#E7E5E4'};border-radius:12px;overflow:hidden;padding:8px;">
              <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;display:block;" alt="">
            </div>
            ${thumbsHtml(colors.accent)}
          </div>
          <div class="col-6 hero-align">
            <div style="font-size:12px;font-weight:700;color:${colors.accent};margin-bottom:6px;">${escapeHtml(brandName)} · ${escapeHtml(heroBadgeTag)}</div>
            <h1 class="hero-h1" style="color:${fxText};margin-bottom:10px;">${escapeHtml(heroHeadline)}</h1>
            <p class="hero-sub" style="opacity:0.85;margin-bottom:14px;">${escapeHtml(heroHookText)}</p>
            <div style="margin-bottom:16px;font-variant-numeric:tabular-nums;">
              <span style="color:${colors.accent};font-size:32px;font-weight:700;">৳${unitPrice}</span>
              ${applyOffer && regularPrice > unitPrice ? `<s style="opacity:0.5;margin-left:10px;font-size:17px;">৳${regularPrice}</s>` : ''}
            </div>
            <button onclick="scrollToCheckout()" class="btn-main" style="background:${colors.cta};color:#fff;padding:13px 28px;border-radius:8px;">${escapeHtml(ctaButtonText)}</button>
          </div>
        </div>
      </section>
      <section class="sec-pad" style="background:${colors.softBg};color:${fxText};">
        <div class="wrap-4xl">
          <h2 class="sec-h2 center" style="color:${fxText};margin-bottom:10px;">${escapeHtml(benefitsHeading)}</h2>
          <p style="text-align:center;opacity:0.8;font-size:14px;max-width:640px;margin:0 auto 22px auto;line-height:1.6;">${escapeHtml(benefitsIntroText)}</p>
          <div class="split-12-md">
            <div class="col-5"><img src="${img2}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;display:block;" alt=""></div>
            <div class="col-7">
              ${benefitsList.map((b) => `<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:12px;font-size:14px;font-weight:600;line-height:1.5;"><span style="color:${colors.accent};font-weight:700;">✓</span><span>${escapeHtml(b)}</span></div>`).join('')}
            </div>
          </div>
        </div>
      </section>
      ${optionalReviewsLightHtml}
      ${optionalPackagesHtml}
      <div id="hotline-target" style="background:${colors.footerBg};color:#fff;padding:24px 16px;text-align:center;">
        <div style="font-size:16px;font-weight:700;">যেকোনো প্রয়োজনে কল বা হোয়াটসঅ্যাপ করুন: ${escapeHtml(whatsappNumber)}</div>
      </div>
    `;
  } else {
    // TEMPLATE 6: royal-maroon
    bodySectionsHtml = `
      <header style="background:#fff;border-bottom:1px solid #f0f0f0;padding:12px 16px;">
        <div class="wrap-5xl" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <strong style="color:#5B1126;text-transform:uppercase;font-size:13px;">✦ ${escapeHtml(brandName)}</strong>
          <a href="tel:${escapeHtml(whatsappNumber)}" style="background:#5B1126;color:#fff;padding:6px 16px;border-radius:6px;font-size:12px;font-weight:700;white-space:nowrap;">Contact us</a>
        </div>
      </header>
      <section class="sec-pad" style="background:#5B1126;color:#fff;">
        <div class="wrap-5xl split-12-md">
          <div class="col-7 hero-align mobile-order-2">
            <h1 class="hero-h1" style="color:#FCD34D;margin-bottom:10px;">${escapeHtml(heroHeadline)}</h1>
            <p class="hero-sub" style="color:#ffe4e6;margin-bottom:14px;">${escapeHtml(heroHookText)}</p>
            <div style="margin-bottom:16px;font-weight:700;font-variant-numeric:tabular-nums;">
              ${applyOffer ? `<s style="color:#fda4af;margin-right:10px;font-size:15px;">রেগুলার ৳${regularPrice}</s>` : ''}
              <span style="color:#FCD34D;font-size:21px;">অফার মূল্য: ৳${unitPrice} টাকা</span>
            </div>
            <button onclick="scrollToCheckout()" class="btn-main" style="background:#E11D48;color:#fff;border-radius:999px;padding:12px 30px;">${escapeHtml(ctaButtonText)}</button>
          </div>
          <div class="col-5 mobile-order-1">
            <div style="border-radius:16px;padding:6px;background:linear-gradient(180deg,rgba(252,211,77,0.3),transparent);">
              <img class="main-gallery-img" src="${img1}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;border:2px solid rgba(252,211,77,0.4);display:block;" alt="">
            </div>
            ${thumbsHtml('#FCD34D')}
          </div>
        </div>
      </section>
      <div class="wrap-5xl sec-pad">
        <div class="center" style="margin-bottom:28px;">
          <h2 class="sec-h2" style="color:#5B1126;">${escapeHtml(benefitsHeading)}</h2>
          <p class="sec-sub" style="color:#525252;">${escapeHtml(heroBadgeTag)}</p>
        </div>
        <div class="split-12-md">
          <div class="col-5" style="border:2px solid #5B1126;border-radius:12px;padding:6px;background:#fff;"><img src="${img2}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;display:block;" alt=""></div>
          <div class="col-7">
            ${benefitsList.map((b) => `<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:12px;font-size:15px;font-weight:600;line-height:1.45;"><span style="width:18px;height:18px;border-radius:999px;background:#5B1126;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:10px;margin-top:2px;">✓</span><span>${escapeHtml(b)}</span></div>`).join('')}
            <button onclick="scrollToCheckout()" class="btn-main" style="background:#E11D48;color:#fff;margin-top:12px;padding:12px 32px;">${escapeHtml(ctaButtonText)}</button>
          </div>
        </div>
      </div>
      <section class="sec-pad" style="background:#5B1126;color:#fff;">
        <div class="wrap-4xl">
          <h2 class="sec-h2 center" style="color:#FCD34D;">আমরা VS অন্যরা</h2>
          <p class="sec-sub center" style="color:#ffe4e6;margin-bottom:24px;">${escapeHtml(whyChooseHeading)} — চলুন দেখে নিই পার্থক্য কী</p>
          <div class="grid-compare">
            <div style="border:1px solid #FCD34D;border-radius:10px;padding:24px;background:#460D1E;">
              <h3 style="color:#FCD34D;text-align:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.15);font-weight:700;font-size:16px;">আমাদের ${escapeHtml(title)}</h3>
              ${whyChooseList.map((w) => `<div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-bottom:9px;line-height:1.45;"><span style="color:#FCD34D;font-weight:700;">●</span><span>${escapeHtml(w)}</span></div>`).join('')}
            </div>
            <div style="border:1px solid rgba(252,211,77,0.6);border-radius:10px;padding:24px;background:rgba(70,13,30,0.7);">
              <h3 style="color:#fecdd3;text-align:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.15);font-weight:700;font-size:16px;">বাজারের সাধারণ পণ্য</h3>
              <div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-bottom:9px;line-height:1.45;"><span style="color:#fda4af;font-weight:700;">✕</span><span>নকল বা নিম্নমানের ভেজাল মেশানোর ঝুঁকি থাকে</span></div>
              <div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-bottom:9px;line-height:1.45;"><span style="color:#fda4af;font-weight:700;">✕</span><span>অগ্রিম টাকা ছাড়া অর্ডার নেওয়া হয় না অনেক ক্ষেত্রে</span></div>
              <div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-bottom:9px;line-height:1.45;"><span style="color:#fda4af;font-weight:700;">✕</span><span>সঠিকভাবে প্যাকেজিং না হওয়ায় মান নষ্ট হয়</span></div>
              <div style="display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-bottom:9px;line-height:1.45;"><span style="color:#fda4af;font-weight:700;">✕</span><span>সমস্যা হলে রিটার্ন বা এক্সচেঞ্জ সাপোর্ট পাওয়া যায় না</span></div>
            </div>
          </div>
        </div>
      </section>
      ${optionalReviewsDarkHtml('#5B1126')}
      ${optionalPackagesHtml}
      <div id="hotline-target" style="background:#F6F1EE;padding:44px 16px 8px 16px;">
        <div style="max-width:680px;margin:0 auto;background:#5B1126;border:2px solid #FCD34D;border-radius:12px;padding:26px;text-align:center;color:#fff;">
          <h3 style="font-size:20px;font-weight:700;margin-bottom:12px;">ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন</h3>
          <a href="tel:${escapeHtml(whatsappNumber)}" style="display:inline-block;background:#fff;color:#5B1126;font-weight:700;font-size:13px;padding:10px 24px;border-radius:999px;">📞 ফোন করুন: ${escapeHtml(whatsappNumber)}</a>
        </div>
      </div>
    `;
  }

  const checkoutSectionHtml = showCheckout
    ? `
  <div style="background:${templateId === 'royal-maroon' ? '#F6F1EE' : 'transparent'};">
    <div class="checkout-wrap">
      <div id="checkout-form-container" class="checkout-box">
        <div style="text-align:center;border-bottom:1px solid #f3f4f6;padding-bottom:14px;margin-bottom:18px;">
          <div style="font-size:11px;font-weight:700;color:#059669;margin-bottom:4px;">ক্যাশ অন ডেলিভারি · অগ্রিম টাকা লাগবে না</div>
          <h3 class="checkout-title" style="border:none;padding:0;margin:0;">${escapeHtml(checkoutHeading)}</h3>
        </div>
        <form id="orderForm" onsubmit="processOrder(event)">
          <div class="checkout-row-2">
            <div class="form-group">
              <label>আপনার নাম *</label>
              <input type="text" id="custName" required placeholder="আপনার সম্পূর্ণ নাম লিখুন" class="form-input">
            </div>
            <div class="form-group">
              <label>আপনার মোবাইল নাম্বার *</label>
              <input type="tel" id="custPhone" required placeholder="01XXXXXXXXX" class="form-input">
            </div>
          </div>
          <div class="form-group">
            <label>আপনার সম্পূর্ণ ঠিকানা *</label>
            <input type="text" id="custAddress" required placeholder="বাড়ি নং, রোড নং, থানা ও জেলা" class="form-input">
          </div>
          <div class="form-group">
            <label>ডেলিভারি এলাকা *</label>
            <select id="deliveryArea" onchange="updateDisplay()" class="form-input">
              <option value="inside">ঢাকার ভিতরে (${insideCharge === 0 ? 'ফ্রি ডেলিভারি' : `৳${insideCharge}`})</option>
              <option value="outside">ঢাকার বাইরে (${outsideCharge === 0 ? 'ফ্রি ডেলিভারি' : `৳${outsideCharge}`})</option>
            </select>
          </div>

          <div class="order-table">
            <div class="order-row" style="align-items:center;">
              <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                <img src="${img1}" style="width:36px;height:36px;object-fit:cover;border-radius:6px;border:1px solid #e5e7eb;flex-shrink:0;" alt="">
                <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(title)} (${escapeHtml(unitLabel)})</span>
              </span>
              <span style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                <span class="qty-control">
                  <button type="button" class="qty-btn" onclick="adjustQty(-1)">-</button>
                  <span id="qty-disp" class="qty-val">1</span>
                  <button type="button" class="qty-btn" onclick="adjustQty(1)">+</button>
                </span>
                <span id="order-subtotal-text" style="font-weight:700;">৳${unitPrice}</span>
              </span>
            </div>
            <div class="order-row" style="border-top:1px solid #f5f5f5;">
              <span>ডেলিভারি চার্জ</span>
              <span id="order-delivery-val" style="font-weight:700;">${insideCharge === 0 ? 'ফ্রি' : `৳${insideCharge}`}</span>
            </div>
            <div class="order-row bold" style="font-size:15px;">
              <span>সর্বমোট বিল</span>
              <span id="order-grand-total" style="color:${colors.accent}">৳${unitPrice + insideCharge}.00</span>
            </div>
          </div>

          <div class="pay-grid">
            ${enabledPayments.cod ? `<label class="payment-chip"><input type="radio" name="pay" value="COD" checked> <span>ক্যাশ অন ডেলিভারি</span></label>` : ''}
            ${enabledPayments.bkash ? `<label class="payment-chip"><input type="radio" name="pay" value="bKash" ${!enabledPayments.cod ? 'checked' : ''}> <span style="color:#db2777;">bKash</span></label>` : ''}
            ${enabledPayments.nagad ? `<label class="payment-chip"><input type="radio" name="pay" value="Nagad" ${!enabledPayments.cod && !enabledPayments.bkash ? 'checked' : ''}> <span style="color:#ea580c;">Nagad</span></label>` : ''}
          </div>

          <button type="submit" class="submit-order-btn" style="margin-top:8px;">
            🔒 অর্ডার কনফার্ম করুন · ৳<span id="btn-total-val">${unitPrice + insideCharge}</span>
          </button>
        </form>
      </div>
    </div>
  </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} | ${escapeHtml(brandName)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Hind+Siliguri:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400..700;1,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 100%; overflow-x: hidden; }
    body {
      font-family: "Plus Jakarta Sans", "Noto Sans Bengali", "Hind Siliguri", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background-color: ${colors.pageBg};
      color: #171717;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    a { text-decoration: none; color: inherit; }
    button, input, textarea, select { font-family: inherit; }
    .center { text-align: center; }
    .wrap-3xl { max-width: 780px; margin: 0 auto; }
    .wrap-4xl { max-width: 920px; margin: 0 auto; }
    .wrap-5xl { max-width: 1000px; margin: 0 auto; }
    .sec-pad { padding: 34px 14px; }
    .hero-h1 { font-size: 26px; font-weight: 700; line-height: 1.22; }
    .hero-sub { font-size: 13px; line-height: 1.6; }
    .hero-align { text-align: center; }
    .mobile-order-1 { order: 1; }
    .mobile-order-2 { order: 2; }
    .sec-h2 { font-size: 20px; font-weight: 700; line-height: 1.28; margin-bottom: 6px; }
    .sec-sub { font-size: 13px; }
    .btn-main { border: none; border-radius: 8px; font-weight: 700; font-size: 14px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 11px 22px; }
    .thumb-row { display: flex; align-items: center; justify-content: center; gap: 8px; padding-top: 12px; flex-wrap: wrap; }
    .thumb-btn { width: 48px; height: 48px; border-radius: 8px; overflow: hidden; border: 2px solid #e5e7eb; background: #fff; padding: 0; cursor: pointer; flex-shrink: 0; }
    .thumb-btn img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .split-12-sm, .split-12-md { display: grid; grid-template-columns: 1fr; gap: 18px; align-items: center; }
    .grid-reviews { display: grid; grid-template-columns: 1fr; gap: 14px; }
    .grid-packages { display: grid; grid-template-columns: 1fr; gap: 16px; }
    .grid-compare { display: grid; grid-template-columns: 1fr; gap: 18px; text-align: left; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    .checkout-wrap { max-width: 640px; margin: 0 auto; padding: 32px 14px; }
    .checkout-box { border: 1px solid ${colors.border}; border-radius: 12px; padding: 16px; background: #ffffff; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
    .checkout-title { font-size: 18px; font-weight: 700; color: ${colors.accent}; text-align: center; }
    .checkout-row-2 { display: grid; grid-template-columns: 1fr; gap: 12px; }
    .form-group { margin-bottom: 12px; }
    .form-group label { display: block; font-size: 12px; font-weight: 600; color: #374151; margin-bottom: 4px; }
    .form-input { width: 100%; height: 42px; padding: 0 12px; border-radius: 7px; border: 1px solid #d1d5db; font-size: 14px; color: #111827; background: #fff; }
    .qty-control { display: inline-flex; align-items: center; border: 1px solid #d1d5db; background: #fff; border-radius: 4px; overflow: hidden; }
    .qty-btn { width: 28px; height: 28px; background: none; border: none; font-size: 14px; font-weight: bold; cursor: pointer; }
    .qty-val { width: 26px; text-align: center; font-weight: 700; font-size: 12px; }
    .order-table { border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; padding: 10px 0; font-size: 12px; margin-bottom: 12px; }
    .order-row { display: flex; justify-content: space-between; padding: 6px 0; color: #4b5563; gap: 8px; }
    .order-row.bold { font-weight: 700; color: #111827; padding-top: 8px; }
    .pay-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 10px; }
    .payment-chip { display: flex; align-items: center; justify-content: center; gap: 5px; border: 1px solid #d1d5db; border-radius: 7px; padding: 8px 6px; font-size: 11px; font-weight: 600; cursor: pointer; background: #fafafa; }
    .submit-order-btn { width: 100%; background: ${colors.cta}; color: #fff; font-size: 14px; font-weight: 700; padding: 13px; border-radius: 8px; border: none; cursor: pointer; }
    .success-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 999; align-items: center; justify-content: center; padding: 16px; }
    .success-content { background: #fff; border-radius: 16px; max-width: 480px; width: 100%; padding: 24px; text-align: center; }

    @media (min-width: 560px) {
      .grid-reviews { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (min-width: 640px) {
      .hero-h1 { font-size: 36px; }
      .hero-sub { font-size: 15px; }
      .sec-h2 { font-size: 26px; }
      .sec-sub { font-size: 14px; }
      .checkout-row-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .split-12-sm { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
      .split-12-sm .col-7 { grid-column: span 7 / span 7; min-width: 0; }
      .split-12-sm .col-5 { grid-column: span 5 / span 5; min-width: 0; }
      .checkout-box { padding: 28px; }
    }
    @media (min-width: 768px) {
      .sec-pad { padding: 56px 16px; }
      .hero-h1 { font-size: 42px; }
      .hero-align { text-align: left; }
      .mobile-order-1 { order: 2; }
      .mobile-order-2 { order: 1; }
      .sec-h2 { font-size: 30px; }
      .split-12-md { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 28px; }
      .split-12-md .col-7 { grid-column: span 7 / span 7; min-width: 0; }
      .split-12-md .col-5 { grid-column: span 5 / span 5; min-width: 0; }
      .split-12-md .col-6 { grid-column: span 6 / span 6; min-width: 0; }
      .grid-reviews { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .grid-packages { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .grid-compare { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
      .checkout-wrap { padding: 48px 16px; }
      .checkout-title { font-size: 22px; }
    }
  </style>
</head>
<body>
  <div class="lp-root">
    ${bodySectionsHtml}
    ${checkoutSectionHtml}
    <footer style="background:${colors.footerBg};color:${colors.footerText};text-align:center;padding:28px 16px;font-size:12px;">
      Copyright © ${new Date().getFullYear()} <strong style="color:#fff;">${escapeHtml(brandName)}</strong> | হটলাইন: ${escapeHtml(whatsappNumber)}
    </footer>
  </div>

  <div id="successModal" class="success-modal">
    <div class="success-content">
      <div style="width:54px;height:54px;background:${colors.accent};color:#fff;font-size:28px;font-weight:900;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">✓</div>
      <h3 style="font-size:20px;font-weight:900;margin-bottom:8px;">ধন্যবাদ! আপনার অর্ডারটি গৃহীত হয়েছে।</h3>
      <p style="font-size:13px;color:#4b5563;margin-bottom:12px;">অর্ডার আইডি: <strong id="resOrderId" style="color:${colors.accent};"></strong></p>
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px;font-size:12px;text-align:left;margin-bottom:14px;">
        <p><strong>গ্রাহক:</strong> <span id="resName"></span></p>
        <p><strong>মোবাইল:</strong> <span id="resPhone"></span></p>
        <p><strong>ঠিকানা:</strong> <span id="resAddress"></span></p>
        <p><strong>সর্বমোট বিল:</strong> <strong id="resTotal" style="color:${colors.accent};font-size:14px;"></strong></p>
      </div>
      <a id="waConfirmLink" href="#" target="_blank" style="display:block;background:#25d366;color:#fff;padding:12px;border-radius:8px;font-weight:800;font-size:14px;">হোয়াটসঅ্যাপে দ্রুত কনফার্ম করুন</a>
      <button onclick="closeModal()" style="margin-top:10px;background:#f3f4f6;color:#374151;border:1px solid #d1d5db;padding:8px 20px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;">বন্ধ করুন</button>
    </div>
  </div>

  <script>
    var unitPrice = ${unitPrice};
    var insideFee = ${insideCharge};
    var outsideFee = ${outsideCharge};
    var currentQty = 1;
    var whatsapp = '${escapeHtml(whatsappNumber)}';
    var productName = '${escapeHtml(title).replace(/'/g, "\\'")}';
    var unitLbl = '${escapeHtml(unitLabel).replace(/'/g, "\\'")}';
    var galleryImgs = ${JSON.stringify(galleryUrls)};

    function selectGalleryImg(idx, activeBorder) {
      var target = galleryImgs[idx];
      if (!target) return;
      var mainImgs = document.querySelectorAll('.main-gallery-img');
      for (var i = 0; i < mainImgs.length; i++) {
        mainImgs[i].src = target;
      }
      var thumbs = document.querySelectorAll('.thumb-btn');
      for (var j = 0; j < thumbs.length; j++) {
        thumbs[j].style.borderColor = (j === idx) ? activeBorder : '#e5e7eb';
      }
    }

    function scrollToCheckout() {
      var el = document.getElementById('checkout-form-container') || document.getElementById('hotline-target');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    function selectPackageAndScroll(q) {
      currentQty = q;
      updateDisplay();
      scrollToCheckout();
    }
    function getDeliveryFee() {
      var areaEl = document.getElementById('deliveryArea');
      var area = areaEl ? areaEl.value : 'inside';
      return area === 'inside' ? insideFee : outsideFee;
    }
    function adjustQty(diff) {
      currentQty = Math.max(1, currentQty + diff);
      updateDisplay();
    }
    function updateDisplay() {
      var sub = unitPrice * currentQty;
      var fee = getDeliveryFee();
      var total = sub + fee;
      var q1 = document.getElementById('qty-disp'); if (q1) q1.innerText = currentQty;
      var q2 = document.getElementById('cart-qty-text'); if (q2) q2.innerText = currentQty;
      var q3 = document.getElementById('cart-item-total'); if (q3) q3.innerText = '৳' + sub;
      var q4 = document.getElementById('order-qty-text'); if (q4) q4.innerText = currentQty;
      var q5 = document.getElementById('order-subtotal-text'); if (q5) q5.innerText = '৳' + sub;
      var q6 = document.getElementById('order-delivery-val'); if (q6) q6.innerText = fee === 0 ? 'ফ্রি' : ('৳' + fee);
      var q7 = document.getElementById('order-grand-total'); if (q7) q7.innerText = '৳' + total + '.00';
      var q8 = document.getElementById('btn-total-val'); if (q8) q8.innerText = total;
    }

    var days = ${daysStart}, hours = ${hoursStart}, mins = 57, secs = 52;
    setInterval(function() {
      if (secs > 0) { secs--; }
      else {
        secs = 59;
        if (mins > 0) { mins--; }
        else {
          mins = 59;
          if (hours > 0) { hours--; }
          else { hours = 23; if (days > 0) days--; }
        }
      }
      var dEl = document.getElementById('days-val');
      var hEl = document.getElementById('hours-val');
      var mEl = document.getElementById('mins-val');
      var sEl = document.getElementById('secs-val');
      if (dEl) dEl.innerText = days < 10 ? ('0' + days) : days;
      if (hEl) hEl.innerText = (hours < 10 ? '0' : '') + hours;
      if (mEl) mEl.innerText = (mins < 10 ? '0' : '') + mins;
      if (sEl) sEl.innerText = (secs < 10 ? '0' : '') + secs;
    }, 1000);

    function processOrder(e) {
      e.preventDefault();
      var name = document.getElementById('custName').value;
      var phone = document.getElementById('custPhone').value;
      var address = document.getElementById('custAddress').value;
      var total = (unitPrice * currentQty) + getDeliveryFee();
      var orderId = '${orderPrefix}-' + Math.floor(100000 + Math.random() * 900000);

      document.getElementById('resOrderId').innerText = orderId;
      document.getElementById('resName').innerText = name;
      document.getElementById('resPhone').innerText = phone;
      document.getElementById('resAddress').innerText = address;
      document.getElementById('resTotal').innerText = '৳' + total;

      var cleanWa = whatsapp.replace(/\\D/g, '');
      if (cleanWa.startsWith('0')) cleanWa = '88' + cleanWa;
      var waMsg = encodeURIComponent(
        'নতুন অর্ডার কনফার্মেশন!\\n' +
        'অর্ডার আইডি: #' + orderId + '\\n' +
        'পণ্য: ' + productName + ' (' + currentQty + ' ' + unitLbl + ')\\n' +
        'গ্রাহক: ' + name + '\\n' +
        'মোবাইল: ' + phone + '\\n' +
        'ঠিকানা: ' + address + '\\n' +
        'সর্বমোট বিল: ৳' + total
      );
      document.getElementById('waConfirmLink').href = 'https://wa.me/' + cleanWa + '?text=' + waMsg;
      document.getElementById('successModal').style.display = 'flex';
    }
    function closeModal() { document.getElementById('successModal').style.display = 'none'; }
  </script>
</body>
</html>`;
}

export function downloadSingleHtmlFile(data: LandingPageData, filename?: string) {
  const htmlContent = generateFullLandingPageHtml(data);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeTitle = (data.customSlug || data.productTitle || 'landing-page')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 30);

  a.href = url;
  a.download = filename || `${safeTitle || 'index'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadWebsiteZipPackage(data: LandingPageData, zipName?: string) {
  const zip = new JSZip();
  const htmlContent = generateFullLandingPageHtml(data);
  zip.file('index.html', htmlContent);

  const readmeText = `========================================================
  ${data.productTitle || 'ই-কমার্স ল্যান্ডিং পেজ'} - ফুল ওয়েবসাইট প্যাকেজ
  ${data.brandName || 'Code Karigor'} দ্বারা প্রস্তুতকৃত
========================================================

১. মোবাইলে বা কম্পিউটারে index.html ফাইলে ক্লিক করলেই সম্পূর্ণ ডিজাইন, ছবি ও অর্ডার ফর্মসহ ওয়েবসাইট চালু হবে।
২. cPanel বা Netlify Drop-এ আপলোড করলেই লাইভ ডোমেইনে ওয়েবসাইট পাবলিশ হয়ে যাবে।
`;
  zip.file('README.txt', readmeText);

  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  const safeTitle = (data.customSlug || data.productTitle || 'landing-page')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 30);

  a.href = url;
  a.download = zipName || `${safeTitle || 'website'}-package.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
