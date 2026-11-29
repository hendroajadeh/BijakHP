import React from 'react';
import { CLUSTERS, RULES, SYMPTOMS, VERDICTS } from '../data/knowledgeBase.js';

export default function RuleBook({ onGoToInspection }) {
  const symptomById = new Map(SYMPTOMS.map((s) => [s.id, s]));
  const verdictById = new Map(VERDICTS.map((v) => [v.id, v]));

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Header Buku Aturan */}
      <div className="pb-6 border-b border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-3 h-3 bg-[#E6192E] -skew-x-12" aria-hidden="true" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8]">
              KNOWLEDGE BASE / TRANSPARANSI SISTEM PAKAR
            </span>
          </div>
          <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.9] text-4xl sm:text-5xl text-white">
            Buku Aturan.
          </h1>
        </div>

        <button
          type="button"
          onClick={onGoToInspection}
          className="bg-[#E6192E] hover:bg-[#C81426] text-white font-semibold text-xs sm:text-sm px-5 py-3 border border-[#E6192E] cursor-pointer self-start md:self-auto"
        >
          Kembali ke Lembar Inspeksi →
        </button>
      </div>

      {/* Ringkasan Formula Inference Engine */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#081324] border border-white/20 p-5">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E6192E] block mb-2">
            01 / METODE INFERENSI
          </span>
          <h2 className="text-lg font-bold text-white mb-2">Forward Chaining + CF</h2>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            Mesin mengevaluasi seluruh {RULES.length} aturan secara dinamis dari gejala yang aktif,
            lalu menggabungkan bobot keyakinan tiap vonis tanpa percabangan if-else statis.
          </p>
        </div>

        <div className="bg-[#081324] border border-white/20 p-5">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E6192E] block mb-2">
            02 / RUMUS PER GEJALA
          </span>
          <p className="font-mono-tech text-sm font-bold text-white mb-2">
            CF_gejala = CF_pakar × CF_user
          </p>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            Skala input user: Tidak (0.0), Ringan (0.4), Sedang (0.7), Parah (1.0).
          </p>
        </div>

        <div className="bg-[#081324] border border-white/20 p-5">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E6192E] block mb-2">
            03 / RUMUS KOMBINASI
          </span>
          <p className="font-mono-tech text-sm font-bold text-white mb-2">
            CF = CF_lama + CF_baru × (1 − CF_lama)
          </p>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            Nilai akhir dinormalisasi pada rentang 0.0–1.0 (0%–100%) untuk setiap vonis.
          </p>
        </div>
      </div>

      {/* Daftar 4 Vonis Utama */}
      <div>
        <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8] mb-4">
          DAFTAR VONIS KEPUTUSAN ({VERDICTS.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VERDICTS.map((v) => (
            <div key={v.id} className="bg-[#162C4E] border border-white/20 p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-tech text-xs font-bold bg-[#081324] border border-white/25 px-2.5 py-1 text-white">
                  {v.code}
                </span>
                <span className="font-mono-tech text-[11px] text-[#E6192E] font-bold">
                  {v.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">{v.title}</h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{v.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabel 16 Aturan */}
      <div>
        <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8] mb-4">
          TABEL ATURAN &amp; BOBOT CF PAKAR ({RULES.length} ATURAN)
        </h2>
        <div className="overflow-x-auto border border-white/20 bg-[#081324]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#162C4E] border-b border-white/20 font-mono-tech text-[11px] uppercase tracking-wider text-[#CBD5E1]">
                <th className="py-3 px-3 border-r border-white/15">RULE</th>
                <th className="py-3 px-3 border-r border-white/15">KODE</th>
                <th className="py-3 px-3 border-r border-white/15">GEJALA (IF)</th>
                <th className="py-3 px-3 border-r border-white/15">VONIS (THEN)</th>
                <th className="py-3 px-3 border-r border-white/15 text-right">CF PAKAR</th>
                <th className="py-3 px-3">RASIONAL PAKAR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/15 text-xs">
              {RULES.map((rule) => {
                const symptom = symptomById.get(rule.symptomId);
                const verdict = verdictById.get(rule.verdictId);
                return (
                  <tr key={rule.id} className="hover:bg-[#162C4E]/40">
                    <td className="py-3 px-3 border-r border-white/15 font-mono-tech font-bold text-white">
                      {rule.id}
                    </td>
                    <td className="py-3 px-3 border-r border-white/15 font-mono-tech font-bold text-[#E6192E]">
                      {symptom?.code}
                    </td>
                    <td className="py-3 px-3 border-r border-white/15 text-white min-w-[220px]">
                      {symptom?.name}
                    </td>
                    <td className="py-3 px-3 border-r border-white/15 font-mono-tech text-[#CBD5E1] whitespace-nowrap">
                      {verdict?.code} · {verdict?.title}
                    </td>
                    <td className="py-3 px-3 border-r border-white/15 font-mono-tech text-right font-bold text-white">
                      {rule.cfPakar.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-[#CBD5E1] min-w-[240px]">{rule.rationale}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daftar 12 Gejala per Klaster */}
      <div>
        <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#94A3B8] mb-4">
          INDEKS GEJALA ({SYMPTOMS.length} GEJALA DALAM {CLUSTERS.length} KLASTER)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CLUSTERS.map((cluster) => (
            <div key={cluster.id} className="border border-white/20 bg-[#081324] p-5">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-white/20">
                <span className="font-mono-tech text-xs font-bold bg-[#E6192E] text-white px-2 py-0.5">
                  {cluster.number}
                </span>
                <h3 className="text-sm font-bold text-white">{cluster.title}</h3>
              </div>
              <ul className="space-y-3">
                {SYMPTOMS.filter((s) => s.clusterId === cluster.id).map((s) => (
                  <li key={s.id} className="text-xs border-b border-white/10 last:border-b-0 pb-2.5 last:pb-0">
                    <span className="font-mono-tech text-[#E6192E] font-bold mr-1.5">
                      {s.code}
                    </span>
                    <span className="text-white font-medium">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
