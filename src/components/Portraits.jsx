import React from 'react';

// Stylized 1928 vintage sepia-ink noir dossier portraits for all 6 characters
// Rendered cleanly at any resolution with antique engraving frames

const PORTRAIT_CONFIG = {
  A: {
    name: '林默',
    bg1: '#35261A',
    bg2: '#17110C',
    accent: '#D9913B',
    coat: '#2C221A',
    shirt: '#DFD2B8',
    tie: '#8C2F27',
    hair: '#1A1410',
    glasses: true,
    hat: true,
    gender: 'm',
    prop: 'watch'
  },
  B: {
    name: '苏晚',
    bg1: '#1E3030',
    bg2: '#101818',
    accent: '#68B4AA',
    coat: '#233635',
    shirt: '#E7DCC4',
    tie: '#B88D48',
    hair: '#191412',
    glasses: false,
    hat: false,
    gender: 'f',
    prop: 'loupe'
  },
  gu: {
    name: '顾怀安',
    bg1: '#33241D',
    bg2: '#150F0C',
    accent: '#C99852',
    coat: '#2D211B',
    shirt: '#E8DEC9',
    tie: '#7D2824',
    hair: '#221A15',
    glasses: false,
    hat: false,
    gender: 'm',
    mustache: true,
    prop: 'chain'
  },
  shen: {
    name: '沈青黛',
    bg1: '#232F2D',
    bg2: '#101615',
    accent: '#76A69B',
    coat: '#D9CEBA',
    shirt: '#263432',
    tie: '#8F362E',
    hair: '#191513',
    glasses: true,
    hat: false,
    gender: 'f',
    prop: 'vial'
  },
  lu: {
    name: '陆伯舟',
    bg1: '#2D2721',
    bg2: '#14110E',
    accent: '#BBA076',
    coat: '#1E1B18',
    shirt: '#E2D8C4',
    tie: '#3C322A',
    hair: '#B8AFA1',
    glasses: false,
    hat: false,
    gender: 'm',
    elder: true,
    prop: 'keys'
  },
  xu: {
    name: '许知微',
    bg1: '#2A2226',
    bg2: '#141012',
    accent: '#C98A55',
    coat: '#312621',
    shirt: '#E4D6BE',
    tie: '#9A3832',
    hair: '#171211',
    glasses: false,
    hat: false,
    gender: 'f',
    scarf: true,
    prop: 'gear'
  }
};

export function CharacterPortrait({ id, size = 72, className = '' }) {
  const cfg = PORTRAIT_CONFIG[id] || PORTRAIT_CONFIG.A;
  const gradId = `pbg_${id}_${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`portrait-svg ${className}`}
      aria-label={cfg.name}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor={cfg.bg1} />
          <stop offset="100%" stopColor={cfg.bg2} />
        </radialGradient>
      </defs>

      {/* Vintage vignette frame */}
      <rect width="120" height="120" rx="8" fill={`url(#${gradId})`} />
      <rect x="4" y="4" width="112" height="112" rx="6" fill="none" stroke={cfg.accent} strokeWidth="1.5" opacity="0.5" />

      {/* Subtle engraving halo */}
      <circle cx="60" cy="46" r="34" fill={cfg.accent} opacity="0.09" />

      {/* Shoulders & Coat */}
      <path d="M16,118 Q22,82 60,82 Q98,82 104,118 Z" fill={cfg.coat} stroke="#120E0B" strokeWidth="2" />
      {/* Shirt collar */}
      <polygon points="48,82 60,104 72,82" fill={cfg.shirt} />
      {/* Tie / Cravat / Scarf */}
      {cfg.scarf ? (
        <path d="M42,84 Q60,96 78,84 L74,98 Q60,106 46,98 Z" fill={cfg.tie} />
      ) : (
        <polygon points="56,86 64,86 62,112 58,112" fill={cfg.tie} />
      )}

      {/* Neck */}
      <rect x="52" y="68" width="16" height="18" rx="6" fill="#D5B28C" />

      {/* Back hair for female characters */}
      {cfg.gender === 'f' && (
        <path d="M34,42 Q32,76 42,86 L78,86 Q88,76 86,42 Q84,20 60,20 Q36,20 34,42 Z" fill={cfg.hair} />
      )}

      {/* Face silhouette */}
      <ellipse cx="60" cy="50" rx="20" ry="24" fill="#E3C49E" stroke="#4D3520" strokeWidth="1.5" />
      {/* Cheek shadow */}
      <path d="M41,50 Q42,72 60,74 Q50,66 47,50 Z" fill="#C49C72" opacity="0.55" />

      {/* Hair top */}
      {cfg.gender === 'm' ? (
        <path d="M39,44 Q40,22 60,22 Q80,22 81,44 Q74,31 60,31 Q46,31 39,44 Z" fill={cfg.hair} />
      ) : (
        <path d="M38,46 Q41,22 60,22 Q79,22 82,46 Q72,33 58,34 Q46,34 38,46 Z" fill={cfg.hair} />
      )}

      {/* Detective Fedora for Lin Mo */}
      {cfg.hat && (
        <g>
          <ellipse cx="60" cy="27" rx="34" ry="7" fill="#2A1E16" stroke={cfg.accent} strokeWidth="1.2" />
          <path d="M38,26 Q42,10 60,11 Q78,10 82,26 Z" fill="#241A13" />
          <rect x="40" y="21" width="40" height="4" fill="#8C2F27" />
        </g>
      )}

      {/* Eyes & Brows */}
      <path d="M47,45 Q52,43 56,45" stroke="#2B1D14" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M64,45 Q68,43 73,45" stroke="#2B1D14" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="52" cy="50" r="2.2" fill="#1F1611" />
      <circle cx="68" cy="50" r="2.2" fill="#1F1611" />

      {/* Glasses */}
      {cfg.glasses && (
        <g stroke={cfg.accent} strokeWidth="1.8" fill="rgba(255,245,220,0.12)">
          <circle cx="52" cy="50" r="6.5" />
          <circle cx="68" cy="50" r="6.5" />
          <line x1="58.5" y1="50" x2="61.5" y2="50" />
        </g>
      )}

      {/* Nose & Expression */}
      <path d="M60,50 L59,58 L62,59" stroke="#8C6342" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {cfg.mustache && (
        <path d="M51,62 Q60,59 69,62 Q60,65 51,62 Z" fill={cfg.hair} />
      )}
      <path d="M54,65 Q60,67 66,65" stroke="#6B3C2B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {cfg.elder && (
        <g stroke="#9E7C5C" strokeWidth="1" opacity="0.6">
          <line x1="48" y1="38" x2="72" y2="38" />
          <line x1="47" y1="57" x2="49" y2="63" />
          <line x1="73" y1="57" x2="71" y2="63" />
        </g>
      )}

      {/* Signature Prop Badge in bottom-right */}
      <g transform="translate(88, 86)">
        <circle cx="14" cy="14" r="13" fill="#17120D" stroke={cfg.accent} strokeWidth="1.6" />
        {cfg.prop === 'watch' && (
          <>
            <circle cx="14" cy="15" r="7" fill="none" stroke={cfg.accent} strokeWidth="1.6" />
            <line x1="14" y1="15" x2="14" y2="11" stroke={cfg.accent} strokeWidth="1.5" />
            <line x1="14" y1="15" x2="18" y2="15" stroke={cfg.accent} strokeWidth="1.5" />
          </>
        )}
        {cfg.prop === 'loupe' && (
          <>
            <circle cx="12" cy="12" r="5.5" fill="none" stroke={cfg.accent} strokeWidth="1.8" />
            <line x1="16" y1="16" x2="21" y2="21" stroke={cfg.accent} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        {cfg.prop === 'chain' && (
          <path d="M7,14 Q14,22 21,14" fill="none" stroke={cfg.accent} strokeWidth="2" strokeDasharray="2 2" />
        )}
        {cfg.prop === 'vial' && (
          <rect x="11" y="7" width="6" height="14" rx="2" fill="none" stroke={cfg.accent} strokeWidth="1.8" />
        )}
        {cfg.prop === 'keys' && (
          <>
            <circle cx="11" cy="12" r="3.5" fill="none" stroke={cfg.accent} strokeWidth="1.8" />
            <path d="M14,14 L20,20 M17,17 L20,15" stroke={cfg.accent} strokeWidth="1.8" />
          </>
        )}
        {cfg.prop === 'gear' && (
          <circle cx="14" cy="14" r="6" fill="none" stroke={cfg.accent} strokeWidth="2.4" strokeDasharray="3 2" />
        )}
      </g>
    </svg>
  );
}
