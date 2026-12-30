import React from 'react';

// Rich bespoke animated 16:9 SVG scenes for Player B's Archive & Clocktower Gear Chamber
// Supports live UV Forensic Lamp illumination & animated interlocking clockwork gears!

export function ArchiveSceneSVG({ uvActive }) {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="scene-svg-art"
      preserveAspectRatio="xMidYMid slice"
      aria-label="地下钟楼档案室插画"
    >
      <defs>
        <radialGradient id="archWarmLamp" cx="50%" cy="44%" r="55%">
          <stop offset="0%" stopColor="#F5C97B" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#9A642D" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#120E0B" stopOpacity="0.92" />
        </radialGradient>
        <radialGradient id="archUvGlow" cx="50%" cy="54%" r="44%">
          <stop offset="0%" stopColor="#46E5D4" stopOpacity={uvActive ? '0.45' : '0.07'} />
          <stop offset="55%" stopColor="#1F6F78" stopOpacity={uvActive ? '0.2' : '0.02'} />
          <stop offset="100%" stopColor="#0C171B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="woodWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261D17" />
          <stop offset="55%" stopColor="#1B1410" />
          <stop offset="100%" stopColor="#110D0A" />
        </linearGradient>
        <linearGradient id="brassPipe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6D4F24" />
          <stop offset="38%" stopColor="#D7AD63" />
          <stop offset="68%" stopColor="#9E7435" />
          <stop offset="100%" stopColor="#4F3717" />
        </linearGradient>
        <linearGradient id="parchmentSheet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6D3AE" />
          <stop offset="50%" stopColor="#D4BC90" />
          <stop offset="100%" stopColor="#B89B6B" />
        </linearGradient>
        <pattern id="brickPattern" width="64" height="32" patternUnits="userSpaceOnUse">
          <rect width="64" height="32" fill="#211813" />
          <path d="M0 16 H64 M32 0 V16 M0 16 V32 M64 16 V32" stroke="#140F0C" strokeWidth="2" />
        </pattern>
      </defs>

      {/* Vaulted stone & brick underground walls */}
      <rect width="1280" height="720" fill="url(#brickPattern)" />
      <rect width="1280" height="720" fill="url(#woodWall)" opacity="0.58" />

      {/* Architectural Stone Arches */}
      <path d="M0,120 Q320,10 640,120 Q960,10 1280,120 L1280,0 L0,0 Z" fill="#15100D" stroke="#3B2B20" strokeWidth="4" />
      <path d="M310,60 L310,560 M955,60 L955,560" stroke="#2D221A" strokeWidth="18" />

      {/* Floor perspective */}
      <polygon points="0,560 1280,560 1280,720 0,720" fill="#18120E" />
      <line x1="0" y1="560" x2="1280" y2="560" stroke="#3B2D21" strokeWidth="4" />
      {[120, 260, 420, 640, 860, 1020, 1160].map((x) => (
        <line key={x} x1={x} y1="560" x2={x + (x - 640) * 0.35} y2="720" stroke="#241C16" strokeWidth="2" />
      ))}

      {/* LEFT: Tall Mahogany Ledger Bookshelf */}
      <g transform="translate(46, 112)">
        <rect x="0" y="0" width="260" height="456" rx="6" fill="#2A1C13" stroke="#5A3E28" strokeWidth="4" />
        <rect x="14" y="16" width="232" height="424" fill="#160F0A" />
        {[85, 165, 245, 325, 405].map((shelfY, si) => (
          <g key={shelfY}>
            <rect x="12" y={shelfY} width="236" height="12" fill="#3C2719" />
            {/* Leather ledgers */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((bi) => {
              const bx = 22 + bi * 27;
              const bh = 54 + ((bi * 13 + si * 7) % 18);
              const colors = ['#5E241E', '#3A4A3B', '#6A4B26', '#2D3A4B', '#4B2823', '#7A592C', '#2E2925', '#732922'];
              return (
                <g key={bi}>
                  <rect
                    x={bx}
                    y={shelfY - bh}
                    width="22"
                    height={bh}
                    rx="2"
                    fill={colors[(bi + si * 3) % colors.length]}
                    stroke="#130D09"
                    strokeWidth="1.5"
                  />
                  <line x1={bx + 3} y1={shelfY - bh + 10} x2={bx + 19} y2={shelfY - bh + 10} stroke="#D4AF6A" strokeWidth="1.5" opacity="0.7" />
                  <line x1={bx + 3} y1={shelfY - 12} x2={bx + 19} y2={shelfY - 12} stroke="#D4AF6A" strokeWidth="1.2" opacity="0.55" />
                </g>
              );
            })}
          </g>
        ))}
        {/* Crimson wax sealed 1918 dossier box */}
        <rect x="28" y="266" width="84" height="58" rx="3" fill="#231814" stroke="#C89B54" strokeWidth="2" />
        <circle cx="70" cy="295" r="11" fill="#A8322D" stroke="#E0645A" strokeWidth="1.5" />
      </g>

      {/* Hanging Lamp Fixture */}
      <line x1="640" y1="0" x2="640" y2="145" stroke="#5A4528" strokeWidth="4" />
      <path d="M580,175 Q640,120 700,175 Z" fill="#2C443B" stroke="#C89B54" strokeWidth="3" />
      <ellipse cx="640" cy="176" rx="52" ry="11" fill="#FFE09A" opacity="0.9" />

      {/* CENTER: Large Horologist Drafting Table & Star-Clock Blueprint */}
      <g transform="translate(360, 290)">
        {/* Table legs & base */}
        <rect x="28" y="185" width="24" height="145" fill="#2A1C14" />
        <rect x="508" y="185" width="24" height="145" fill="#2A1C14" />
        <rect x="46" y="255" width="468" height="18" fill="#20150F" />
        {/* Table top perspective */}
        <polygon points="0,165 560,165 595,215 -35,215" fill="#3D291C" stroke="#6E4E33" strokeWidth="3" />
        <polygon points="-35,215 595,215 595,234 -35,234" fill="#261911" />

        {/* Unfurled Clockwork Blueprint */}
        <polygon
          points="56,74 504,74 528,194 32,194"
          fill={uvActive ? '#112E38' : 'url(#parchmentSheet)'}
          stroke={uvActive ? '#56E0D0' : '#7C5D34'}
          strokeWidth="3"
        />

        {/* Blueprint technical circles & gear diagram */}
        <g stroke={uvActive ? '#63F2E2' : '#4C361E'} fill="none" opacity={uvActive ? '0.95' : '0.78'}>
          <circle cx="205" cy="134" r="46" strokeWidth="2" />
          <circle cx="205" cy="134" r="32" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="205" cy="134" r="10" strokeWidth="1.8" />
          {/* Clock hands on blueprint */}
          <line x1="205" y1="134" x2="180" y2="122" strokeWidth="2.4" />
          <line x1="205" y1="134" x2="168" y2="134" strokeWidth="2" />
          {/* Gear schematic right */}
          <circle cx="355" cy="128" r="34" strokeWidth="2" />
          <circle cx="408" cy="154" r="22" strokeWidth="1.8" />
          <line x1="251" y1="134" x2="321" y2="128" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* UV Secret Invisible Ink Annotations */}
          {uvActive && (
            <g className="uv-reveal-pulse" stroke="#79FFF0" fill="#79FFF0">
              <text x="126" y="102" fontSize="14" fontFamily="monospace" fontWeight="bold" stroke="none">
                TRUE: 21:45 (-30m)
              </text>
              <text x="292" y="106" fontSize="15" fontFamily="serif" fontWeight="bold" stroke="none">
                月 → 星 → 日
              </text>
              <path d="M292,114 L420,114" strokeWidth="1.5" />
              <text x="114" y="182" fontSize="12" fontFamily="monospace" stroke="none">
                VENT: 42cm // CODE: A-C-7
              </text>
            </g>
          )}
        </g>

        {/* Brass compass calipers & UV torch on desk */}
        <path d="M462,155 L495,186 M462,155 L446,188" stroke="#D7AE62" strokeWidth="4" strokeLinecap="round" />
        <circle cx="462" cy="155" r="6" fill="#C89B54" />

        {/* Desk UV Lamp on left corner */}
        <g transform="translate(-14, 108)">
          <rect x="0" y="62" width="54" height="14" rx="4" fill="#3B2E22" stroke="#C89B54" strokeWidth="2" />
          <path d="M26,62 L18,16 L54,28" fill="none" stroke="#B78B46" strokeWidth="5" strokeLinecap="round" />
          <polygon points="48,18 76,28 66,44 40,34" fill="#2A4044" stroke="#73C6BE" strokeWidth="2" />
          {uvActive && (
            <polygon points="68,36 220,95 95,120" fill="#46E5D4" opacity="0.2" />
          )}
        </g>
      </g>

      {/* RIGHT TOP: Brass Pneumatic Mail Tube mounted on brick wall */}
      <g transform="translate(972, 60)">
        <rect x="52" y="0" width="38" height="260" fill="url(#brassPipe)" />
        <rect x="44" y="68" width="54" height="14" rx="3" fill="#8C662C" stroke="#E5BE78" strokeWidth="1.5" />
        <rect x="44" y="162" width="54" height="14" rx="3" fill="#8C662C" stroke="#E5BE78" strokeWidth="1.5" />
        {/* Receiver brass capsule chamber */}
        <rect x="30" y="218" width="84" height="96" rx="10" fill="#2A1F15" stroke="#D5AA5E" strokeWidth="4" />
        <rect x="44" y="232" width="56" height="68" rx="6" fill="#13191B" stroke="#6FA69E" strokeWidth="2" />
        {/* Glowing pressure gauge */}
        <circle cx="138" cy="242" r="24" fill="#1E1711" stroke="#D5AA5E" strokeWidth="4" />
        <circle cx="138" cy="242" r="18" fill="#EFE4CC" />
        <line x1="138" y1="242" x2="148" y2="230" stroke="#A8322D" strokeWidth="3" strokeLinecap="round" />
        <circle cx="138" cy="242" r="3" fill="#1E1711" />
      </g>

      {/* RIGHT BOTTOM: Forensic Chemistry Reagent Lab Bench */}
      <g transform="translate(950, 412)">
        <rect x="0" y="90" width="290" height="22" fill="#3B291C" stroke="#6D4E32" strokeWidth="2" />
        <rect x="18" y="112" width="20" height="140" fill="#241911" />
        <rect x="252" y="112" width="20" height="140" fill="#241911" />
        {/* Reagent bottles */}
        {[
          { x: 32, h: 66, color: '#469A9B', label: 'Ag' },
          { x: 86, h: 74, color: '#C95A33', label: 'Bi' },
          { x: 140, h: 68, color: '#C89E36', label: 'Fe' }
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x + 8} y={90 - b.h - 14} width="16" height="14" rx="2" fill="#B69974" />
            <rect x={b.x} y={90 - b.h} width="32" height={b.h} rx="6" fill="#1A2629" stroke="#85B9B2" strokeWidth="2" />
            <rect x={b.x + 3} y={90 - b.h * 0.62} width="26" height={b.h * 0.58} rx="4" fill={b.color} opacity="0.82" />
          </g>
        ))}
        {/* Brass Microscope silhouette */}
        <g transform="translate(204, 8)">
          <rect x="12" y="72" width="52" height="10" rx="3" fill="#B38945" />
          <path d="M46,72 Q58,42 36,24" fill="none" stroke="#D5AC62" strokeWidth="8" strokeLinecap="round" />
          <rect x="22" y="8" width="16" height="36" rx="2" transform="rotate(-20 30 26)" fill="#C89B54" stroke="#5A3F1A" strokeWidth="2" />
        </g>
      </g>

      {/* Atmospheric Lighting Overlay */}
      <rect width="1280" height="720" fill="url(#archWarmLamp)" pointerEvents="none" />
      <rect width="1280" height="720" fill="url(#archUvGlow)" pointerEvents="none" />
    </svg>
  );
}

export function MechanismSceneSVG({ clockSolved }) {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="scene-svg-art"
      preserveAspectRatio="xMidYMid slice"
      aria-label="钟楼齿轮机房插画"
    >
      <defs>
        <radialGradient id="clockFaceGlow" cx="50%" cy="32%" r="36%">
          <stop offset="0%" stopColor="#F5D38E" stopOpacity="0.48" />
          <stop offset="50%" stopColor="#A66D28" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E0B09" stopOpacity="0.94" />
        </radialGradient>
        <linearGradient id="brassGearGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E4BF79" />
          <stop offset="48%" stopColor="#A77B38" />
          <stop offset="100%" stopColor="#5C3F19" />
        </linearGradient>
        <linearGradient id="bellMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5F431B" />
          <stop offset="45%" stopColor="#E8C784" />
          <stop offset="100%" stopColor="#6C4E22" />
        </linearGradient>
      </defs>

      {/* Deep Tower Interior */}
      <rect width="1280" height="720" fill="#130E0B" />
      <rect width="1280" height="720" fill="url(#clockFaceGlow)" />

      {/* Massive Illuminated Clock Face Silhouette in Background */}
      <g transform="translate(640, 250)" opacity="0.52">
        <circle r="195" fill="#2A1F14" stroke="#C89B54" strokeWidth="10" />
        <circle r="172" fill="#46331F" stroke="#E0BA72" strokeWidth="3" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = Math.sin(angle) * 145;
          const y1 = -Math.cos(angle) * 145;
          const x2 = Math.sin(angle) * 168;
          const y2 = -Math.cos(angle) * 168;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F1D59B" strokeWidth="5" />;
        })}
        {/* Clock Hands */}
        <line x1="0" y1="0" x2="-96" y2="-45" stroke="#18120C" strokeWidth="11" strokeLinecap="round" />
        <line x1="0" y1="0" x2={clockSolved ? -125 : 132} y2="0" stroke="#18120C" strokeWidth="7" strokeLinecap="round" />
        <circle r="14" fill="#C89B54" />
      </g>

      {/* Structural Iron Beams */}
      <rect x="0" y="575" width="1280" height="145" fill="#181310" stroke="#3D2E22" strokeWidth="4" />
      <rect x="360" y="0" width="24" height="585" fill="#1E1712" stroke="#3D2D21" strokeWidth="2" />
      <rect x="896" y="0" width="24" height="585" fill="#1E1712" stroke="#3D2D21" strokeWidth="2" />

      {/* LEFT: Colossal Interlocking Animated Brass Gears & Pendulum */}
      <g transform="translate(230, 310)">
        <g className="spin-slow">
          <circle r="138" fill="none" stroke="url(#brassGearGrad)" strokeWidth="22" strokeDasharray="24 12" />
          <circle r="112" fill="none" stroke="#8C652B" strokeWidth="12" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="0"
              x2={Math.cos((deg * Math.PI) / 180) * 110}
              y2={Math.sin((deg * Math.PI) / 180) * 110}
              stroke="#B2843D"
              strokeWidth="12"
            />
          ))}
          <circle r="28" fill="#D4AA5E" stroke="#4D3616" strokeWidth="5" />
        </g>
      </g>

      <g transform="translate(115, 165)">
        <g className="spin-reverse">
          <circle r="76" fill="none" stroke="url(#brassGearGrad)" strokeWidth="16" strokeDasharray="16 10" />
          <circle r="54" fill="none" stroke="#7A5724" strokeWidth="8" />
          <circle r="18" fill="#C89B54" />
        </g>
      </g>

      {/* Swinging Brass Pendulum */}
      <g transform="translate(265, 190)">
        <g className="pendulum-swing">
          <line x1="0" y1="0" x2="0" y2="285" stroke="#D2A75A" strokeWidth="8" />
          <circle cx="0" cy="296" r="44" fill="url(#brassGearGrad)" stroke="#F1D59B" strokeWidth="4" />
          <circle cx="0" cy="296" r="24" fill="#2A1F14" stroke="#C89B54" strokeWidth="2" />
        </g>
      </g>

      {/* Counterweight Lever Console (Left Bottom) */}
      <g transform="translate(95, 445)">
        <rect x="0" y="0" width="235" height="142" rx="8" fill="#231A13" stroke="#C89B54" strokeWidth="4" />
        {[48, 118, 188].map((lx, idx) => (
          <g key={lx}>
            <rect x={lx - 10} y="24" width="20" height="94" rx="8" fill="#100C09" stroke="#6B5028" strokeWidth="2" />
            <circle cx={lx} cy={clockSolved ? [68, 96, 40][idx] : 42} r="14" fill="#C89B54" stroke="#FFE1A6" strokeWidth="2.5" />
          </g>
        ))}
      </g>

      {/* CENTER: Three Hanging Bronze Resonance Chime Bells */}
      <g transform="translate(462, 118)">
        <rect x="0" y="0" width="356" height="18" rx="4" fill="#3B291C" stroke="#C89B54" strokeWidth="2" />
        {[
          { x: 64, w: 68, h: 122, tag: 'G' },
          { x: 178, w: 80, h: 146, tag: 'E' },
          { x: 294, w: 92, h: 172, tag: 'C' }
        ].map((bell) => (
          <g key={bell.tag} transform={`translate(${bell.x}, 18)`}>
            <rect x="-5" y="0" width="10" height="36" fill="#7D5C2B" />
            <path
              d={`M${-bell.w * 0.25},36 Q${-bell.w * 0.35},${bell.h * 0.72} ${-bell.w * 0.52},${bell.h} L${bell.w * 0.52},${bell.h} Q${bell.w * 0.35},${bell.h * 0.72} ${bell.w * 0.25},36 Z`}
              fill="url(#bellMetal)"
              stroke="#4D3515"
              strokeWidth="3"
            />
            <circle cx="0" cy={bell.h + 10} r="10" fill="#B58943" />
          </g>
        ))}
      </g>

      {/* RIGHT: Narrow Iron Maintenance Ventilation Grate (42cm Secret Passage) */}
      <g transform="translate(966, 305)">
        <rect x="0" y="0" width="218" height="270" rx="8" fill="#171412" stroke="#5E4D3C" strokeWidth="8" />
        {/* Dark shaft inside */}
        <rect x="16" y="16" width="186" height="238" fill="#090807" />
        {/* Iron grate bars */}
        {[46, 78, 110, 142, 174].map((gx) => (
          <rect key={gx} x={gx} y="16" width="8" height="238" fill="#3B3530" />
        ))}
        {[68, 134, 200].map((gy) => (
          <rect key={gy} x="16" y={gy} width="186" height="8" fill="#3B3530" />
        ))}
        {/* Loose bolts & scuff marks */}
        <circle cx="24" cy="24" r="5" fill="#C89B54" />
        <circle cx="194" cy="24" r="5" fill="#C89B54" />
        <circle cx="24" cy="246" r="5" fill="#A8322D" />
        <circle cx="194" cy="246" r="5" fill="#A8322D" />
      </g>
    </svg>
  );
}
