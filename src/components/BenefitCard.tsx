import React from 'react';

interface BenefitCardProps {
  icon: React.ReactNode;
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  onClick?: () => void;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({
  icon,
  subtitle,
  titleLine1,
  titleLine2,
  description,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.06)] hover:drop-shadow-[0_12px_24px_rgba(0,0,0,0.12)] transition-all duration-300"
    >
      {/* SVG Card Boundary matching exact angled shape from screenshot */}
      <div className="relative bg-white rounded-3xl pb-10 pt-6 px-6 sm:px-7 border border-neutral-200/90 [clip-path:polygon(0_0,100%_0,100%_84%,25%_84%,0_100%)]">
        {/* Top Row: Icon + Header Lines */}
        <div className="flex items-center gap-3.5 mb-3.5">
          {/* Icon Box */}
          <div className="shrink-0">{icon}</div>

          <div>
            <p className="text-[11px] font-medium text-neutral-500 leading-tight">
              {subtitle}
            </p>
            <h3 className="text-xs sm:text-[13px] font-black uppercase text-neutral-950 tracking-tight leading-tight mt-0.5">
              {titleLine1} <br />
              {titleLine2}
            </h3>
          </div>
        </div>

        {/* Description Body */}
        <p className="text-xs sm:text-[12.5px] text-neutral-600 leading-relaxed font-normal pr-1">
          {description}
        </p>
      </div>
    </div>
  );
};
