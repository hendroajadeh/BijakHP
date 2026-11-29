import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare } from 'lucide-react';
import { CLUSTERS, SYMPTOMS } from '../data/knowledgeBase.js';
import ScaleLegendBox from './ScaleLegendBox.jsx';
import SymptomRow from './SymptomRow.jsx';

/**
 * Wizard 3 Langkah (Konsultasi Terarah) sesuai PRD.md agar nyaman di layar mobile maupun desktop.
 */
export default function DiagnosisWizard({ userInputs, onUpdateInput, onReset, onAnalyze }) {
  const [stepIndex, setStepIndex] = useState(0);
  const currentCluster = CLUSTERS[stepIndex];
  const clusterSymptoms = SYMPTOMS.filter((s) => s.clusterId === currentCluster.id);
  const totalSelected = SYMPTOMS.filter((s) => (userInputs[s.id] ?? 0) > 0).length;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === CLUSTERS.length - 1;

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header Wizard */}
      <div className="pb-6 border-b border-white/20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-3 h-3 bg-[#E6192E] -skew-x-12" aria-hidden="true" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8]">
              KONSULTASI TERARAH / LANGKAH {currentCluster.number} DARI 03
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-4xl sm:text-5xl text-white">
            {currentCluster.title}
          </h2>
        </div>

        <div className="font-mono-tech text-xs text-[#CBD5E1] bg-[#081324] border border-white/20 px-3 py-2 shrink-0">
          TOTAL TERPILIH: <span className="text-[#E6192E] font-bold">{totalSelected}</span> /{' '}
          {SYMPTOMS.length}
        </div>
      </div>

      {/* Stepper Bar 3 Tahap */}
      <div className="grid grid-cols-3 border-b border-white/20">
        {CLUSTERS.map((cluster, idx) => {
          const active = idx === stepIndex;
          const count = SYMPTOMS.filter(
            (s) => s.clusterId === cluster.id && (userInputs[s.id] ?? 0) > 0
          ).length;
          return (
            <button
              key={cluster.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`py-3 px-3 text-left border-r last:border-r-0 border-white/20 transition-colors cursor-pointer ${
                active ? 'bg-[#162C4E] border-b-2 border-b-[#E6192E]' : 'bg-[#081324] hover:bg-[#162C4E]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-bold text-[#E6192E]">
                  {cluster.number}
                </span>
                <span className="font-mono-tech text-[10px] text-[#94A3B8]">{count}/4</span>
              </div>
              <p className="text-xs font-semibold text-white truncate mt-1">{cluster.title}</p>
            </button>
          );
        })}
      </div>

      {/* Deskripsi Klaster */}
      <div className="py-4 border-b border-white/15">
        <p className="text-sm text-[#CBD5E1]">{currentCluster.subtitle}</p>
      </div>

      <div className="pt-4">
        <ScaleLegendBox />
      </div>

      {/* Daftar Gejala Klaster Aktif */}
      <div className="divide-y divide-white/15">
        {clusterSymptoms.map((symptom) => (
          <SymptomRow
            key={symptom.id}
            symptom={symptom}
            value={userInputs[symptom.id] ?? 0}
            onChange={onUpdateInput}
          />
        ))}
      </div>

      {/* Navigasi Bawah Wizard */}
      <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className={`inline-flex items-center gap-2 px-4 py-3 border text-xs sm:text-sm font-medium transition-colors ${
              isFirst
                ? 'border-white/10 text-[#94A3B8]/40 cursor-not-allowed'
                : 'border-white/25 text-white hover:border-white cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="font-mono-tech text-xs uppercase tracking-wider text-[#94A3B8] hover:text-white underline underline-offset-4 px-2 cursor-pointer"
          >
            Reset
          </button>
        </div>

        {!isLast ? (
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(CLUSTERS.length - 1, i + 1))}
            className="inline-flex items-center gap-2 bg-[#162C4E] hover:bg-[#081324] text-white font-semibold text-sm px-6 py-3 border border-white/30 transition-colors cursor-pointer"
          >
            <span>Klaster berikutnya</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onAnalyze}
            className="inline-flex items-center gap-2 bg-[#E6192E] hover:bg-[#C81426] text-white font-semibold text-sm px-6 py-3 border border-[#E6192E] transition-colors cursor-pointer"
          >
            <CheckSquare className="w-4 h-4" />
            <span>Telusuri vonis</span>
          </button>
        )}
      </div>
    </section>
  );
}
