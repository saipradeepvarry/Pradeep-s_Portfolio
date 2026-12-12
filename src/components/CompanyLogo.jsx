import { useState } from 'react';

const LOGO_THEMES = {
  trinet: {
    bg: 'bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-800 dark:to-slate-900',
    ring: 'border-orange-200 dark:border-orange-500/30',
  },
  finallayer: {
    bg: 'bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-slate-800 dark:to-indigo-950',
    ring: 'border-indigo-200 dark:border-indigo-500/30',
  },
  explorers: {
    bg: 'bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-teal-950',
    ring: 'border-teal-200 dark:border-teal-500/30',
  },
};

function renderBrandMark(logoKey, company) {
  switch (logoKey) {
    case 'trinet':
      return (
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8"
          fill="none"
          aria-hidden="true"
        >
          {/* Three interconnected nodes representing TriNet */}
          <path
            d="M24 9L37 32H11L24 9Z"
            stroke="#fa7325"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="10" r="4" fill="#fa7325" />
          <circle cx="12" cy="32" r="4" fill="#0f172a" className="dark:fill-sky-400" />
          <circle cx="36" cy="32" r="4" fill="#ec6ead" />
          <circle cx="24" cy="24" r="3" fill="#fa7325" />
        </svg>
      );

    case 'finallayer':
      return (
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8"
          fill="none"
          aria-hidden="true"
        >
          {/* Stacked architectural layers representing FinalLayer */}
          <path
            d="M24 8L40 16L24 24L8 16L24 8Z"
            fill="#6366f1"
          />
          <path
            d="M8 24L24 32L40 24"
            stroke="#a855f7"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 31.5L24 39.5L40 31.5"
            stroke="#ec6ead"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'explorers':
      return (
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8"
          fill="none"
          aria-hidden="true"
        >
          {/* Compass emblem representing Explorers Company */}
          <circle
            cx="24"
            cy="24"
            r="15"
            stroke="#0d9488"
            strokeWidth="2.8"
          />
          <path
            d="M29.5 18.5L26 26L18.5 29.5L22 22L29.5 18.5Z"
            fill="#06b6d4"
            stroke="#0f766e"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="2" fill="#ffffff" />
        </svg>
      );

    default: {
      const initials = (company || 'CO')
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();
      return (
        <span className="text-sm font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
          {initials}
        </span>
      );
    }
  }
}

/**
 * Displays a consistently sized company logo with optional image URL support
 * and crisp inline SVG fallback emblems.
 */
const CompanyLogo = ({ logoKey, logoUrl, company }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = LOGO_THEMES[logoKey] || {
    bg: 'bg-gray-100 dark:bg-gray-800',
    ring: 'border-gray-200 dark:border-gray-700',
  };

  return (
    <div
      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 border shadow-sm overflow-hidden ${theme.bg} ${theme.ring}`}
      aria-label={`${company} logo`}
    >
      {logoUrl && !imgFailed ? (
        <img
          src={logoUrl}
          alt={`${company} logo`}
          className="w-full h-full object-contain p-1.5"
          onError={() => setImgFailed(true)}
        />
      ) : (
        renderBrandMark(logoKey, company)
      )}
    </div>
  );
};

export default CompanyLogo;
