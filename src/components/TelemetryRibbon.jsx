import React from 'react';
import { RULES, SYMPTOMS, VERDICTS } from '../data/knowledgeBase.js';

export default function TelemetryRibbon() {
  return (
    <div className="w-full bg-[#E6192E] border-y border-white/30 text-white">
      <div className="max-w-6xl mx-auto flex flex-wrap items-stretch">
        <div className="px-5 py-3 border-r border-white/30 flex items-baseline gap-2.5">
          <span className="font-display font-extrabold text-3xl leading-none">
            {SYMPTOMS.length}
          </span>
          <span className="font-mono-tech text-xs uppercase tracking-wider font-semibold">
            GEJALA
          </span>
        </div>

        <div className="px-5 py-3 border-r border-white/30 flex items-baseline gap-2.5">
          <span className="font-display font-extrabold text-3xl leading-none">
            {RULES.length}
          </span>
          <span className="font-mono-tech text-xs uppercase tracking-wider font-semibold">
            ATURAN
          </span>
        </div>

        <div className="px-5 py-3 border-r border-white/30 flex items-baseline gap-2.5">
          <span className="font-display font-extrabold text-3xl leading-none">
            {VERDICTS.length}
          </span>
          <span className="font-mono-tech text-xs uppercase tracking-wider font-semibold">
            VONIS
          </span>
        </div>

        <div className="flex-1 px-5 py-3 flex items-center justify-start sm:justify-end">
          <span className="font-mono-tech text-xs uppercase tracking-widest font-bold">
            CATATAN PEMERIKSAAN SMARTPHONE
          </span>
        </div>
      </div>
    </div>
  );
}
