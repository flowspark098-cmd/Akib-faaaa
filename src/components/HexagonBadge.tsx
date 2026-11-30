import React from 'react';

interface HexagonBadgeProps {
  imageSrc: string;
  name: string;
  className?: string;
}

export const HexagonBadge: React.FC<HexagonBadgeProps> = ({
  imageSrc,
  name,
  className = 'w-24 h-24 sm:w-28 sm:h-28',
}) => {
  // SVG ID unique to member
  const clipId = `hex-clip-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

  return (
    <div className={`relative ${className} flex items-center justify-center shrink-0 group`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300"
      >
        <defs>
          {/* Rounded Hexagon Clip Path */}
          <clipPath id={clipId}>
            <polygon points="50,4 92,26 92,74 50,96 8,74 8,26" />
          </clipPath>
        </defs>

        {/* Outer Warm Bronze/Golden Rim */}
        <polygon
          points="50,3 93,25 93,75 50,97 7,75 7,25"
          fill="#fef3c7"
          stroke="#b45309"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Inner Border Line */}
        <polygon
          points="50,6 90,27 90,73 50,94 10,73 10,27"
          fill="#ffffff"
          stroke="#d97706"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Photo Image Clipped inside the Hexagon */}
        <image
          href={imageSrc}
          x="6"
          y="6"
          width="88"
          height="88"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  );
};
