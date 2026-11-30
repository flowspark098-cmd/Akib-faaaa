import React, { useState } from 'react';
import { TEAM_MEMBERS_NEW, TeamMemberNew } from '../data/agencyData';
import { HexagonBadge } from './HexagonBadge';
import { X, CheckCircle2 } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMemberNew | null>(null);

  return (
    <section id="about-us" className="py-16 sm:py-24 bg-white relative border-t border-neutral-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching mockup */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight text-neutral-950 font-sans">
            ABOUT US
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-medium max-w-md mx-auto">
            Meet Austin's premier engineering, design, and technical leadership team
          </p>
        </div>

        {/* 6 Team Members Grid matching mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TEAM_MEMBERS_NEW.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group flex items-center gap-4 bg-white p-4 rounded-2xl border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-neutral-300 transition-all cursor-pointer"
            >
              {/* Hexagonal / Polygon Framed Portrait with warm bronze rim */}
              <HexagonBadge
                imageSrc={member.image}
                name={member.name}
                className="w-20 h-20 sm:w-22 sm:h-22 shrink-0 group-hover:scale-105 transition-transform"
              />

              {/* Member Details */}
              <div className="space-y-1 min-w-0">
                <h3 className="text-sm sm:text-base font-black text-neutral-950 tracking-tight truncate group-hover:text-neutral-700 transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs text-neutral-500 font-medium truncate">
                  {member.role}
                </p>

                {/* LinkedIn Badge matching mockup */}
                <div className="flex items-center gap-1.5 pt-1">
                  {Array.from({ length: member.linkedinCount }).map((_, i) => (
                    <span
                      key={i}
                      className="w-5 h-5 rounded-xs bg-[#0a66c2] text-white flex items-center justify-center text-[10px] font-bold shadow-2xs"
                      aria-label="LinkedIn Profile"
                    >
                      in
                    </span>
                  ))}
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider pl-1">
                    Austin, TX
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Member Bio Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-neutral-200">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-5 p-2 text-neutral-400 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <HexagonBadge
                imageSrc={selectedMember.image}
                name={selectedMember.name}
                className="w-20 h-20 shrink-0"
              />
              <div>
                <h3 className="text-lg font-black text-neutral-950">
                  {selectedMember.name}
                </h3>
                <p className="text-xs text-neutral-600 font-medium">
                  {selectedMember.role}
                </p>
                <span className="inline-block mt-1 text-[11px] bg-neutral-100 text-neutral-800 px-2 py-0.5 rounded font-semibold">
                  Code Karigor Austin Team
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-5">
              {selectedMember.bio}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">
                Core Specialties
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedMember.specialties.map((spec, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-[11px] bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-full font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
