import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../data/agencyData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onOpenConsultation,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-9 shadow-2xl relative border border-neutral-200 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="text-xs font-black uppercase tracking-widest text-neutral-500 border-b-2 border-neutral-200 pb-0.5">
            {service.badge}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 uppercase tracking-tight mt-2">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-sky-700 mt-1">
            {service.tagline}
          </p>
        </div>

        {/* Narrative */}
        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Features & Deliverables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
            <h4 className="text-xs font-black uppercase tracking-wider text-neutral-900 mb-3">
              Included Capabilities
            </h4>
            <ul className="space-y-2 text-xs text-neutral-700">
              {(service.features || []).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
            <h4 className="text-xs font-black uppercase tracking-wider text-neutral-900 mb-3">
              Client Deliverables
            </h4>
            <ul className="space-y-2 text-xs text-neutral-700">
              {(service.deliverables || []).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">
            Technologies & Frameworks
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {(service.techStack || []).map((tech) => (
              <span
                key={tech}
                className="text-xs bg-neutral-100 text-neutral-800 px-3 py-1 rounded-md font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-neutral-500">
            Ready to scope this service for your business?
          </span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full sm:w-auto px-6 py-3 bg-neutral-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book Engineering Scope</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
