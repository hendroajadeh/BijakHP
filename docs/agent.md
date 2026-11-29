# Agent Instructions

## Tech Stack
- React (Vite) + Tailwind CSS + Lucide React (untuk ikon).
- Jangan gunakan library UI yang terlalu berat; bangun komponen bersih dengan Tailwind.

## Struktur Folder Wajib
Pisahkan logika sistem pakar dari tampilan UI:
- `src/data/knowledgeBase.js` -> Berisi array `SYMPTOMS`, `VERDICTS`, dan `RULES` (mapping gejala ke vonis beserta `cfPakar`).
- `src/engine/inferenceEngine.js` -> Fungsi murni (`pure function`) untuk menjalankan Forward Chaining & Certainty Factor serta mengembalikan `trace` (jejak perhitungan) untuk Explanation Facility.
- `src/components/` -> Komponen UI modular (`DiagnosisWizard.jsx`, `ResultView.jsx`, `ExplanationAccordion.jsx`).

## Aturan Ketat
1. **Dilarang Hardcode Keputusan:** Jangan pernah menulis `if (baterai && layar) return 'Wajib Ganti'`. Semua hasil wajib dihitung dinamis dari `knowledgeBase.js` melalui `inferenceEngine.js`.
2. **Validasi Matematika:** Pastikan nilai CF akhir selalu berada di rentang `0.0` hingga `1.0` (0%–100%). Jika user memilih "Tidak" pada semua gejala, tampilkan status "HP Sehat / Tidak Ada Keluhan" secara *graceful* (jangan `NaN`).
3. **Bahasa:** Seluruh teks UI, gejala, dan rekomendasi wajib menggunakan Bahasa Indonesia yang santai, lugas, dan tidak kaku.