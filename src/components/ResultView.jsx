import React from 'react';
import { ArrowLeft, Printer, RotateCcw, ShieldCheck } from 'lucide-react';
import ExplanationAccordion from './ExplanationAccordion.jsx';

export default function ResultView({ diagnosis, onBackToEdit, onResetAll }) {
  const { isHealthy, activeSymptoms, scores, topResult, trace } = diagnosis;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Bar Navigasi Aksi Hasil */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/20">
        <button
          type="button"
          onClick={onBackToEdit}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ubah pilihan gejala</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 bg-[#162C4E] hover:bg-[#081324] text-xs font-mono-tech uppercase tracking-wider text-white cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak / Simpan Ringkasan</span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E6192E] bg-[#E6192E] hover:bg-[#C81426] text-xs font-mono-tech uppercase tracking-wider text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi Diagnosa</span>
          </button>
        </div>
      </div>

      {/* Kondisi 0 Gejala (Graceful Empty State) */}
      {isHealthy || !topResult ? (
        <div className="bg-[#162C4E] border border-white/25 shadow-[6px_6px_0px_#081324] print-reset">
          <div className="bg-[#081324] px-5 py-3 border-b border-white/20 flex items-center justify-between">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-white">
              HASIL ANALISIS / CF ENGINE
            </span>
            <span className="font-mono-tech text-xs text-[#94A3B8]">0 GEJALA AKTIF</span>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/20">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#081324] border border-white/25 px-3 py-1 mb-4">
                  <ShieldCheck className="w-4 h-4 text-[#E6192E]" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-white">
                    STATUS UNIT: PRIMA
                  </span>
                </div>
                <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-4xl sm:text-6xl text-white">
                  HP Sehat / Tidak Ada Keluhan
                </h1>
              </div>

              <div className="text-left md:text-right shrink-0">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#94A3B8] block">
                  SKOR KELUHAN
                </span>
                <span className="font-mono-tech font-bold text-4xl sm:text-5xl text-white">
                  0.0%
                </span>
              </div>
            </div>

            <p className="text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              Lu belum memilih satu pun gejala kerusakan (semua bernilai{' '}
              <span className="font-mono-tech text-white">0.0</span>). Artinya HP lu masih aman
              dipakai harian — tidak perlu servis dan jangan tergoda ganti HP baru kalau memang
              belum ada kebutuhan mendesak.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Blok Vonis Utama */}
          <div className="bg-[#162C4E] border border-white/25 shadow-[6px_6px_0px_#081324] print-reset">
            <div className="bg-[#081324] px-5 py-3 border-b border-white/20 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-white">
                HASIL ANALISIS / CF ENGINE
              </span>
              <span className="font-mono-tech text-xs text-[#CBD5E1]">
                {activeSymptoms.length} GEJALA AKTIF · {trace.length} ATURAN DIEVALUASI
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/20">
                <div>
                  <span className="inline-block bg-[#E6192E] text-white font-mono-tech text-[11px] font-bold uppercase tracking-widest px-3 py-1 mb-4">
                    {topResult.verdict.code} · {topResult.verdict.badge}
                  </span>
                  <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-4xl sm:text-6xl text-white">
                    {topResult.verdict.title}
                  </h1>
                </div>

                <div className="bg-[#081324] border border-white/25 px-5 py-4 shrink-0">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8] block mb-1">
                    KEYAKINAN PAKAR (CF)
                  </span>
                  <span className="font-mono-tech font-bold text-4xl sm:text-5xl text-white">
                    {topResult.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              <p className="mt-6 text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-3xl">
                {topResult.verdict.summary}
              </p>
            </div>
          </div>

          {/* Grid 2 Kolom: Perbandingan 4 Vonis + Saran Praktis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bar Perbandingan 4 Vonis */}
            <div className="bg-[#081324] border border-white/20 p-6 print-reset">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/20">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-white font-bold">
                  PERBANDINGAN SKOR 4 VONIS
                </span>
                <span className="font-mono-tech text-[11px] text-[#94A3B8]">0% – 100%</span>
              </div>

              <div className="space-y-4">
                {scores.map((item, idx) => {
                  const isTop = idx === 0 && item.cfTotal > 0;
                  return (
                    <div key={item.verdict.id}>
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`font-mono-tech text-[11px] font-bold px-1.5 py-0.5 ${
                              isTop ? 'bg-[#E6192E] text-white' : 'bg-[#162C4E] text-[#CBD5E1]'
                            }`}
                          >
                            {item.verdict.code}
                          </span>
                          <span className="text-sm font-semibold text-white truncate">
                            {item.verdict.title}
                          </span>
                        </div>
                        <span className="font-mono-tech text-sm font-bold text-white shrink-0">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>

                      {/* Bar persegi panjang tajam (0px radius) */}
                      <div className="w-full h-4 bg-[#0F223D] border border-white/20">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isTop ? 'bg-[#E6192E]' : 'bg-white/40'
                          }`}
                          style={{ width: `${Math.max(item.percentage, item.percentage > 0 ? 2 : 0)}%` }}
                        />
                      </div>

                      <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-[#94A3B8]">
                        <span>{item.ruleCount} aturan terpicu</span>
                        <span>CF = {item.cfTotal.toFixed(4)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Saran Praktis Lugas / Anti-Mubazir */}
            <div className="bg-[#162C4E] border border-white/20 p-6 flex flex-col justify-between print-reset">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/20">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-white font-bold">
                    {topResult.verdict.adviceTitle}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#E6192E] font-bold">
                    AKSI NYATA
                  </span>
                </div>

                <ul className="space-y-3.5">
                  {topResult.verdict.actions.map((action, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-[#CBD5E1] leading-relaxed">
                      <span className="font-mono-tech text-xs font-bold bg-[#081324] border border-white/25 text-white px-2 py-0.5 shrink-0 mt-0.5">
                        0{index + 1}
                      </span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-dashed border-white/25">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8] block mb-1">
                  CATATAN VALUE FOR MONEY
                </span>
                <p className="text-xs sm:text-sm text-white leading-relaxed">
                  {topResult.verdict.valueNote}
                </p>
              </div>
            </div>
          </div>

          {/* Explanation Facility */}
          <ExplanationAccordion trace={trace} scores={scores} />
        </>
      )}
    </section>
  );
}
