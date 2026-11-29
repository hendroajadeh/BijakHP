import React from 'react';

const SCALE_NOTES = [
  { code: '0.0', text: 'Tidak dialami / kondisi aman' },
  { code: '0.4', text: 'Indikasi ringan / mulai terasa' },
  { code: '0.7', text: 'Cukup signifikan / sering terjadi' },
  { code: '1.0', text: 'Kondisi penuh / parah / pasti' },
];

/**
 * Kotak catatan ringkas arti tingkatan bobot CF_user bergaya technical blueprint.
 */
export default function ScaleLegendBox() {
  return (
    <div className="bg-[#081324] border border-white/15 px-4 py-3 mb-4 font-mono-tech">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 bg-[#E6192E] inline-block shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-white">
          CATATAN SKALA BOBOT (CF USER)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
        {SCALE_NOTES.map((item) => (
          <div key={item.code} className="flex items-baseline gap-1.5 text-[#CBD5E1]">
            <span className="text-[#E6192E] font-bold shrink-0">{item.code}:</span>
            <span className="leading-snug">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
