import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Explanation Facility: Menampilkan transparansi perhitungan Forward Chaining & Certainty Factor.
 */
export default function ExplanationAccordion({ trace, scores }) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterVerdict, setFilterVerdict] = useState('ALL');

  if (!trace || trace.length === 0) {
    return null;
  }

  const filteredTrace =
    filterVerdict === 'ALL'
      ? trace
      : trace.filter((item) => item.verdictId === filterVerdict);

  return (
    <div className="border border-white/25 bg-[#081324] print-reset">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#162C4E]/60 transition-colors"
      >
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E6192E] block mb-1">
            EXPLANATION FACILITY / TRANSPARANSI INFERENSI
          </span>
          <span className="text-base sm:text-lg font-bold text-white">
            Jejak Aturan (CF Engine) — {trace.length} Aturan Terpicu
          </span>
        </div>

        <span className="w-8 h-8 border border-white/25 flex items-center justify-center text-white shrink-0">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-white/20 p-5 space-y-5">
          {/* Rumus CF */}
          <div className="bg-[#0F223D] border border-white/20 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="font-mono-tech text-xs text-[#CBD5E1] space-y-1">
              <p>
                <span className="text-[#94A3B8]">[1]</span> CF_gejala = CF_pakar × CF_user
              </p>
              <p>
                <span className="text-[#94A3B8]">[2]</span> CF_combine = CF_lama + CF_baru × (1 −
                CF_lama)
              </p>
            </div>

            {/* Filter per Vonis */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterVerdict('ALL')}
                className={`font-mono-tech text-[11px] px-2.5 py-1.5 border cursor-pointer ${
                  filterVerdict === 'ALL'
                    ? 'bg-[#E6192E] border-[#E6192E] text-white'
                    : 'bg-transparent border-white/20 text-[#CBD5E1] hover:border-white/50'
                }`}
              >
                SEMUA ({trace.length})
              </button>
              {scores.map((s) => (
                <button
                  key={s.verdict.id}
                  type="button"
                  onClick={() => setFilterVerdict(s.verdict.id)}
                  className={`font-mono-tech text-[11px] px-2.5 py-1.5 border cursor-pointer ${
                    filterVerdict === s.verdict.id
                      ? 'bg-[#E6192E] border-[#E6192E] text-white'
                      : 'bg-transparent border-white/20 text-[#CBD5E1] hover:border-white/50'
                  }`}
                >
                  {s.verdict.code} ({s.percentage}%)
                </button>
              ))}
            </div>
          </div>

          {/* Tabel Audit Monospace */}
          <div className="overflow-x-auto border border-white/20">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#162C4E] border-b border-white/20 font-mono-tech text-[11px] uppercase tracking-wider text-[#CBD5E1]">
                  <th className="py-2.5 px-3 border-r border-white/15">RULE</th>
                  <th className="py-2.5 px-3 border-r border-white/15">KODE</th>
                  <th className="py-2.5 px-3 border-r border-white/15">GEJALA AKTIF</th>
                  <th className="py-2.5 px-3 border-r border-white/15">VONIS</th>
                  <th className="py-2.5 px-3 border-r border-white/15 text-right">CF PAKAR</th>
                  <th className="py-2.5 px-3 border-r border-white/15 text-right">CF USER</th>
                  <th className="py-2.5 px-3 border-r border-white/15 text-right">CF GEJALA</th>
                  <th className="py-2.5 px-3 text-right">CF COMBINE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/15 text-xs">
                {filteredTrace.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-4 px-3 text-center text-[#94A3B8] font-mono-tech">
                      Tidak ada aturan terpicu untuk vonis ini.
                    </td>
                  </tr>
                ) : (
                  filteredTrace.map((row) => (
                    <tr key={`${row.ruleId}-${row.step}`} className="hover:bg-[#162C4E]/40">
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech text-[#94A3B8]">
                        {row.ruleId}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech font-bold text-[#E6192E]">
                        {row.symptomCode}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 text-white max-w-xs">
                        {row.symptomName}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech text-[#CBD5E1] whitespace-nowrap">
                        {row.verdictCode} · {row.verdictTitle}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech text-right text-[#CBD5E1]">
                        {row.cfPakar.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech text-right text-[#CBD5E1]">
                        {row.cfUser.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 border-r border-white/15 font-mono-tech text-right text-white">
                        {row.cfGejala.toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3 font-mono-tech text-right font-bold text-white bg-[#162C4E]/50">
                        {row.cfCombine.toFixed(4)}{' '}
                        <span className="text-[#94A3B8] font-normal">
                          ({(row.cfCombine * 100).toFixed(1)}%)
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
