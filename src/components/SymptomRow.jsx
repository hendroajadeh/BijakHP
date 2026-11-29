import React from 'react';
import { CF_USER_LEVELS } from '../data/knowledgeBase.js';

/**
 * Baris gejala standar dengan 4 tombol kotak tajam tingkat keparahan (CF_user).
 */
export default function SymptomRow({ symptom, value = 0, onChange }) {
  const isActive = value > 0;

  return (
    <div className="py-4 border-t border-white/15 first:border-t-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2.5">
            <span
              className={`font-mono-tech text-[11px] font-bold px-2 py-0.5 border shrink-0 mt-0.5 ${
                isActive
                  ? 'bg-[#E6192E] border-[#E6192E] text-white'
                  : 'bg-[#081324] border-white/25 text-[#94A3B8]'
              }`}
            >
              {symptom.code}
            </span>
            <div>
              <p className="text-sm sm:text-[15px] font-medium text-white leading-snug">
                {symptom.name}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                {symptom.detail}
              </p>
            </div>
          </div>
        </div>

        {/* 4 tombol kotak tajam */}
        <div
          className="grid grid-cols-4 gap-1.5 shrink-0 w-full md:w-auto"
          role="group"
          aria-label={`Tingkat keparahan untuk ${symptom.code}`}
        >
          {CF_USER_LEVELS.map((level, index) => {
            const displayLabel = symptom.scaleLabels?.[index] ?? level.label;
            const selected = value === level.value;
            const activeRed = selected && level.value > 0;
            const activeZero = selected && level.value === 0;

            return (
              <button
                key={`${symptom.id}-${level.shortLabel}`}
                type="button"
                onClick={() => onChange(symptom.id, level.value)}
                title={`${displayLabel} (CF User: ${level.shortLabel}) — ${level.description}`}
                className={`px-2.5 py-2 min-w-[68px] border text-xs font-medium transition-colors cursor-pointer text-center ${
                  activeRed
                    ? 'bg-[#E6192E] border-[#E6192E] text-white font-semibold'
                    : activeZero
                      ? 'bg-[#081324] border-white/45 text-white'
                      : 'bg-transparent border-white/20 text-[#CBD5E1] hover:border-white/50 hover:text-white'
                }`}
              >
                <span className="block leading-tight whitespace-nowrap">{displayLabel}</span>
                <span
                  className={`block font-mono-tech text-[10px] mt-0.5 ${
                    activeRed ? 'text-white/90' : 'text-[#94A3B8]'
                  }`}
                >
                  {level.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
