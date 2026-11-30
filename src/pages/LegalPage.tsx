import React from 'react';
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigateHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigateHome }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-950 mb-8 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-[#fafafb] border border-neutral-200 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center">
              {isPrivacy ? <ShieldCheck className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                Code Karigor LLC · Austin, TX
              </span>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950">
                {isPrivacy ? 'Privacy & Data Protection Policy' : 'Terms of Professional Service'}
              </h1>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-4 pt-4 border-t border-neutral-200">
            {isPrivacy ? (
              <>
                <p>
                  At <strong>Code Karigor LLC</strong> (“Code Karigor”, “we”, “our”), we respect the privacy of our clients and site visitors. This Privacy Policy outlines how we collect, safeguard, and utilize information across our digital platforms and client engagements.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  1. Information We Collect
                </h3>
                <p>
                  We only collect information voluntarily provided when you submit discovery forms, schedule consultations, or engage our services—such as name, email address, phone number, company name, and project specifications.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  2. Client IP & Confidentiality
                </h3>
                <p>
                  All client architecture discussions and project briefs are covered under strict confidentiality standards. We never sell, monetize, or lease client data or contact lists to any third parties.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  3. Contact & Inquiries
                </h3>
                <p>
                  For questions concerning your data or our privacy compliance, contact our Austin office directly at <strong>info@ussteweb.pre.com</strong> or call (677) 328.0799.
                </p>
              </>
            ) : (
              <>
                <p>
                  These Terms of Service govern professional software engineering and web design services provided by <strong>Code Karigor LLC</strong>, operating in Austin, Texas.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  1. Scope of Work & Milestones
                </h3>
                <p>
                  All engineering deliverables are defined in mutually agreed project scopes and sprint roadmaps. Work proceeds in iterative milestones with transparent sign-offs prior to production deployment.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  2. Intellectual Property Transfer
                </h3>
                <p>
                  Upon final milestone payment, 100% ownership of custom frontend code, tailored component designs, and client proprietary assets transfers fully to the client. Code Karigor retains no restrictive claims on client IP.
                </p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 pt-2">
                  3. Governing Jurisdiction
                </h3>
                <p>
                  These terms are governed in accordance with the laws of the State of Texas, Travis County, United States.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
