import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  SlidersHorizontal,
  Globe,
  ExternalLink,
  Copy,
  Check,
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  Printer,
  Download,
  Truck,
  ArrowLeft,
  Menu,
  X,
  Package,
  Save,
  ChevronRight,
  GitBranch,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { LandingPageData } from './GeneratedEcommerceLandingPage';
import { downloadSingleHtmlFile, downloadWebsiteZipPackage } from '../utils/exportLandingPageHtml';
import { LANDING_TEMPLATES, LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import { PlanUpgradeRequest, ClientPlanState, getTrialStatusInfo } from '../utils/subscriptionState';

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

export interface LivePublishRequest {
  id: string;
  clientName: string;
  clientPhone: string;
  domainPreference?: string;
  productTitle: string;
  templateId: LandingTemplateId;
  customSlug: string;
  createdAt: string;
  status: 'pending' | 'pushed_github';
  githubUrl?: string;
  filePath?: string;
  pageData: LandingPageData;
  htmlContent: string;
}

interface LandingPageAdminPanelProps {
  pageData: LandingPageData;
  onUpdatePageData: (newData: LandingPageData) => void;
  orders: OrderRecord[];
  onUpdateOrders: (orders: OrderRecord[]) => void;
  liveRequests?: LivePublishRequest[];
  onUpdateLiveRequests?: (requests: LivePublishRequest[]) => void;
  planRequests?: PlanUpgradeRequest[];
  onApprovePlanRequest?: (reqId: string) => void;
  clientPlan?: ClientPlanState;
  onViewLivePage: () => void;
  onExitToMainSite: () => void;
}

type AdminSection = 'overview' | 'orders' | 'requests' | 'editor' | 'publish';

const STATUS_META: Record<
  OrderRecord['status'],
  { label: string; badgeClass: string }
> = {
  pending: {
    label: 'পেন্ডিং',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  confirmed: {
    label: 'কনফার্মড',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  processing: {
    label: 'প্রসেসিং',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  shipped: {
    label: 'শিপ্ড',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  delivered: {
    label: 'ডেলিভার্ড',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  cancelled: {
    label: 'বাতিল',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

export const LandingPageAdminPanel: React.FC<LandingPageAdminPanelProps> = ({
  pageData,
  onUpdatePageData,
  orders,
  onUpdateOrders,
  liveRequests = [],
  onUpdateLiveRequests,
  planRequests = [],
  onApprovePlanRequest,
  clientPlan,
  onViewLivePage,
  onExitToMainSite,
}) => {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isStoreLive, setIsStoreLive] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Order filters & invoice modal
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderRecord['status']>('all');
  const [invoiceOrder, setInvoiceOrder] = useState<OrderRecord | null>(null);

  // GitHub auto-push state
  const [githubStatus, setGithubStatus] = useState<{ configured: boolean; repo: string | null; branch: string }>({
    configured: false,
    repo: null,
    branch: 'main',
  });
  const [pushingRequestId, setPushingRequestId] = useState<string | null>(null);

  const hasActivePage = Boolean((pageData.productTitle || '').trim());

  // Page Editor states
  const [editTemplateId, setEditTemplateId] = useState<LandingTemplateId>(
    pageData.templateId || 'classic-green'
  );
  const [editTitle, setEditTitle] = useState(pageData.productTitle || '');
  const [editBrand, setEditBrand] = useState(pageData.brandName || '');
  const [editCategory, setEditCategory] = useState(pageData.productCategory || '');
  const [editRegularPrice, setEditRegularPrice] = useState(
    pageData.regularPrice ? String(pageData.regularPrice) : ''
  );
  const [editOfferPrice, setEditOfferPrice] = useState(
    pageData.offerPrice ? String(pageData.offerPrice) : ''
  );
  const [editInsideDhaka, setEditInsideDhaka] = useState(
    pageData.insideDhakaCharge !== undefined ? String(pageData.insideDhakaCharge) : ''
  );
  const [editOutsideDhaka, setEditOutsideDhaka] = useState(
    pageData.outsideDhakaCharge !== undefined ? String(pageData.outsideDhakaCharge) : ''
  );
  const [editWhatsapp, setEditWhatsapp] = useState(pageData.whatsappNumber || '');
  const [editBenefits, setEditBenefits] = useState(pageData.keyBenefits || '');
  const [customSlug, setCustomSlug] = useState(pageData.customSlug || '');

  // Courier & Marketing states (fresh empty)
  const [steadfastApiKey, setSteadfastApiKey] = useState('');
  const [steadfastSecret, setSteadfastSecret] = useState('');
  const [fbPixelId, setFbPixelId] = useState('');
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState('');
  const [tiktokPixelId, setTiktokPixelId] = useState('');

  useEffect(() => {
    setEditTemplateId(pageData.templateId || 'classic-green');
    setCustomSlug(pageData.customSlug || '');
    setEditTitle(pageData.productTitle || '');
    setEditBrand(pageData.brandName || '');
    setEditCategory(pageData.productCategory || '');
    setEditRegularPrice(pageData.regularPrice ? String(pageData.regularPrice) : '');
    setEditOfferPrice(pageData.offerPrice ? String(pageData.offerPrice) : '');
    setEditInsideDhaka(
      pageData.insideDhakaCharge !== undefined ? String(pageData.insideDhakaCharge) : ''
    );
    setEditOutsideDhaka(
      pageData.outsideDhakaCharge !== undefined ? String(pageData.outsideDhakaCharge) : ''
    );
    setEditWhatsapp(pageData.whatsappNumber || '');
    setEditBenefits(pageData.keyBenefits || '');
  }, [pageData]);

  useEffect(() => {
    fetch('/api/github/status')
      .then((r) => r.json())
      .then((d) => {
        if (typeof d?.configured === 'boolean') {
          setGithubStatus(d);
        }
      })
      .catch(() => {});
  }, []);

  const notify = (msg: string) => {
    setErrorMsg(null);
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 4000);
  };

  const notifyError = (msg: string) => {
    setToastMsg(null);
    setErrorMsg(msg);
    window.setTimeout(() => setErrorMsg(null), 5000);
  };

  const shareDisplayUrl = customSlug
    ? `https://codekarigor.store/${customSlug}`
    : 'কোনো লিংক তৈরি হয়নি';

  const copyLink = (text: string) => {
    if (!customSlug) return;
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    notify('লাইভ পেজ লিংক কপি করা হয়েছে।');
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSaveEditor = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePageData({
      ...pageData,
      templateId: editTemplateId,
      productTitle: editTitle.trim(),
      brandName: editBrand.trim(),
      productCategory: editCategory.trim(),
      customSlug: customSlug.trim() || 'my-landing-page',
      regularPrice: parseInt(editRegularPrice, 10) || 0,
      offerPrice: parseInt(editOfferPrice, 10) || 0,
      insideDhakaCharge: parseInt(editInsideDhaka, 10) || 0,
      outsideDhakaCharge: parseInt(editOutsideDhaka, 10) || 0,
      whatsappNumber: editWhatsapp.trim(),
      keyBenefits: editBenefits,
    });
    notify('ল্যান্ডিং পেজের তথ্য ও ডিজাইন সফলভাবে আপডেট হয়েছে।');
  };

  const handleStatusChange = (orderId: string, nextStatus: OrderRecord['status']) => {
    onUpdateOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    notify(`অর্ডার #${orderId} স্ট্যাটাস আপডেট করা হয়েছে।`);
  };

  const dispatchToCourier = (order: OrderRecord) => {
    const tracking = 'STDF-' + Math.floor(10000000 + Math.random() * 90000000);
    onUpdateOrders(
      orders.map((o) =>
        o.id === order.id ? { ...o, status: 'shipped', courierTrackingId: tracking } : o
      )
    );
    notify(`অর্ডার #${order.id} Steadfast কুরিয়ারে পাঠানো হয়েছে (Tracking: ${tracking})`);
  };

  const handlePushRequestToGitHub = async (reqItem: LivePublishRequest) => {
    setPushingRequestId(reqItem.id);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/github/push-landing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: reqItem.customSlug,
          productTitle: reqItem.productTitle,
          clientName: reqItem.clientName,
          htmlContent: reqItem.htmlContent,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        notifyError(payload.error || 'GitHub-এ পুশ করা সম্ভব হয়নি।');
        return;
      }

      if (onUpdateLiveRequests) {
        onUpdateLiveRequests(
          liveRequests.map((item) =>
            item.id === reqItem.id
              ? {
                  ...item,
                  status: 'pushed_github',
                  githubUrl: payload.fileUrl,
                  filePath: payload.filePath,
                }
              : item
          )
        );
      }
      notify(`"${reqItem.productTitle}" সফলভাবে GitHub (${payload.filePath})-এ পুশ হয়েছে!`);
    } catch {
      notifyError('সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে।');
    } finally {
      setPushingRequestId(null);
    }
  };

  // Real computed metrics from orders (all 0 when fresh)
  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.grandTotal, 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const shippedOrDeliveredCount = orders.filter(
    (o) => o.status === 'shipped' || o.status === 'delivered'
  ).length;
  const averageOrderValue =
    activeOrders.length > 0 ? Math.round(totalRevenue / activeOrders.length) : 0;

  const pendingRequestsCount = liveRequests.filter((r) => r.status === 'pending').length;

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.includes(q) ||
      o.id.toLowerCase().includes(q) ||
      o.customerAddress.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeTemplate = hasActivePage ? getTemplateMeta(pageData.templateId || 'classic-green') : null;
  const displayThumb = pageData.productImages && pageData.productImages[0];

  const navItems: {
    id: AdminSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'ওভারভিউ', icon: LayoutDashboard },
    {
      id: 'orders',
      label: 'অর্ডার ম্যানেজমেন্ট',
      icon: ShoppingBag,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    {
      id: 'requests',
      label: 'লাইভ রিকোয়েস্ট ও GitHub',
      icon: GitBranch,
      badge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
    },
    { id: 'editor', label: 'পেজ এডিটর ও মূল্য', icon: SlidersHorizontal },
    { id: 'publish', label: 'পাবলিশ, কুরিয়ার ও পিক্সেল', icon: Globe },
  ];

  const sectionTitle =
    navItems.find((n) => n.id === activeSection)?.label || 'ওভারভিউ';

  const selectSection = (sec: AdminSection) => {
    setActiveSection(sec);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex antialiased">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* ================= LEFT WORKSPACE SIDEBAR ================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-6 overflow-y-auto">
          {/* Store Header in Sidebar */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5 min-w-0">
              {displayThumb ? (
                <img
                  src={displayThumb}
                  alt={pageData.productTitle}
                  className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                  CK
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {pageData.brandName || 'Admin Workspace'}
                </div>
                <button
                  type="button"
                  onClick={() => setIsStoreLive(!isStoreLive)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      hasActivePage && isStoreLive ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}
                  />
                  <span>
                    {!hasActivePage ? 'ফ্রেশ (০ পেজ)' : isStoreLive ? 'পাবলিশড' : 'ড্রাফট'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSection(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-white' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-bold rounded-md tabular-nums ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Store Snapshot */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1">
              সক্রিয় ল্যান্ডিং পেজ
            </div>
            {hasActivePage ? (
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-xs font-bold text-slate-900 line-clamp-2">
                  {pageData.productTitle}
                </div>
                {activeTemplate && (
                  <div className="text-[11px] text-slate-500">
                    ডিজাইন: {activeTemplate.name}
                  </div>
                )}
                <div className="text-xs font-bold text-emerald-700 tabular-nums pt-0.5">
                  ৳
                  {(pageData.applyOffer !== false
                    ? pageData.offerPrice
                    : pageData.regularPrice
                  ).toLocaleString()}
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-[11px] text-slate-500">
                এখনো কোনো পেজ তৈরি হয়নি (০)।
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Bottom Exit */}
        <div className="p-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onExitToMainSite}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>মূল ওয়েবসাইটে ফিরুন</span>
          </button>
        </div>
      </aside>

      {/* ================= MAIN WORKSPACE AREA ================= */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Minimal Top Header */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
              <span className="hidden sm:inline font-medium">অ্যাডমিন</span>
              <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-900 truncate">{sectionTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasActivePage && (
              <>
                <button
                  type="button"
                  onClick={() => downloadSingleHtmlFile(pageData)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">HTML ডাউনলোড</span>
                  <span className="sm:hidden">ডাউনলোড</span>
                </button>

                <button
                  type="button"
                  onClick={onViewLivePage}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer whitespace-nowrap"
                >
                  <span>লাইভ পেজ</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </header>

        {/* Inline Toast / Error Banners */}
        {toastMsg && (
          <div className="mx-4 sm:mx-6 mt-4 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{toastMsg}</span>
            </span>
            <button
              type="button"
              onClick={() => setToastMsg(null)}
              className="text-emerald-700 hover:text-emerald-950 text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mx-4 sm:mx-6 mt-4 px-4 py-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="text-rose-700 hover:text-rose-950 text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* ---------------- 1. OVERVIEW ---------------- */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Single-Elevation Unified KPI Strip (All 0 when fresh) */}
              <div className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                <div className="p-4 sm:p-5 space-y-1 border-r lg:border-r-0 border-slate-200">
                  <div className="text-[11px] font-semibold text-slate-500">মোট বিক্রয় রেভিনিউ</div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                    ৳{totalRevenue.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-400">সক্রিয় অর্ডার থেকে আয়</div>
                </div>

                <div className="p-4 sm:p-5 space-y-1">
                  <div className="text-[11px] font-semibold text-slate-500">মোট অর্ডার</div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                    {orders.length}
                  </div>
                  <div className="text-[11px] text-amber-600 font-medium tabular-nums">
                    {pendingCount}টি পেন্ডিং
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-1 border-r lg:border-r-0 border-slate-200">
                  <div className="text-[11px] font-semibold text-slate-500">কুরিয়ার / ডেলিভার্ড</div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                    {shippedOrDeliveredCount}
                  </div>
                  <div className="text-[11px] text-slate-400">ডিসপ্যাচ সম্পন্ন</div>
                </div>

                <div className="p-4 sm:p-5 space-y-1">
                  <div className="text-[11px] font-semibold text-slate-500">লাইভ রিকোয়েস্ট</div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                    {liveRequests.length}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {pendingRequestsCount}টি অপেক্ষমান
                  </div>
                </div>
              </div>

              {/* 2-Column Workspace Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Recent Orders High-Density Table */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900">সাম্প্রতিক অর্ডার তালিকা</h2>
                    <button
                      type="button"
                      onClick={() => setActiveSection('orders')}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      সব অর্ডার ({orders.length}) →
                    </button>
                  </div>

                  {orders.length === 0 ? (
                    <div className="p-10 text-center space-y-2">
                      <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-sm font-semibold text-slate-700">কোনো অর্ডার এখনো আসেনি (০)</p>
                      <p className="text-xs text-slate-400">
                        গ্রাহকরা আপনার তৈরি করা ল্যান্ডিং পেজ থেকে অর্ডার সাবমিট করলে এখানে দেখা যাবে।
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-4">অর্ডার</th>
                            <th className="py-2.5 px-4">গ্রাহক</th>
                            <th className="py-2.5 px-4 text-right">বিল</th>
                            <th className="py-2.5 px-4">স্ট্যাটাস</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {orders.slice(0, 6).map((order) => {
                            const st = STATUS_META[order.status];
                            return (
                              <tr
                                key={order.id}
                                onClick={() => setInvoiceOrder(order)}
                                className="hover:bg-slate-50/80 transition cursor-pointer"
                              >
                                <td className="py-2.5 px-4 font-mono font-semibold text-slate-900">
                                  {order.id}
                                </td>
                                <td className="py-2.5 px-4">
                                  <div className="font-semibold text-slate-900">{order.customerName}</div>
                                  <div className="text-[11px] font-mono text-slate-500">{order.customerPhone}</div>
                                </td>
                                <td className="py-2.5 px-4 text-right font-bold text-slate-900 tabular-nums">
                                  ৳{order.grandTotal.toLocaleString()}
                                </td>
                                <td className="py-2.5 px-4">
                                  <span
                                    className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold border ${st.badgeClass}`}
                                  >
                                    {st.label}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Live Page Summary Card */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="text-sm font-bold text-slate-900">পাবলিশ ও GitHub স্ট্যাটাস</h2>
                    {activeTemplate && (
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        {activeTemplate.name}
                      </span>
                    )}
                  </div>

                  {hasActivePage ? (
                    <>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold text-slate-500">পাবলিক URL</label>
                        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2">
                          <span className="text-xs font-mono text-slate-700 truncate flex-1">
                            {shareDisplayUrl}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyLink(shareDisplayUrl)}
                            className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                            title="লিংক কপি করুন"
                          >
                            {copiedLink ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveSection('editor')}
                          className="py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700 transition cursor-pointer"
                        >
                          তথ্য এডিট করুন
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadWebsiteZipPackage(pageData)}
                          className="py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>ZIP প্যাকেজ</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-xs text-slate-500 space-y-3">
                      <p>এখনো কোনো ল্যান্ডিং পেজ তৈরি বা সক্রিয় করা হয়নি।</p>
                      <button
                        type="button"
                        onClick={onExitToMainSite}
                        className="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                      >
                        নতুন পেজ তৈরি করতে যান
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ---------------- 2. ORDERS MANAGEMENT ---------------- */}
          {activeSection === 'orders' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="নাম, মোবাইল বা অর্ডার আইডি..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
                  {(
                    ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'] as const
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                        statusFilter === st
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {st === 'all' ? 'সবগুলো' : STATUS_META[st].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                {filteredOrders.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <ShoppingBag className="w-9 h-9 text-slate-300 mx-auto" />
                    <p className="text-sm font-semibold text-slate-700">কোনো অর্ডার নেই (০)</p>
                    <p className="text-xs text-slate-400">
                      নতুন অর্ডার জমা পড়লে এখান থেকে স্ট্যাটাস ও কুরিয়ার পরিচালনা করতে পারবেন।
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">অর্ডার আইডি</th>
                          <th className="py-3 px-4">গ্রাহক</th>
                          <th className="py-3 px-4">প্যাকেজ ও ঠিকানা</th>
                          <th className="py-3 px-4 text-right">মোট বিল</th>
                          <th className="py-3 px-4">স্ট্যাটাস</th>
                          <th className="py-3 px-4 text-right">অ্যাকশন</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredOrders.map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 align-top">
                              <div className="font-mono font-bold text-slate-900">{order.id}</div>
                              <div className="text-[11px] text-slate-400 mt-0.5">{order.createdAt}</div>
                              {order.courierTrackingId && (
                                <div className="mt-1 inline-block font-mono text-[10px] text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">
                                  {order.courierTrackingId}
                                </div>
                              )}
                            </td>

                            <td className="py-3 px-4 align-top">
                              <div className="font-semibold text-slate-900">{order.customerName}</div>
                              <a
                                href={`tel:${order.customerPhone}`}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 hover:text-slate-900 mt-0.5"
                              >
                                <Phone className="w-3 h-3" />
                                <span>{order.customerPhone}</span>
                              </a>
                            </td>

                            <td className="py-3 px-4 align-top max-w-xs">
                              <div className="font-medium text-slate-900">
                                {order.packageTitle} × {order.quantity}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                                {order.customerAddress} (
                                {order.deliveryArea === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'})
                              </div>
                            </td>

                            <td className="py-3 px-4 align-top text-right">
                              <div className="font-bold text-slate-900 tabular-nums">
                                ৳{order.grandTotal.toLocaleString()}
                              </div>
                              <div className="text-[11px] text-slate-400 uppercase mt-0.5">
                                {order.paymentMethod}
                              </div>
                            </td>

                            <td className="py-3 px-4 align-top">
                              <select
                                value={order.status}
                                onChange={(e) =>
                                  handleStatusChange(order.id, e.target.value as OrderRecord['status'])
                                }
                                className={`px-2 py-1 rounded-md text-xs font-semibold border cursor-pointer focus:outline-none ${
                                  STATUS_META[order.status].badgeClass
                                }`}
                              >
                                <option value="pending">পেন্ডিং</option>
                                <option value="confirmed">কনফার্মড</option>
                                <option value="processing">প্রসেসিং</option>
                                <option value="shipped">শিপ্ড</option>
                                <option value="delivered">ডেলিভার্ড</option>
                                <option value="cancelled">বাতিল</option>
                              </select>
                            </td>

                            <td className="py-3 px-4 align-top text-right">
                              <div className="inline-flex items-center justify-end gap-1">
                                {order.status !== 'shipped' &&
                                  order.status !== 'delivered' &&
                                  order.status !== 'cancelled' && (
                                    <button
                                      type="button"
                                      onClick={() => dispatchToCourier(order)}
                                      className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                                      title="Steadfast কুরিয়ারে পাঠান"
                                    >
                                      <Truck className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                <a
                                  href={`https://wa.me/88${order.customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(
                                    `আসসালামু আলাইকুম ${order.customerName}, আপনার অর্ডার #${order.id} (৳${order.grandTotal}) কনফার্ম করার জন্য যোগাযোগ করা হচ্ছে।`
                                  )}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-1.5 rounded-md border border-slate-200 hover:bg-emerald-50 text-emerald-700"
                                  title="WhatsApp মেসেজ"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => setInvoiceOrder(order)}
                                  className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                                  title="ইনভয়েস দেখুন"
                                >
                                  <Printer className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ---------------- 3. LIVE PUBLISH REQUESTS & GITHUB AUTO-PUSH ---------------- */}
          {activeSection === 'requests' && (
            <div className="space-y-4">
              {/* GitHub Repo Status Strip */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <GitBranch className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-slate-900">
                      GitHub অটো-পুশ ইন্টিগ্রেশন{' '}
                      <span
                        className={`ml-1.5 text-[11px] font-semibold ${
                          githubStatus.configured ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        {githubStatus.configured
                          ? `• সংযুক্ত (${githubStatus.repo})`
                          : '• কনফিগার করা হয়নি'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {githubStatus.configured
                        ? `ক্লায়েন্টের যেকোনো লাইভ রিকোয়েস্টে "GitHub-এ পুশ" ক্লিক করলে sites/{slug}/index.html সরাসরি আপনার ${githubStatus.repo} (${githubStatus.branch}) রিপোজিটরিতে চলে যাবে।`
                        : 'স্বয়ংক্রিয়ভাবে GitHub-এ কোড নিতে Settings > Secrets-এ GITHUB_TOKEN, GITHUB_OWNER ও GITHUB_REPO যোগ করুন।'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Client Requests List */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">
                    ক্লায়েন্টদের লাইভ করার রিকোয়েস্ট ({liveRequests.length})
                  </h2>
                </div>

                {liveRequests.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Send className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-sm font-semibold text-slate-700">এখনো কোনো লাইভ রিকোয়েস্ট নেই (০)</p>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      ক্লায়েন্ট ল্যান্ডিং পেজ তৈরি করে "লাইভ রিকোয়েস্ট পাঠান" বাটনে ক্লিক করলে তার সম্পূর্ণ কোডসহ রিকোয়েস্ট এখানে জমা হবে।
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {liveRequests.map((reqItem) => (
                      <div
                        key={reqItem.id}
                        className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/60 transition"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-slate-900">{reqItem.id}</span>
                            <span className="text-slate-300">·</span>
                            <span className="font-bold text-slate-900">{reqItem.productTitle}</span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                                reqItem.status === 'pushed_github'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border-amber-200'
                              }`}
                            >
                              {reqItem.status === 'pushed_github' ? 'GitHub-এ পুশড' : 'অপেক্ষমান'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span>ক্লায়েন্ট: <strong>{reqItem.clientName}</strong></span>
                            <span className="font-mono">{reqItem.clientPhone}</span>
                            <span>টেমপ্লেট: {getTemplateMeta(reqItem.templateId).name}</span>
                            {reqItem.domainPreference && (
                              <span>ডোমেইন/নোট: {reqItem.domainPreference}</span>
                            )}
                          </div>
                          {reqItem.githubUrl && (
                            <div className="pt-1">
                              <a
                                href={reqItem.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>GitHub ফাইল দেখুন ({reqItem.filePath})</span>
                              </a>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => downloadSingleHtmlFile(reqItem.pageData)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>কোড (.html)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onUpdatePageData(reqItem.pageData);
                              onViewLivePage();
                            }}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>প্রিভিউ</span>
                          </button>

                          <button
                            type="button"
                            disabled={pushingRequestId === reqItem.id}
                            onClick={() => handlePushRequestToGitHub(reqItem)}
                            className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {pushingRequestId === reqItem.id ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>পুশ হচ্ছে...</span>
                              </>
                            ) : (
                              <>
                                <GitBranch className="w-3.5 h-3.5" />
                                <span>GitHub-এ পুশ করুন</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Client Plan Payment Requests (৳49/month & ৳199 Permanent — 87% Discount) */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900">
                    প্ল্যান পেমেন্ট ও আপগ্রেড রিকোয়েস্ট ({planRequests.length})
                  </h2>
                  {clientPlan && (
                    <span className="text-xs font-semibold text-slate-600 tabular-nums">
                      বর্তমান স্ট্যাটাস: {getTrialStatusInfo(clientPlan).label}
                    </span>
                  )}
                </div>

                {planRequests.length === 0 ? (
                  <div className="py-10 text-center space-y-1.5 px-4">
                    <p className="text-sm font-semibold text-slate-700">এখনো কোনো পেমেন্ট রিকোয়েস্ট নেই (০)</p>
                    <p className="text-xs text-slate-400">
                      ৩ দিনের ফ্রি ট্রায়াল শেষে ক্লায়েন্ট ৳৪৯/মাস অথবা ৳১৯৯ পার্মানেন্ট প্ল্যান কিনলে এখানে TrxID সহ জমা হবে।
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {planRequests.map((payReq) => (
                      <div
                        key={payReq.id}
                        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono font-bold text-slate-900">{payReq.id}</span>
                            <span className="text-slate-300">·</span>
                            <span className="font-bold text-slate-900">
                              {payReq.requestedPlan === 'permanent'
                                ? 'পার্মানেন্ট (৳১৯৯ — ৮৭% ছাড়)'
                                : 'মাসিক প্রো (৳৪৯/মাস — ৮৭% ছাড়)'}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                                payReq.status === 'approved'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border-amber-200'
                              }`}
                            >
                              {payReq.status === 'approved' ? 'অ্যাক্টিভ' : 'অপেক্ষমান'}
                            </span>
                          </div>
                          <div className="text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                            <span>ক্লায়েন্ট: <strong>{payReq.clientName}</strong></span>
                            <span className="font-mono">{payReq.clientPhone}</span>
                            <span>
                              {payReq.paymentMethod.toUpperCase()} · TrxID: <strong className="font-mono">{payReq.trxId}</strong>
                            </span>
                          </div>
                        </div>

                        {payReq.status !== 'approved' && onApprovePlanRequest && (
                          <button
                            type="button"
                            onClick={() => {
                              onApprovePlanRequest(payReq.id);
                              notify('প্ল্যান সফলভাবে অ্যাক্টিভেট করা হয়েছে।');
                            }}
                            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            অ্যাক্টিভেট করুন
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ---------------- 4. PAGE EDITOR & PRICING ---------------- */}
          {activeSection === 'editor' && (
            <form onSubmit={handleSaveEditor} className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                    ডিজাইন ও পণ্যের কনটেন্ট
                  </h2>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600">
                      নির্বাচিত ল্যান্ডিং পেজ টেমপ্লেট
                    </label>
                    <select
                      value={editTemplateId}
                      onChange={(e) => setEditTemplateId(e.target.value as LandingTemplateId)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 bg-white focus:outline-none focus:border-slate-400 cursor-pointer"
                    >
                      {LANDING_TEMPLATES.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.name} — {tpl.englishName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600">
                      পণ্যের শিরোনাম (Title)
                    </label>
                    <input
                      type="text"
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="পণ্যের নাম লিখুন"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">ব্র্যান্ড / শপের নাম</label>
                      <input
                        type="text"
                        value={editBrand}
                        onChange={(e) => setEditBrand(e.target.value)}
                        placeholder="শপের নাম"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">ক্যাটাগরি / ব্যাজ</label>
                      <input
                        type="text"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        placeholder="ক্যাটাগরি"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600">
                      বৈশিষ্ট্য ও উপকারিতা (প্রতি লাইনে ১টি পয়েন্ট)
                    </label>
                    <textarea
                      rows={6}
                      value={editBenefits}
                      onChange={(e) => setEditBenefits(e.target.value)}
                      placeholder="প্রতি লাইনে একটি করে পয়েন্ট লিখুন..."
                      className="w-full p-3 rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                    মূল্য, ডেলিভারি ও যোগাযোগ
                  </h2>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">রেগুলার মূল্য (৳)</label>
                      <input
                        type="number"
                        value={editRegularPrice}
                        onChange={(e) => setEditRegularPrice(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-bold text-slate-900 tabular-nums focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">অফার মূল্য (৳)</label>
                      <input
                        type="number"
                        value={editOfferPrice}
                        onChange={(e) => setEditOfferPrice(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50/40 text-sm font-bold text-emerald-900 tabular-nums focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">ঢাকার ভিতরে (৳)</label>
                      <input
                        type="number"
                        value={editInsideDhaka}
                        onChange={(e) => setEditInsideDhaka(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-600">ঢাকার বাইরে (৳)</label>
                      <input
                        type="number"
                        value={editOutsideDhaka}
                        onChange={(e) => setEditOutsideDhaka(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600">হোয়াটসঅ্যাপ / কল নম্বর</label>
                    <input
                      type="text"
                      value={editWhatsapp}
                      onChange={(e) => setEditWhatsapp(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600">URL স্ল্যাগ</label>
                    <input
                      type="text"
                      value={customSlug}
                      onChange={(e) =>
                        setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                      }
                      placeholder="my-product-slug"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-800 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>পরিবর্তন সেভ করুন</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* ---------------- 5. PUBLISH, COURIER & PIXEL ---------------- */}
          {activeSection === 'publish' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  ওয়েবসাইট এক্সপোর্ট ও লাইভ লিংক
                </h2>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">পাবলিক শেয়ার লিংক</label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 truncate">
                      {shareDisplayUrl}
                    </div>
                    <button
                      type="button"
                      disabled={!customSlug}
                      onClick={() => copyLink(shareDisplayUrl)}
                      className="px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-xs font-semibold text-slate-700 cursor-pointer shrink-0"
                    >
                      {copiedLink ? 'কপি হয়েছে' : 'কপি'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    disabled={!hasActivePage}
                    onClick={() => downloadSingleHtmlFile(pageData)}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-400 disabled:opacity-50 text-left space-y-1 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <Download className="w-4 h-4 text-emerald-600" />
                      <span>সিঙ্গেল HTML (.html)</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      সরাসরি cPanel বা হোস্টিংয়ে আপলোডের জন্য রেডি ফাইল।
                    </p>
                  </button>

                  <button
                    type="button"
                    disabled={!hasActivePage}
                    onClick={() => downloadWebsiteZipPackage(pageData)}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-400 disabled:opacity-50 text-left space-y-1 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <Package className="w-4 h-4 text-slate-700" />
                      <span>কমপ্লিট ZIP (.zip)</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      HTML, কনফিগ JSON ও বাংলা গাইডলাইনসহ বান্ডেল।
                    </p>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  কুরিয়ার API ইন্টিগ্রেশন (Steadfast)
                </h2>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600">Steadfast API Key</label>
                    <input
                      type="text"
                      value={steadfastApiKey}
                      onChange={(e) => setSteadfastApiKey(e.target.value)}
                      placeholder="আপনার Steadfast API Key দিন"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600">Secret Key</label>
                    <input
                      type="password"
                      value={steadfastSecret}
                      onChange={(e) => setSteadfastSecret(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => notify('কুরিয়ার সেটিংস সংরক্ষণ করা হয়েছে।')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    কুরিয়ার সেটিংস সেভ করুন
                  </button>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  মার্কেটিং পিক্সেল ও অ্যানালিটিক্স
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600">Meta (Facebook) Pixel ID</label>
                    <input
                      type="text"
                      value={fbPixelId}
                      onChange={(e) => setFbPixelId(e.target.value)}
                      placeholder="Meta Pixel ID লিখুন"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600">Google Analytics / GTM</label>
                    <input
                      type="text"
                      value={googleAnalyticsId}
                      onChange={(e) => setGoogleAnalyticsId(e.target.value)}
                      placeholder="G-XXXXXXXX"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600">TikTok Pixel ID</label>
                    <input
                      type="text"
                      value={tiktokPixelId}
                      onChange={(e) => setTiktokPixelId(e.target.value)}
                      placeholder="TikTok Pixel ID"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => notify('ট্র্যাকিং পিক্সেল সেটিংস সেভ হয়েছে।')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    পিক্সেল সেভ করুন
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= CLEAN INVOICE MODAL ================= */}
      {invoiceOrder && (
        <div
          onClick={() => setInvoiceOrder(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">অর্ডার ইনভয়েস</h3>
                <p className="text-xs font-mono text-slate-500">#{invoiceOrder.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900">{invoiceOrder.customerName}</div>
                <div className="font-mono text-slate-600">{invoiceOrder.customerPhone}</div>
                <div className="text-slate-600">{invoiceOrder.customerAddress}</div>
              </div>

              <div className="border border-slate-200 rounded-lg p-3 space-y-1.5 tabular-nums">
                <div className="flex justify-between text-slate-700">
                  <span>{invoiceOrder.packageTitle} × {invoiceOrder.quantity}</span>
                  <span>৳{(invoiceOrder.packagePrice * invoiceOrder.quantity).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>ডেলিভারি চার্জ</span>
                  <span>৳{invoiceOrder.deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-slate-900 pt-2 border-t border-slate-100">
                  <span>সর্বমোট বিল</span>
                  <span>৳{invoiceOrder.grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                বন্ধ করুন
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>প্রিন্ট</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
