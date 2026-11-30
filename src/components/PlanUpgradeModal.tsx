import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { PLAN_PRICING, PlanUpgradeRequest } from '../utils/subscriptionState';

interface PlanUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan: 'monthly' | 'permanent';
  merchantHotline?: string;
  onSubmitRequest: (req: PlanUpgradeRequest) => void;
  onActivateTrial?: () => void;
  trialActive?: boolean;
}

export const PlanUpgradeModal: React.FC<PlanUpgradeModalProps> = ({
  isOpen,
  onClose,
  initialPlan,
  merchantHotline = '01869721691',
  onSubmitRequest,
  onActivateTrial,
  trialActive = false,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'permanent'>(initialPlan);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [trxId, setTrxId] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<PlanUpgradeRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlan(initialPlan);
      setSubmittedRequest(null);
      setCopiedNumber(false);
    }
  }, [isOpen, initialPlan]);

  if (!isOpen) return null;

  const activeTier = selectedPlan === 'permanent' ? PLAN_PRICING.permanent : PLAN_PRICING.monthly;
  const savings = activeTier.regularPrice - activeTier.offerPrice;
  const cleanDigits = merchantHotline.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanDigits.startsWith('0') ? `88${cleanDigits}` : cleanDigits}`;

  const handleCopyNumber = () => {
    try {
      navigator.clipboard.writeText(merchantHotline);
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;

    const cleanTrx = trxId.trim().toUpperCase() || 'PENDING-VERIFY';

    const newReq: PlanUpgradeRequest = {
      id: `CK-${Math.floor(100000 + Math.random() * 900000)}`,
      requestedPlan: selectedPlan,
      amount: activeTier.offerPrice,
      regularAmount: activeTier.regularPrice,
      discountPercent: activeTier.discountPercent,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      paymentMethod,
      trxId: cleanTrx,
      createdAt: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending',
    };

    onSubmitRequest(newReq);
    setSubmittedRequest(newReq);
  };

  return (
    <div className="fixed inset-0 z-[80] bg-[#F7FAFC] text-black overflow-y-auto flex flex-col antialiased">
      {/* Clean Checkout Top Bar */}
      <header className="sticky top-0 z-10 bg-white border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1140px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] border border-[#CBD5E1] bg-white hover:bg-[#003366] text-[#003366] hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>ফিরে যান</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                alt="Code Karigor"
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-[#E2E8F0] shrink-0 hidden sm:block"
              />
              <span className="font-display text-sm sm:text-base font-extrabold text-[#003366] truncate">
                Code Karigor Checkout
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A5568] shrink-0 whitespace-nowrap">
            <Lock className="w-3.5 h-3.5 text-[#003366]" />
            <span>নিরাপদ অর্ডার</span>
          </div>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 w-full max-w-[1140px] mx-auto px-3 sm:px-6 py-8 sm:py-12">
        {submittedRequest ? (
          <div className="max-w-xl mx-auto bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-9 space-y-6 shadow-sm">
            <div className="flex items-start gap-4 border-b border-[#E2E8F0] pb-5">
              <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-emerald-700">অর্ডার ইনভয়েস তৈরি হয়েছে</p>
                <h2 className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366]">
                  ধন্যবাদ, {submittedRequest.clientName}
                </h2>
                <p className="text-xs sm:text-sm text-[#4A5568]">
                  আপনার ইনভয়েস আইডি <strong className="font-mono text-[#003366]">{submittedRequest.id}</strong> সংরক্ষিত হয়েছে। যাচাই সম্পন্ন হলেই আপনার প্ল্যান চালু হয়ে যাবে।
                </p>
              </div>
            </div>

            <div className="bg-[#F7FAFC] border border-[#E2E8F0] rounded-[8px] p-4 space-y-2.5 text-xs sm:text-sm text-[#1E293B] tabular-nums">
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5568]">প্ল্যানের নাম</span>
                <strong className="text-[#003366]">
                  {submittedRequest.requestedPlan === 'permanent'
                    ? 'পার্মানেন্ট লাইসেন্স (চিরস্থায়ী)'
                    : 'মাসিক প্রো প্ল্যান'}
                </strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5568]">প্রদেয় মূল্য (৮৭% ছাড়ে)</span>
                <strong className="text-[#003366]">৳{submittedRequest.amount}</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5568]">পেমেন্ট মাধ্যম</span>
                <span className="font-semibold uppercase">{submittedRequest.paymentMethod}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5568]">TrxID / রেফারেন্স</span>
                <span className="font-mono font-semibold">{submittedRequest.trxId}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#4A5568]">মোবাইল নম্বর</span>
                <span className="font-mono font-semibold">{submittedRequest.clientPhone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${waHref}?text=${encodeURIComponent(
                  `আসসালামু আলাইকুম, আমি Code Karigor-এ প্ল্যান অর্ডার করেছি।\nইনভয়েস: #${submittedRequest.id}\nপ্ল্যান: ${
                    submittedRequest.requestedPlan === 'permanent' ? 'পার্মানেন্ট (৳১৯৯)' : 'মাসিক (৳৪৯)'
                  }\nমাধ্যম: ${submittedRequest.paymentMethod.toUpperCase()}\nTrxID: ${submittedRequest.trxId}\nনাম: ${submittedRequest.clientName}\nফোন: ${submittedRequest.clientPhone}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 bg-[#25D366] hover:bg-[#1fb857] text-white text-xs sm:text-sm font-bold rounded-[6px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>হোয়াটসঅ্যাপে ইনভয়েস কনফার্ম করুন</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-6 bg-[#003366] hover:bg-[#002244] text-white text-xs sm:text-sm font-bold rounded-[6px] cursor-pointer transition-colors"
              >
                ড্যাশবোর্ডে ফিরুন
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Plan Selection & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <p className="font-display text-xs font-bold text-[#FD7F30] uppercase tracking-wide">
                  Plan Selection · 87% Launch Offer
                </p>
                <h1 className="font-bn-display text-2xl sm:text-3xl font-bold text-[#003366] leading-snug">
                  প্ল্যান বেছে নিয়ে আপনার স্টোর স্থায়ী করুন
                </h1>
                <p className="text-sm text-[#4A5568]">
                  ৩ দিনের ফ্রি ট্রায়ালের পর আপনার ব্যবসার প্রয়োজন অনুযায়ী মাসিক অথবা এককালীন পার্মানেন্ট লাইসেন্স বেছে নিন।
                </p>
              </div>

              {/* Clean 2-Option Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('monthly')}
                  className={`p-5 rounded-[10px] border-2 text-left transition cursor-pointer flex flex-col justify-between gap-3 ${
                    selectedPlan === 'monthly'
                      ? 'border-[#003366] bg-white shadow-sm'
                      : 'border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-[#4A5568]">মাসিক প্রো</span>
                      <span className="text-[#FD7F30]">৮৭% ছাড়</span>
                    </div>
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-2xl font-extrabold text-[#003366]">৳৪৯</span>
                      <span className="text-xs text-[#4A5568]">/ প্রতি মাসে</span>
                      <span className="text-xs line-through text-[#718096]">৳৩৭৯</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#4A5568]">
                    মাসিক সাবস্ক্রিপশনে লাইভ হোস্টিং ও আনলিমিটেড অর্ডার গ্রহণ।
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('permanent')}
                  className={`p-5 rounded-[10px] border-2 text-left transition cursor-pointer flex flex-col justify-between gap-3 ${
                    selectedPlan === 'permanent'
                      ? 'border-[#FD7F30] bg-white shadow-sm'
                      : 'border-[#E2E8F0] bg-white/80 hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-[#003366]">পার্মানেন্ট (জনপ্রিয়)</span>
                      <span className="text-[#FD7F30]">৮৭% ছাড়</span>
                    </div>
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-2xl font-extrabold text-[#003366]">৳১৯৯</span>
                      <span className="text-xs text-[#4A5568]">এককালীন</span>
                      <span className="text-xs line-through text-[#718096]">৳১,৫৩০</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#4A5568]">
                    একবার পেমেন্টেই আজীবন মালিকানা ও সম্পূর্ণ HTML/ZIP ডাউনলোড।
                  </p>
                </button>
              </div>

              {/* Included Features Summary */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-5 sm:p-6 space-y-4">
                <h2 className="font-bn-display text-base font-bold text-[#003366] border-b border-[#EDF2F7] pb-3">
                  {activeTier.title} প্যাকেজে যা যা থাকছে
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTier.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {!trialActive && onActivateTrial && (
                  <div className="pt-3 border-t border-[#EDF2F7] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#4A5568]">
                      এখনই পেমেন্ট না করে আগে যাচাই করতে চান?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onActivateTrial();
                        onClose();
                      }}
                      className="font-bold text-[#003366] hover:text-[#FD7F30] underline underline-offset-4 cursor-pointer"
                    >
                      আগে ৩ দিনের ফ্রি ট্রায়াল চালু করুন →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Clean Invoice & Payment Form */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#CBD5E1] rounded-[10px] p-5 sm:p-6 space-y-5 shadow-sm">
                <div className="border-b border-[#EDF2F7] pb-3">
                  <h2 className="font-bn-display text-lg font-bold text-[#003366]">
                    অর্ডার ও পেমেন্ট তথ্য
                  </h2>
                  <p className="text-xs text-[#4A5568]">
                    পেমেন্ট শেষে অথবা হোয়াটসঅ্যাপে ইনভয়েস পাঠিয়ে অ্যাক্টিভ করুন
                  </p>
                </div>

                {/* Itemized Price Breakdown */}
                <div className="bg-[#F7FAFC] border border-[#E2E8F0] rounded-[8px] p-4 space-y-2 text-xs sm:text-sm tabular-nums">
                  <div className="flex justify-between text-[#4A5568]">
                    <span>{activeTier.title} (রেগুলার মূল্য)</span>
                    <span>৳{activeTier.regularPrice}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>৮৭% লঞ্চ ডিসকাউন্ট</span>
                    <span>- ৳{savings}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-baseline text-base font-extrabold text-[#003366]">
                    <span>সর্বমোট প্রদেয়</span>
                    <span className="text-xl text-[#FD7F30]">৳{activeTier.offerPrice}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Payment Method Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#003366]">
                      পেমেন্ট মাধ্যম বেছে নিন *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('bkash')}
                        className={`py-2.5 px-3 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition ${
                          paymentMethod === 'bkash'
                            ? 'border-[#E2136E] bg-[#FFF0F6] text-[#E2136E]'
                            : 'border-[#E2E8F0] bg-white text-[#4A5568]'
                        }`}
                      >
                        bKash (বিকাশ)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('nagad')}
                        className={`py-2.5 px-3 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition ${
                          paymentMethod === 'nagad'
                            ? 'border-[#F6921E] bg-[#FFF7ED] text-[#C2410C]'
                            : 'border-[#E2E8F0] bg-white text-[#4A5568]'
                        }`}
                      >
                        Nagad (নগদ)
                      </button>
                    </div>
                  </div>

                  {/* Merchant Number Box with Copy */}
                  <div className="border border-[#E2E8F0] rounded-[8px] p-3.5 bg-[#F8FAFC] space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#4A5568]">
                        {paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} Send Money নম্বর:
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003366] hover:text-[#FD7F30] cursor-pointer"
                      >
                        {copiedNumber ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>নম্বর কপি</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="font-mono text-base font-extrabold text-[#003366] tracking-wide tabular-nums">
                      {merchantHotline}
                    </div>
                    <p className="text-[11px] text-[#4A5568] leading-relaxed">
                      এই নম্বরে <strong>৳{activeTier.offerPrice}</strong> Send Money করে নিচের ফর্মটি সাবমিট করুন (অথবা সরাসরি ইনভয়েস পাঠিয়ে হোয়াটসঅ্যাপে পেমেন্ট করুন)।
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-[#003366]">
                        আপনার নাম *
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="আপনার পুরো নাম লিখুন"
                        className="w-full h-10 px-3 rounded-[6px] border border-[#CBD5E1] text-sm text-black focus:outline-none focus:border-[#003366]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-[#003366]">
                        আপনার WhatsApp / মোবাইল নম্বর *
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full h-10 px-3 rounded-[6px] border border-[#CBD5E1] text-sm text-black font-mono focus:outline-none focus:border-[#003366]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-[#003366]">
                        Transaction ID / TrxID (ঐচ্ছিক)
                      </label>
                      <input
                        type="text"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="পেমেন্ট করা থাকলে TrxID লিখুন"
                        className="w-full h-10 px-3 rounded-[6px] border border-[#CBD5E1] text-sm text-black font-mono uppercase focus:outline-none focus:border-[#003366]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-[#FD7F30] hover:bg-[#003366] text-white font-bold text-sm rounded-[6px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {selectedPlan === 'permanent'
                        ? '৳১৯৯ অর্ডার সম্পন্ন করুন'
                        : '৳৪৯/মাস অর্ডার সম্পন্ন করুন'}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
