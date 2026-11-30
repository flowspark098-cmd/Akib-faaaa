import React from 'react';
import { X, ExternalLink, CheckCircle2, TrendingUp, Cpu, MapPin } from 'lucide-react';
import { PortfolioItem } from '../data/agencyData';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenConsultation,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-9 shadow-2xl relative border border-neutral-200 max-h-[92vh] overflow-y-auto">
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
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 mb-2">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 uppercase tracking-tight">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1">
            Client: <strong className="text-neutral-900">{project.client}</strong>
          </p>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-md mb-6 bg-neutral-950 aspect-[16/9]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Key Quantified Impact Cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="p-3.5 sm:p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-center"
            >
              <div className="text-xl sm:text-2xl font-black text-neutral-950 tracking-tight">
                {m.value}
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-600 font-semibold uppercase tracking-wider mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Narrative */}
        <div className="space-y-4 mb-6 text-xs sm:text-sm text-neutral-700 leading-relaxed">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
            Case Study Overview
          </h4>
          <p>{project.fullDescription}</p>
        </div>

        {/* Technologies Used */}
        <div className="mb-8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2.5">
            Architecture & Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-semibold px-3 py-1 bg-neutral-100 text-neutral-800 rounded-lg border border-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-neutral-100">
          <span className="text-xs text-neutral-500">
            Want similar accelerated results for your business?
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-neutral-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
            >
              Start Similar Project
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 bg-neutral-100 text-neutral-800 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
