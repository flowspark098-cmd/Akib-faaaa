import React from 'react';

interface AvatarVisualProps {
  gender: 'male' | 'female';
  id: string;
  name: string;
  className?: string;
}

export const AvatarVisual: React.FC<AvatarVisualProps> = ({
  gender,
  id,
  name,
  className = 'w-16 h-16'
}) => {
  // Deterministic SVG portrait generation for each member/testimonial
  const isFemale = gender === 'female';

  // Specific color accents per ID
  const palettes: Record<string, { bg: string; hair: string; skin: string; suit: string }> = {
    'anstini-reslario': { bg: '#e2e8f0', hair: '#1e293b', skin: '#e2a77f', suit: '#0f172a' },
    'austin-saleston': { bg: '#f1f5f9', hair: '#332722', skin: '#d89b74', suit: '#1e293b' },
    'make-sondeh': { bg: '#ede9fe', hair: '#2b1e1a', skin: '#d18b62', suit: '#312e81' },
    'beta-geresion': { bg: '#e0f2fe', hair: '#18181b', skin: '#eab68e', suit: '#0369a1' },
    'baris-dr-gilnon': { bg: '#dcfce7', hair: '#1c1917', skin: '#c68652', suit: '#15803d' },
    'ehea-aonlaon': { bg: '#fae8ff', hair: '#78350f', skin: '#fed7aa', suit: '#1e293b' },
    'duresso-miden': { bg: '#cbd5e1', hair: '#0f172a', skin: '#8d5b36', suit: '#334155' },
    'molfsha-tesse': { bg: '#ccfbf1', hair: '#27272a', skin: '#d99469', suit: '#0f766e' },
    'michell-shicuill': { bg: '#fef3c7', hair: '#854d0e', skin: '#fed7aa', suit: '#4338ca' }
  };

  const palette = palettes[id] || {
    bg: '#e2e8f0',
    hair: '#1e293b',
    skin: '#d19b75',
    suit: '#1e293b'
  };

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center shrink-0 ${className}`}
      style={{ backgroundColor: palette.bg }}
      title={name}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full object-cover select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="100" height="100" fill={palette.bg} />

        {/* Backdrop subtle gradient */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />

        {/* Shoulders / Clothing */}
        <path
          d="M15 95 C 18 68, 30 65, 50 65 C 70 65, 82 68, 85 95 Z"
          fill={palette.suit}
        />
        {/* Shirt collar / neckline */}
        <path d="M42 65 L 50 78 L 58 65 Z" fill="#ffffff" />
        <path d="M46 68 L 50 74 L 54 68 Z" fill={palette.suit} opacity="0.3" />

        {/* Neck */}
        <rect x="44" y="52" width="12" height="16" fill={palette.skin} rx="3" />

        {/* Head */}
        <ellipse cx="50" cy="42" rx="18" ry="21" fill={palette.skin} />

        {/* Hair - Female vs Male variations */}
        {isFemale ? (
          <>
            {/* Long or styled hair behind / sides */}
            <path
              d="M28 40 C 26 22, 40 16, 50 16 C 60 16, 74 22, 72 40 C 72 58, 76 65, 78 72 C 73 70, 70 60, 68 50 C 62 55, 38 55, 32 50 C 30 60, 27 70, 22 72 C 24 65, 28 58, 28 40 Z"
              fill={palette.hair}
            />
            {/* Hair bangs / front wave */}
            <path
              d="M32 28 C 42 20, 58 20, 68 28 C 65 24, 52 18, 50 18 C 48 18, 35 24, 32 28 Z"
              fill={palette.hair}
            />
          </>
        ) : (
          <>
            {/* Short / neat modern hair */}
            <path
              d="M32 38 C 30 22, 40 18, 50 18 C 60 18, 70 22, 68 38 C 65 30, 60 25, 50 25 C 40 25, 35 30, 32 38 Z"
              fill={palette.hair}
            />
            {id === 'baris-dr-gilnon' || id === 'anstini-reslario' ? (
              // Styled beard
              <path
                d="M38 48 C 38 58, 44 63, 50 63 C 56 63, 62 58, 62 48 C 60 52, 55 54, 50 54 C 45 54, 40 52, 38 48 Z"
                fill={palette.hair}
                opacity="0.9"
              />
            ) : null}
          </>
        )}

        {/* Eyes */}
        <circle cx="43" cy="42" r="2" fill="#1e293b" />
        <circle cx="57" cy="42" r="2" fill="#1e293b" />

        {/* Eyebrows */}
        <path d="M40 38 Q 43 36 46 38" stroke={palette.hair} strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M54 38 Q 57 36 60 38" stroke={palette.hair} strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Glasses for Ehea or Duresso */}
        {id === 'ehea-aonlaon' ? (
          <g stroke="#334155" strokeWidth="1.2" fill="none">
            <rect x="39" y="38" width="8" height="7" rx="1.5" />
            <rect x="53" y="38" width="8" height="7" rx="1.5" />
            <line x1="47" y1="41" x2="53" y2="41" />
          </g>
        ) : null}

        {/* Nose */}
        <path d="M50 43 L 49 47 L 52 47" stroke="rgba(0,0,0,0.18)" strokeWidth="1" strokeLinecap="round" fill="none" />

        {/* Warm smile */}
        <path d="M44 51 Q 50 55 56 51" stroke="#991b1b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
};
