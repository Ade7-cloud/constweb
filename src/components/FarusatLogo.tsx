import React from 'react';

interface FarusatLogoProps {
  className?: string;
  variant?: 'full' | 'horizontal' | 'emblem';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'dark' | 'light' | 'auto';
}

export const FarusatLogo: React.FC<FarusatLogoProps> = ({
  className = '',
  variant = 'horizontal',
  size = 'md',
  theme = 'dark'
}) => {
  const emblemSizes = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const primaryColor = theme === 'dark' ? '#FFFFFF' : '#334155';
  const secondaryColor = '#FF5500';

  const LogoEmblem = () => (
    <svg
      viewBox="0 0 160 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-contain filter drop-shadow-xs"
    >
      {/* 1. Hardhat Outer Dome Arc */}
      <path
        d="M 22 88 C 22 42, 50 14, 80 14 C 110 14, 138 42, 138 88"
        stroke={primaryColor}
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />

      {/* 2. Top Center Hardhat Vent / Ridge */}
      <path
        d="M 74 14 L 74 34 C 74 37, 86 37, 86 34 L 86 14 Z"
        fill={primaryColor}
      />

      {/* 3. Hardhat Base Left & Right Tabs */}
      <path
        d="M 14 88 L 26 88 L 26 77 C 26 77, 14 78, 14 88 Z"
        fill={primaryColor}
      />
      <path
        d="M 146 88 L 134 88 L 134 77 C 134 77, 146 78, 146 88 Z"
        fill={primaryColor}
      />

      {/* 4. Upper Charcoal / White Chevron (Roof structure) */}
      <path
        d="M 24 90 L 80 40 L 136 90 L 120 90 L 80 54 L 40 90 Z"
        fill={primaryColor}
      />

      {/* 5. Inner Safety Orange Chevron */}
      <path
        d="M 48 90 L 80 62 L 112 90 L 98 90 L 80 74 L 62 90 Z"
        fill={secondaryColor}
      />
    </svg>
  );

  if (variant === 'emblem') {
    return (
      <div className={`inline-flex items-center justify-center bg-transparent ${emblemSizes[size]} ${className}`}>
        <LogoEmblem />
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 bg-transparent select-none ${className}`}>
        <div className={`flex-shrink-0 ${emblemSizes[size]} bg-transparent`}>
          <LogoEmblem />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center tracking-tight font-black text-xl sm:text-2xl leading-none">
            <span style={{ color: primaryColor }}>FARUSAT</span>
          </div>

          <div className="w-full h-[2px] bg-[#FF5500] my-1" />

          <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.24em] text-slate-300 leading-none">
            CONSTRUCTION CO.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center justify-center bg-transparent select-none ${className}`}>
      <div className={`${emblemSizes[size]} bg-transparent`}>
        <LogoEmblem />
      </div>
      <div className="mt-1 text-center">
        <div className="flex items-center justify-center tracking-tight font-black text-xl sm:text-2xl leading-none">
          <span style={{ color: primaryColor }}>FARUSAT</span>
        </div>

        <div className="w-full h-[2px] bg-[#FF5500] my-1" />

        <div className="text-[9px] font-black uppercase tracking-[0.26em] text-slate-300 leading-none">
          CONSTRUCTION CO.
        </div>
      </div>
    </div>
  );
};
