import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

const ZONES = [
  { code: '01', label: 'Layar & Fisik' },
  { code: '02', label: 'Baterai & Daya' },
  { code: '03', label: 'Mesin & Performa' },
  { code: '04', label: 'Ekonomi & Usia' },
];

export default function HeroBlueprint({ onStartInspection, onOpenRuleBook, onStartWizard }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-8 lg:gap-10 items-stretch">
        {/* Kolom Kiri (45%) */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            {/* Eyebrow tag */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-block w-3 h-3 bg-[#E6192E] -skew-x-12" aria-hidden="true" />
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8]">
                DIAGNOSA KELAYAKAN SMARTPHONE
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[4.25rem] sm:text-[5.5rem] lg:text-[6.25rem] text-white">
              <span className="block">CEK</span>
              <span className="block">
                HP LU
                <span
                  className="inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#E6192E] ml-1.5 align-baseline"
                  aria-hidden="true"
                />
              </span>
            </h1>

            {/* Subcopy */}
            <p className="mt-6 text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-md">
              Masih cukup direset, layak servis ringan, atau memang sudah waktunya pensiun? Hitung
              kelayakan HP secara objektif berbasis Certainty Factor — tanpa gimmick, anti-mubazir.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="button"
              onClick={onStartInspection}
              className="inline-flex items-center gap-2.5 bg-[#E6192E] hover:bg-[#C81426] text-white font-semibold text-sm sm:text-base px-6 py-3.5 border border-[#E6192E] transition-colors cursor-pointer"
            >
              <span>Mulai inspeksi</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenRuleBook}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white border-b border-white/50 hover:border-[#E6192E] hover:text-[#CBD5E1] pb-1 transition-colors cursor-pointer"
            >
              <span>Lihat buku aturan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onStartWizard}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#94A3B8] hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Mode wizard 3 langkah
            </button>
          </div>
        </div>

        {/* Kolom Kanan (55%): Kotak Skema Blueprint */}
        <div className="blueprint-grid border border-white/20 flex flex-col justify-between">
          {/* Header bar tipis */}
          <div className="px-4 py-2.5 border-b border-white/20 bg-[#081324] flex items-center justify-between">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#CBD5E1]">
              FIG 01 / PETA KOMPONEN
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E6192E] inline-block" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-white">
                03 KLASTER
              </span>
            </div>
          </div>

          {/* Visual Tengah: SVG Technical Line-Art Smartphone Blueprint */}
          <div className="p-4 sm:p-6 flex items-center justify-center">
            <svg
              viewBox="0 0 560 320"
              className="w-full h-auto max-h-[300px]"
              role="img"
              aria-label="Skema blueprint empat zona pemeriksaan smartphone"
            >
              {/* Crosshair & technical reference frame */}
              <line x1="20" y1="160" x2="540" y2="160" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
              <line x1="280" y1="14" x2="280" y2="306" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

              {/* Smartphone Chassis Outline (center) */}
              <rect
                x="212"
                y="26"
                width="136"
                height="268"
                fill="#0F223D"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {/* Inner Screen Bezel */}
              <rect
                x="220"
                y="38"
                width="120"
                height="244"
                fill="#081324"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1"
              />
              {/* Top speaker / sensor bar */}
              <rect x="262" y="31" width="36" height="3" fill="rgba(255,255,255,0.6)" />

              {/* Internal Zone 01: Display grid */}
              <rect
                x="226"
                y="46"
                width="108"
                height="58"
                fill="none"
                stroke="rgba(255,255,255,0.35)"
                strokeDasharray="3 3"
              />
              <line x1="226" y1="46" x2="334" y2="104" stroke="rgba(255,255,255,0.18)" />
              <line x1="334" y1="46" x2="226" y2="104" stroke="rgba(255,255,255,0.18)" />

              {/* Internal Zone 03: SoC / Motherboard block */}
              <rect
                x="230"
                y="114"
                width="54"
                height="54"
                fill="#162C4E"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
              <rect x="242" y="126" width="30" height="30" fill="none" stroke="#E6192E" strokeWidth="1.2" />
              <text
                x="257"
                y="144"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                SOC
              </text>

              {/* Internal Zone 02: Battery Cell + USB Port */}
              <rect
                x="230"
                y="178"
                width="98"
                height="74"
                fill="#162C4E"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1"
              />
              <line x1="242" y1="215" x2="316" y2="215" stroke="rgba(255,255,255,0.25)" strokeDasharray="2 2" />
              <text
                x="279"
                y="210"
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                LI-ION CELL
              </text>
              {/* USB-C Port bottom */}
              <rect x="266" y="286" width="28" height="8" fill="#E6192E" />

              {/* Side physical buttons */}
              <rect x="348" y="88" width="4" height="24" fill="#FFFFFF" />
              <rect x="348" y="122" width="4" height="16" fill="rgba(255,255,255,0.65)" />

              {/* Leader Line 01: Layar & Fisik (Top-Left) */}
              <polyline
                points="234,74 176,74 156,56 18,56"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1"
              />
              <rect x="231" y="71" width="6" height="6" fill="#E6192E" />
              <rect x="18" y="34" width="22" height="18" fill="#E6192E" />
              <text x="29" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                01
              </text>
              <text x="46" y="46" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Layar &amp; Fisik
              </text>

              {/* Leader Line 02: Baterai & Daya (Bottom-Left) */}
              <polyline
                points="230,224 174,224 156,246 18,246"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1"
              />
              <rect x="227" y="221" width="6" height="6" fill="#E6192E" />
              <rect x="18" y="224" width="22" height="18" fill="#E6192E" />
              <text x="29" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                02
              </text>
              <text x="46" y="236" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Baterai &amp; Daya
              </text>

              {/* Leader Line 03: Mesin & Performa (Top-Right) */}
              <polyline
                points="284,141 378,141 398,74 542,74"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1"
              />
              <rect x="281" y="138" width="6" height="6" fill="#E6192E" />
              <rect x="398" y="52" width="22" height="18" fill="#E6192E" />
              <text x="409" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                03
              </text>
              <text x="426" y="64" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Mesin &amp; Performa
              </text>

              {/* Leader Line 04: Ekonomi & Usia (Bottom-Right) */}
              <polyline
                points="340,262 384,262 402,246 542,246"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1"
              />
              <rect x="337" y="259" width="6" height="6" fill="#E6192E" />
              <rect x="398" y="224" width="22" height="18" fill="#E6192E" />
              <text x="409" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                04
              </text>
              <text x="426" y="236" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Ekonomi &amp; Usia
              </text>
            </svg>
          </div>

          {/* Footer bar tipis */}
          <div className="px-4 py-2.5 border-t border-white/20 bg-[#081324] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
              SKEMA PEMERIKSAAN / TANPA SKALA
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {ZONES.map((z) => (
                <span key={z.code} className="font-mono-tech text-[10px] text-[#CBD5E1]">
                  <span className="text-[#E6192E] font-bold">{z.code}</span> {z.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
