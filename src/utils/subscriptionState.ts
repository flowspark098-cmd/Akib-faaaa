export type ClientPlanTier = 'trial' | 'monthly' | 'permanent';

export interface PlanUpgradeRequest {
  id: string;
  requestedPlan: 'monthly' | 'permanent';
  amount: number;
  regularAmount: number;
  discountPercent: number;
  clientName: string;
  clientPhone: string;
  paymentMethod: 'bkash' | 'nagad';
  trxId: string;
  createdAt: string;
  status: 'pending' | 'approved';
}

export interface ClientPlanState {
  tier: ClientPlanTier;
  trialStartedAt: number | null;
  activatedAt: number | null;
  pendingRequestId?: string | null;
}

export const TRIAL_DAYS = 3;
export const TRIAL_DURATION_MS = TRIAL_DAYS * 24 * 60 * 60 * 1000;

export const PLAN_PRICING = {
  trial: {
    id: 'trial' as const,
    kicker: '01 · ৩ দিনের ফ্রি ট্রায়াল',
    title: '৩ দিনের ফ্রি ট্রায়াল',
    offerPrice: 0,
    regularPrice: 0,
    discountPercent: 0,
    billingLabel: '৩ দিন মেয়াদ',
    description: 'কোনো পেমেন্ট বা কার্ড ছাড়াই পুরো স্টুডিও বিল্ডার ও লাইভ প্রিভিউ ব্যবহার করে দেখুন।',
    features: [
      '৩ দিনের সম্পূর্ণ ফ্রি অ্যাক্সেস',
      '৬টি রেডিমেড বাংলাদেশী টেমপ্লেট',
      'AI কপিরাইটার ও পণ্যের ছবি',
      'bKash, Nagad ও COD অর্ডার ফর্ম টেস্ট',
    ],
  },
  monthly: {
    id: 'monthly' as const,
    kicker: '02 · মাসিক প্ল্যান · ৮৭% ছাড়',
    title: 'মাসিক প্রো প্ল্যান',
    offerPrice: 49,
    regularPrice: 379,
    discountPercent: 87,
    billingLabel: 'প্রতি মাসে',
    description: 'নিয়মিত ব্যবসার জন্য সবচেয়ে কম খরচে মাসিক হোস্টিং ও অর্ডার ম্যানেজমেন্ট।',
    features: [
      '৮৭% ছাড়ে মাত্র ৳৪৯/মাস (রেগুলার ৳৩৭৯)',
      'আপনার ডোমেইনে লাইভ পেজ হোস্টিং',
      'আনলিমিটেড কাস্টমার অর্ডার গ্রহণ',
      'অ্যাডমিন প্যানেল ও যেকোনো সময় এডিট',
    ],
  },
  permanent: {
    id: 'permanent' as const,
    kicker: '03 · পার্মানেন্ট লাইসেন্স · জনপ্রিয় · ৮৭% ছাড়',
    title: 'পার্মানেন্ট (চিরস্থায়ী)',
    offerPrice: 199,
    regularPrice: 1530,
    discountPercent: 87,
    billingLabel: 'এককালীন পেমেন্ট',
    description: 'একবার মাত্র ৳১৯৯ দিয়ে আজীবনের জন্য স্থায়ী মালিকানা ও সোর্স কোড বুঝে নিন।',
    features: [
      '৮৭% ছাড়ে মাত্র ৳১৯৯ (রেগুলার ৳১,৫৩০)',
      'এককালীন পেমেন্ট — আর কোনো মাসিক ফি নেই',
      '১-ক্লিকে সম্পূর্ণ HTML ও ZIP কোড ডাউনলোড',
      'সব ৬টি টেমপ্লেট, AI কপি ও লাইফটাইম আপডেট',
    ],
  },
} as const;

export const PLAN_STORAGE_KEY = 'ck_client_plan_v1';
export const PLAN_REQUESTS_STORAGE_KEY = 'ck_plan_requests_v1';

export function loadClientPlanState(): ClientPlanState {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClientPlanState;
      if (parsed && typeof parsed === 'object' && parsed.tier) {
        return parsed;
      }
    }
  } catch {}
  return {
    tier: 'trial',
    trialStartedAt: null,
    activatedAt: null,
    pendingRequestId: null,
  };
}

export function saveClientPlanState(state: ClientPlanState): void {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function loadPlanUpgradeRequests(): PlanUpgradeRequest[] {
  try {
    const raw = localStorage.getItem(PLAN_REQUESTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

export function savePlanUpgradeRequests(requests: PlanUpgradeRequest[]): void {
  try {
    localStorage.setItem(PLAN_REQUESTS_STORAGE_KEY, JSON.stringify(requests));
  } catch {}
}

export function getTrialStatusInfo(plan: ClientPlanState, nowMs = Date.now()) {
  if (plan.tier === 'permanent') {
    return {
      isPaid: true,
      isExpired: false,
      daysLeft: 0,
      hoursLeft: 0,
      label: 'পার্মানেন্ট প্ল্যান সক্রিয়',
    };
  }
  if (plan.tier === 'monthly') {
    return {
      isPaid: true,
      isExpired: false,
      daysLeft: 30,
      hoursLeft: 0,
      label: 'মাসিক প্ল্যান সক্রিয় (৳৪৯/মাস)',
    };
  }
  if (!plan.trialStartedAt) {
    return {
      isPaid: false,
      isExpired: false,
      daysLeft: TRIAL_DAYS,
      hoursLeft: 0,
      label: '৩ দিনের ফ্রি ট্রায়াল প্রস্তুত',
    };
  }

  const elapsed = Math.max(0, nowMs - plan.trialStartedAt);
  const remaining = Math.max(0, TRIAL_DURATION_MS - elapsed);
  const isExpired = remaining <= 0;
  const totalHours = Math.ceil(remaining / (60 * 60 * 1000));
  const daysLeft = Math.floor(totalHours / 24);
  const hoursLeft = totalHours % 24;

  const label = isExpired
    ? '৩ দিনের ফ্রি ট্রায়াল শেষ হয়েছে'
    : daysLeft > 0
    ? `ফ্রি ট্রায়াল: ${daysLeft} দিন ${hoursLeft} ঘণ্টা বাকি`
    : `ফ্রি ট্রায়াল: ${totalHours} ঘণ্টা বাকি`;

  return {
    isPaid: false,
    isExpired,
    daysLeft,
    hoursLeft,
    label,
  };
}
