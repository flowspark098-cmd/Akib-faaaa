import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2, 
  Send, ChevronDown, ChevronUp, Sparkles, MessageSquare 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: 'computer-design',
    budget: '$5,000 - $10,000',
    timeline: 'Within 30 Days',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is Code Karigor’s typical project turnaround?',
      a: 'Most custom website designs and high-conversion e-commerce builds launch within 3 to 5 weeks. For complex enterprise web apps or multi-location platforms, we work in structured 2-week agile sprints with bi-weekly client demo handovers.',
    },
    {
      q: 'How does your pricing model work?',
      a: 'We provide transparent, fixed-price project milestones with zero surprise invoices. Baseline projects start at $3,500, with comprehensive enterprise architecture typically ranging from $6,500 to $15,000+ depending on custom API integrations and data scope.',
    },
    {
      q: 'Do you use off-the-shelf templates or build custom code?',
      a: '100% bespoke architecture. Every line of React, TypeScript, and Tailwind CSS is written specifically for your brand’s conversion goals. We never use bloated pre-made WordPress themes or unmaintainable page builders.',
    },
    {
      q: 'What ongoing support do you provide after launch?',
      a: 'Every deployment includes our 30-day post-launch warranty and 24/7 emergency server SLA. We also offer monthly retainer packages covering continuous Core Web Vitals optimization, feature expansion, and security updates.',
    },
    {
      q: 'Can you migrate or redesign our existing e-commerce store?',
      a: 'Yes. We specialize in headless e-commerce migrations (Shopify, Stripe, WooCommerce) to high-speed modern React/Next.js frontends, preserving all existing customer accounts, order history, and SEO search rankings.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please provide your name and email address.');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Contact Hero */}
      <section className="relative pt-12 pb-16 bg-[#fafafb] border-b border-neutral-200/80 overflow-hidden">
        <div className="absolute inset-0 bg-geometric-grid opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/60 px-3.5 py-1 rounded-full">
            Austin Engineering Hub
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-tight">
            CONNECT WITH CODE KARIGOR <br />
            FOR YOUR BUSINESS
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Ready to accelerate your online conversions? Schedule a discovery session directly with an Austin engineering lead today.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Info Split */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#fafafb] border border-neutral-200/90 rounded-3xl p-6 sm:p-10 shadow-lg">
            {!submitted ? (
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-950">
                    Schedule Free Architecture Discovery
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                    Fill out the project scope below. A senior lead will review your specifications and reply in less than 2 business hours.
                  </p>
                </div>

                {error && (
                  <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Michael Vance"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-950"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="michael@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-950"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(512) 555-0199"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-950"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Austin Retail Group"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-950"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Primary Service
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs font-medium bg-white focus:outline-none focus:border-neutral-950"
                      >
                        <option value="computer-design">Custom Web Design</option>
                        <option value="ecommerce-cart">E-Commerce Cart</option>
                        <option value="gears-seo">Gears/SEO & Speed</option>
                        <option value="full-stack">Full-Stack Web App</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs font-medium bg-white focus:outline-none focus:border-neutral-950"
                      >
                        <option value="$3,500 - $5,000">$3,500 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                        <option value="$25,000+">$25,000+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                        Target Launch
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs font-medium bg-white focus:outline-none focus:border-neutral-950"
                      >
                        <option value="Immediate (2-3 Weeks)">Immediate (2-3 Wks)</option>
                        <option value="Within 30 Days">Within 30 Days</option>
                        <option value="60 - 90 Days">60 - 90 Days</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                      Tell Us About Your Project
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your goals, current website link, pain points, or expected deliverables..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white focus:outline-none focus:border-neutral-950"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? (
                        <span>Submitting Briefing...</span>
                      ) : (
                        <>
                          <span>Submit Project Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 mx-auto flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-black text-neutral-950 uppercase tracking-tight">
                  Consultation Request Received!
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-neutral-900">{formData.name}</strong>. Our Austin lead architect has received your briefing and will reply to <strong className="text-neutral-900">{formData.email}</strong> within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>

          {/* Right Direct Details (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Headquarters Card */}
            <div className="bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                  Austin, Texas Hub
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mt-1">
                  Code Karigor | Austin, TX
                </h3>
              </div>

              <div className="space-y-4 text-xs text-neutral-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <a href="tel:6773280799" className="hover:text-white transition-colors font-semibold">
                    (677) 328.0799
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <a href="mailto:info@ussteweb.pre.com" className="hover:text-white transition-colors font-semibold">
                    Info@ussteweb.pre.com
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    237 Nammksan Street, Road 1903, <br />
                    Austin, TX 73613
                  </span>
                </div>

                <div className="flex items-start gap-3 border-t border-neutral-800 pt-3">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Office Hours:</div>
                    <div className="text-neutral-400 mt-0.5">Mon - Fri: 8:00 AM – 6:00 PM CST</div>
                    <div className="text-neutral-500 text-[11px]">24/7 SLA Hotline for active enterprise clients</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantees Box */}
            <div className="bg-[#fafafb] border border-neutral-200 rounded-3xl p-6 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-neutral-950">
                What to Expect on Your Discovery Call:
              </h4>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Comprehensive website speed & SEO audit</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Clear architecture recommendation & tech stack map</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Fixed-price quote with milestones and sprint dates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Zero aggressive sales tactics — just senior engineers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="py-20 bg-[#fafafb] border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-neutral-950 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={idx}
                  className="bg-white border border-neutral-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50 transition"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-neutral-950">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-[13px] text-neutral-600 leading-relaxed border-t border-neutral-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
