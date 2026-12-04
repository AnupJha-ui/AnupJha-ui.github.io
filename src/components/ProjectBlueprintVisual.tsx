import React from 'react';
import type { ProjectVisualKind } from '../data/portfolioConfig';

interface ProjectBlueprintVisualProps {
  kind: ProjectVisualKind;
  label: string;
  compact?: boolean;
}

export const ProjectBlueprintVisual: React.FC<ProjectBlueprintVisualProps> = ({
  kind,
  label,
  compact = false,
}) => {
  return (
    <div className="relative w-full h-full bg-[#121519] overflow-hidden select-none flex items-center justify-center">
      {/* Subtle architectural CAD dot/line grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(187,204,215,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(187,204,215,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient cyan corner highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.09)_0%,rgba(12,12,12,0)_68%)]"
      />

      {/* Top-left CAD / Concept Label */}
      <div className="absolute top-3.5 left-4 z-10 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#7C8794]">
        <span className="w-1.5 h-1.5 bg-[#BBCCD7]/70 inline-block" aria-hidden="true" />
        <span>{label}</span>
      </div>

      <div className={`relative z-10 w-full h-full flex items-center justify-center ${compact ? 'p-5 pt-8' : 'p-6 sm:p-10'}`}>
        {kind === 'gatemate' && (
          <svg
            viewBox="0 0 420 230"
            className="w-full h-full max-w-[390px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Slot 01: Occupied */}
            <rect x="28" y="38" width="110" height="122" stroke="#646973" strokeWidth="1.25" strokeDasharray="4 3" />
            <text x="40" y="56" fill="#7C8794" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.5">
              SLOT 01
            </text>
            {/* Simplified Top-Down Vehicle Silhouette */}
            <rect x="48" y="72" width="70" height="70" rx="6" stroke="#BBCCD7" strokeWidth="1.5" fill="#181C22" />
            <rect x="56" y="84" width="54" height="36" rx="3" stroke="#7C8794" strokeWidth="1" />
            {/* Sensor Cone */}
            <path d="M83 144 L68 162 L98 162 Z" fill="rgba(187,204,215,0.12)" stroke="#BBCCD7" strokeWidth="1" />
            {/* Red Occupied LED */}
            <circle cx="122" cy="52" r="5.5" fill="#EF4444" />
            <circle cx="122" cy="52" r="10" stroke="rgba(239,68,68,0.45)" strokeWidth="1" />
            <text x="44" y="182" fill="#EF4444" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.4">
              RED LED · OCCUPIED
            </text>

            {/* Slot 02: Vacant */}
            <rect x="282" y="38" width="110" height="122" stroke="#646973" strokeWidth="1.25" strokeDasharray="4 3" />
            <text x="294" y="56" fill="#7C8794" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.5">
              SLOT 02
            </text>
            <path d="M337 142 L322 162 L352 162 Z" fill="rgba(52,211,153,0.10)" stroke="#34D399" strokeWidth="1" strokeDasharray="2 2" />
            {/* Green Available LED */}
            <circle cx="376" cy="52" r="5.5" fill="#34D399" />
            <circle cx="376" cy="52" r="10" stroke="rgba(52,211,153,0.45)" strokeWidth="1" />
            <text x="297" y="182" fill="#34D399" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.4">
              GREEN LED · VACANT
            </text>

            {/* Central Controller Block */}
            <rect x="164" y="84" width="92" height="58" stroke="#BBCCD7" strokeWidth="1.4" fill="#0E1013" />
            <text x="210" y="110" textAnchor="middle" fill="#D7E2EA" fontSize="10" fontWeight="600" fontFamily="Kanit, sans-serif" letterSpacing="1.4">
              DECISION
            </text>
            <text x="210" y="125" textAnchor="middle" fill="#7C8794" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              LOGIC MCU
            </text>
            <path d="M138 113 H164 M256 113 H282" stroke="#BBCCD7" strokeWidth="1.25" />
          </svg>
        )}

        {kind === 'flood-barrier' && (
          <svg
            viewBox="0 0 420 230"
            className="w-full h-full max-w-[390px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Channel Ground Plane */}
            <line x1="28" y1="184" x2="392" y2="184" stroke="#646973" strokeWidth="1.5" />
            <path d="M34 192 L44 184 M64 192 L74 184 M94 192 L104 184 M124 192 L134 184 M154 192 L164 184 M184 192 L194 184 M214 192 L224 184 M244 192 L254 184 M274 192 L284 184 M304 192 L314 184 M334 192 L344 184 M364 192 L374 184" stroke="#646973" strokeWidth="1" opacity="0.55" />

            {/* Water Side Shading & Level Lines */}
            <path d="M28 112 Q70 105 112 112 T196 112 L196 184 L28 184 Z" fill="rgba(125,211,252,0.08)" />
            <path d="M28 112 Q70 105 112 112 T196 112" stroke="#7DD3FC" strokeWidth="1.4" />
            <path d="M40 132 Q80 127 120 132 T188 132" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />

            {/* Pressure / Level Float Chamber */}
            <rect x="64" y="136" width="44" height="48" stroke="#BBCCD7" strokeWidth="1.2" fill="#0E1013" />
            <line x1="86" y1="122" x2="86" y2="154" stroke="#7DD3FC" strokeWidth="1.4" />
            <rect x="74" y="150" width="24" height="10" stroke="#BBCCD7" strokeWidth="1.2" fill="#181C22" />
            <text x="86" y="100" textAnchor="middle" fill="#7C8794" fontSize="8.5" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              LEVEL / PRESSURE
            </text>

            {/* Linkage & Barrier Gate Arm */}
            <path d="M108 168 L224 168" stroke="#646973" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Ghosted Stowed Position */}
            <rect x="224" y="172" width="112" height="10" stroke="#646973" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
            {/* Active Raised Barrier Plate */}
            <g transform="rotate(-58 224 176)">
              <rect x="224" y="168" width="126" height="14" stroke="#BBCCD7" strokeWidth="1.6" fill="#181C22" />
            </g>
            {/* Pivot Hinge */}
            <circle cx="224" cy="176" r="7" fill="#0E1013" stroke="#BBCCD7" strokeWidth="1.6" />
            <circle cx="224" cy="176" r="2.2" fill="#BBCCD7" />

            {/* Rotation Arc Callout */}
            <path d="M312 174 A90 90 0 0 0 278 96" stroke="#7DD3FC" strokeWidth="1.1" strokeDasharray="3 3" />
            <text x="330" y="72" fill="#D7E2EA" fontSize="9.5" fontFamily="Kanit, sans-serif" letterSpacing="1.3">
              BARRIER GATE
            </text>
            <text x="330" y="85" fill="#7C8794" fontSize="8.5" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              CAD CONCEPT
            </text>
          </svg>
        )}

        {kind === 'esp32-dashboard' && (
          <svg
            viewBox="0 0 420 230"
            className="w-full h-full max-w-[390px]"
            fill="none"
            aria-hidden="true"
          >
            {/* ESP32 Block */}
            <rect x="24" y="74" width="96" height="84" stroke="#BBCCD7" strokeWidth="1.4" fill="#0E1013" />
            <text x="72" y="108" textAnchor="middle" fill="#D7E2EA" fontSize="11" fontWeight="600" fontFamily="Kanit, sans-serif" letterSpacing="1.4">
              ESP32
            </text>
            <text x="72" y="124" textAnchor="middle" fill="#7C8794" fontSize="8.5" fontFamily="Kanit, sans-serif" letterSpacing="1">
              SENSOR NODE
            </text>
            <line x1="38" y1="140" x2="106" y2="140" stroke="#646973" strokeWidth="1" />
            <text x="72" y="152" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              ADC / GPIO
            </text>

            {/* Serial Arrow */}
            <line x1="120" y1="116" x2="178" y2="116" stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="4 3" />
            <polygon points="178,112 186,116 178,120" fill="#7DD3FC" />
            <text x="150" y="104" textAnchor="middle" fill="#BBCCD7" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1.1">
              UART SERIAL
            </text>

            {/* Python Backend + Live Graph Panel */}
            <rect x="188" y="48" width="206" height="136" stroke="#BBCCD7" strokeWidth="1.4" fill="#0E1013" />
            <text x="202" y="68" fill="#D7E2EA" fontSize="9.5" fontWeight="600" fontFamily="Kanit, sans-serif" letterSpacing="1.3">
              PYTHON TELEMETRY LOG
            </text>
            <line x1="202" y1="78" x2="380" y2="78" stroke="#646973" strokeWidth="0.8" opacity="0.5" />
            {/* Grid inside graph */}
            <line x1="206" y1="160" x2="378" y2="160" stroke="#646973" strokeWidth="1" />
            <line x1="206" y1="92" x2="206" y2="160" stroke="#646973" strokeWidth="1" />
            {/* Signal Waveform */}
            <polyline
              points="206,144 226,136 244,118 264,126 286,102 308,116 330,96 352,110 376,98"
              stroke="#7DD3FC"
              strokeWidth="1.8"
              fill="none"
            />
            <circle cx="286" cy="102" r="3" fill="#BBCCD7" />
            <circle cx="330" cy="96" r="3" fill="#BBCCD7" />
            <circle cx="376" cy="98" r="3" fill="#7DD3FC" />
            <text x="292" y="175" textAnchor="middle" fill="#7C8794" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              CONTINUOUS DATA ACQUISITION
            </text>
          </svg>
        )}

        {kind === 'driveguard' && (
          <svg
            viewBox="0 0 420 230"
            className="w-full h-full max-w-[390px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Vision / Eye Landmark Reticle */}
            <rect x="26" y="48" width="136" height="134" stroke="#646973" strokeWidth="1.2" fill="#0E1013" />
            <text x="94" y="68" textAnchor="middle" fill="#7C8794" fontSize="8.5" fontFamily="Kanit, sans-serif" letterSpacing="1.3">
              OPENCV + MEDIAPIPE
            </text>
            {/* Eye Aspect Ratio Schematic */}
            <path d="M52 108 Q94 84 136 108 Q94 132 52 108 Z" stroke="#BBCCD7" strokeWidth="1.4" />
            <circle cx="94" cy="108" r="7" stroke="#7DD3FC" strokeWidth="1.2" />
            <line x1="94" y1="90" x2="94" y2="126" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="56" y1="108" x2="132" y2="108" stroke="#646973" strokeWidth="1" strokeDasharray="2 2" />
            <text x="94" y="150" textAnchor="middle" fill="#BBCCD7" fontSize="9" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              EAR &amp; MAR DETECTION
            </text>
            <text x="94" y="166" textAnchor="middle" fill="#7C8794" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              ANDROID MONITORING
            </text>

            {/* BLE Link */}
            <line x1="162" y1="115" x2="220" y2="115" stroke="#7DD3FC" strokeWidth="1.4" strokeDasharray="3 3" />
            <polygon points="220,111 228,115 220,119" fill="#7DD3FC" />
            <text x="194" y="103" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              BLE
            </text>

            {/* ESP32 + Alert Peripherals */}
            <rect x="230" y="84" width="66" height="62" stroke="#BBCCD7" strokeWidth="1.4" fill="#0E1013" />
            <text x="263" y="113" textAnchor="middle" fill="#D7E2EA" fontSize="10" fontWeight="600" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              ESP32
            </text>
            <text x="263" y="128" textAnchor="middle" fill="#7C8794" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              NODE
            </text>

            <path d="M296 98 H324 M296 115 H324 M296 132 H324" stroke="#646973" strokeWidth="1.2" />
            <rect x="324" y="86" width="72" height="20" stroke="#BBCCD7" strokeWidth="1" fill="#16191D" />
            <text x="360" y="99" textAnchor="middle" fill="#D7E2EA" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              16×2 LCD
            </text>
            <rect x="324" y="110" width="72" height="20" stroke="#BBCCD7" strokeWidth="1" fill="#16191D" />
            <text x="360" y="123" textAnchor="middle" fill="#D7E2EA" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              BUZZER
            </text>
            <rect x="324" y="134" width="72" height="20" stroke="#BBCCD7" strokeWidth="1" fill="#16191D" />
            <text x="360" y="147" textAnchor="middle" fill="#D7E2EA" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1">
              HAPTIC MOTOR
            </text>
          </svg>
        )}

        {kind === 'nifty50' && (
          <svg
            viewBox="0 0 420 230"
            className="w-full h-full max-w-[390px]"
            fill="none"
            aria-hidden="true"
          >
            {/* Plot Frame */}
            <rect x="44" y="42" width="332" height="144" stroke="#646973" strokeWidth="1.2" fill="#0E1013" />
            <line x1="68" y1="164" x2="356" y2="164" stroke="#646973" strokeWidth="1.1" />
            <line x1="68" y1="62" x2="68" y2="164" stroke="#646973" strokeWidth="1.1" />

            {/* Scatter Points */}
            <circle cx="88" cy="146" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="110" cy="134" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="132" cy="140" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="154" cy="122" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="176" cy="128" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="198" cy="112" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="220" cy="105" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="242" cy="114" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="264" cy="96" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="286" cy="90" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="308" cy="98" r="3" fill="#BBCCD7" opacity="0.7" />
            <circle cx="330" cy="80" r="3" fill="#BBCCD7" opacity="0.7" />

            {/* Regression Fit Line */}
            <line x1="78" y1="150" x2="346" y2="78" stroke="#7DD3FC" strokeWidth="2" />
            <text x="84" y="76" fill="#D7E2EA" fontSize="9.5" fontWeight="600" fontFamily="Kanit, sans-serif" letterSpacing="1.3">
              HISTORICAL TREND REGRESSION
            </text>
            <text x="212" y="177" textAnchor="middle" fill="#7C8794" fontSize="8" fontFamily="Kanit, sans-serif" letterSpacing="1.2">
              PANDAS · NUMPY · MATPLOTLIB · SEABORN
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};

export default ProjectBlueprintVisual;
