import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { CLUSTERS, SYMPTOMS } from '../data/knowledgeBase.js';
import ScaleLegendBox from './ScaleLegendBox.jsx';
import SymptomRow from './SymptomRow.jsx';

export default function InspectionSheet({ userInputs, onUpdateInput, onReset, onAnalyze }) {
  const [openClusters, setOpenClusters] = useState({
    hardware: true,
    software: false,
    ekonomi: false,
  });

  const toggleCluster = (clusterId) => {
    setOpenClusters((prev) => ({
      ...prev,
      [clusterId]: !prev[clusterId],
    }));
  };

  const activeList = SYMPTOMS.filter((s) => (userInputs[s.id] ?? 0) > 0);
  const selectedCount = activeList.length;
  const formattedCount = String(selectedCount).padStart(2, '0');

  return (
    <section id="cek" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Header Seksi */}
      <div className="pb-6 border-b border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-3 h-3 bg-[#E6192E] -skew-x-12" aria-hidden="true" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8]">
              LEMBAR INSPEKSI / 01-03
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-4xl sm:text-5xl text-white">
            Pilih gejala.
          </h2>
        </div>

        <p className="text-sm text-[#CBD5E1] max-w-md leading-relaxed">
          Pilih kondisi yang paling mendekati keadaan HP lu saat ini. Gejala yang dilewati atau
          dibiarkan di <span className="font-mono-tech text-white">Tidak (0.0)</span> otomatis
          dianggap tidak dialami.
        </p>
      </div>

      {/* Grid 2 Kolom: Kiri 65% Accordion Gejala / Kanan 35% Sticky Lembar Kerja */}
      <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-8 lg:gap-10 pt-6 items-start">
        {/* Kiri: Daftar Klaster Accordion (tanpa kotak pembungkus masing-masing klaster) */}
        <div>
          <ScaleLegendBox />
          {CLUSTERS.map((cluster) => {
            const clusterSymptoms = SYMPTOMS.filter((s) => s.clusterId === cluster.id);
            const activeInCluster = clusterSymptoms.filter(
              (s) => (userInputs[s.id] ?? 0) > 0
            ).length;
            const isOpen = !!openClusters[cluster.id];

            return (
              <div key={cluster.id} className="border-b border-white/20">
                <button
                  type="button"
                  onClick={() => toggleCluster(cluster.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 bg-[#081324] border border-white/25 font-mono-tech text-xs font-bold text-white flex items-center justify-center shrink-0">
                      {cluster.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#CBD5E1] transition-colors">
                        {cluster.title}
                      </h3>
                      <p className="text-xs text-[#94A3B8] truncate">{cluster.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono-tech text-xs text-[#CBD5E1]">
                      <span className={activeInCluster > 0 ? 'text-[#E6192E] font-bold' : ''}>
                        {activeInCluster}
                      </span>{' '}
                      / {clusterSymptoms.length}
                    </span>
                    <span className="w-7 h-7 border border-white/20 flex items-center justify-center text-white group-hover:border-white/50">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-4 pl-0 sm:pl-12">
                    {clusterSymptoms.map((symptom) => (
                      <SymptomRow
                        key={symptom.id}
                        symptom={symptom}
                        value={userInputs[symptom.id] ?? 0}
                        onChange={onUpdateInput}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Kanan: Kartu LEMBAR KERJA Sticky dengan hard offset shadow */}
        <aside className="lg:sticky lg:top-6 bg-[#162C4E] border border-white/25 shadow-[6px_6px_0px_#081324]">
          {/* Header bar solid Midnight Navy */}
          <div className="bg-[#081324] px-4 py-3 border-b border-white/20 flex items-center justify-between">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-white">
              LEMBAR KERJA
            </span>
            <span className="font-mono-tech text-xs text-[#94A3B8]">Nº 01</span>
          </div>

          <div className="p-5 sm:p-6">
            {/* Angka raksasa condensed */}
            <div className="flex items-baseline gap-3">
              <span className="font-display font-extrabold text-6xl sm:text-7xl leading-none text-white">
                {formattedCount}
              </span>
              <span className="text-sm font-medium text-[#CBD5E1]">gejala dipilih</span>
            </div>

            <div className="my-5 border-t border-dashed border-white/20" />

            {/* Daftar ringkas atau catatan */}
            {selectedCount === 0 ? (
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-6">
                Belum ada gejala aktif terpilih. Jika HP memang aman tanpa keluhan, klik tombol
                di bawah untuk konfirmasi kondisi unit.
              </p>
            ) : (
              <div className="mb-6 space-y-2 max-h-48 overflow-y-auto pr-1">
                {activeList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 text-xs border-b border-white/10 pb-1.5"
                  >
                    <span className="text-[#CBD5E1] truncate">
                      <span className="font-mono-tech text-[#E6192E] font-bold mr-1.5">
                        {item.code}
                      </span>
                      {item.name}
                    </span>
                    <span className="font-mono-tech text-white shrink-0">
                      {Number(userInputs[item.id]).toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Tombol CTA penuh */}
            <button
              type="button"
              onClick={onAnalyze}
              className="w-full bg-[#E6192E] hover:bg-[#C81426] text-white font-semibold text-sm py-3.5 px-4 border border-[#E6192E] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Telusuri vonis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Link bawah Kosongkan pilihan */}
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onReset}
                disabled={selectedCount === 0}
                className={`font-mono-tech text-[11px] uppercase tracking-wider underline underline-offset-4 ${
                  selectedCount === 0
                    ? 'text-[#94A3B8]/50 cursor-not-allowed'
                    : 'text-[#CBD5E1] hover:text-white cursor-pointer'
                }`}
              >
                Kosongkan pilihan
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
