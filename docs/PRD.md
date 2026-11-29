# PRD: BijakHP — Sistem Pakar Diagnosa Kelayakan HP (Servis vs Ganti)

## 1. Gambaran Umum
Aplikasi web Sistem Pakar berbasis React untuk membantu pengguna memutuskan apakah HP mereka masih layak dirawat mandiri, cukup diservis, atau memang sudah wajib ganti.
- **Persona & Tone:** Jujur, objektif, dan membumi ala reviewer tech (*value for money*), dipadukan dengan prinsip bijak berteknologi / anti-mubazir (menghindari FOMO dan konsumtif tanpa terkesan menggurui).

## 2. Arsitektur Sistem Pakar (Wajib)
Sistem tidak boleh menggunakan logika percabangan `if-else` statis. Sistem wajib memisahkan 3 komponen utama:
1. **Knowledge Base (Basis Pengetahuan):** Menyimpan daftar Gejala (G01–G12), daftar Vonis/Keputusan (V01–V04), dan bobot `CF_pakar` (0.0 – 1.0) untuk tiap relasi gejala ke vonis.
2. **Inference Engine (Mesin Inferensi):** Menggunakan **Forward Chaining** + **Certainty Factor (CF)**.
   - Skala input user (`CF_user`): Tidak (0.0), Ringan/Kadang (0.4), Sedang/Sering (0.7), Parah/Pasti (1.0).
   - Rumus per gejala: `CF_gejala = CF_pakar * CF_user`
   - Rumus kombinasi sekuensial per vonis: `CF_combine = CF_lama + CF_baru * (1 - CF_lama)`
   - Output akhir berupa persentase keyakinan (`CF_total * 100%`) untuk masing-masing vonis.
3. **Explanation Facility (Fasilitas Penjelasan):** Menampilkan transparansi perhitungan (gejala apa saja yang aktif, nilai CF pakar vs user, dan bagaimana persentase akhir terbentuk).

## 3. Klaster Gejala & Vonis
- **Klaster 1 (Hardware):** Baterai drop/kembung, layar retak/green line, port cas/tombol rusak, mesin panas berlebih/sering restart.
- **Klaster 2 (Software & Performa):** Sering force close di aplikasi harian (WA/M-Banking), penyimpanan penuh kronis, OS terlalu lawas hingga aplikasi penting tidak kompatibel.
- **Klaster 3 (Ekonomi & Urgensi):** Usia HP > 4 tahun, estimasi biaya servis > 45% harga pasaran HP saat ini, HP mengganggu pekerjaan/pencarian nafkah, niat ganti sekadar ikut tren (indikator FOMO).

**4 Vonis Utama:**
- **V01 — Rawat Mandiri:** Cukup reset pabrik/bersihkan memori. Tahan dulu, syukuri yang masih lancar.
- **V02 — Layak Servis Ringan:** Ganti baterai/port cas lebih hemat & tidak mubazir.
- **V03 — Dilema (Servis Berat vs Nabung Ganti):** Beri perbandingan rasional biaya servis vs harga HP baru.
- **V04 — Wajib Ganti HP:** Sudah tidak efisien diservis. Berikan saran kelas HP *value for money* sesuai kebutuhan + pengingat beli sesuai kemampuan.

## 4. Fitur Utama
- **Wizard Diagnosa 3 Langkah:** Input gejala dibagi per klaster agar nyaman di layar HP.
- **Halaman Hasil Diagnosa:** Menampilkan vonis utama (CF tertinggi), grafik perbandingan skor 4 vonis, saran tindakan, dan accordion "Lihat Detail Perhitungan CF".
- **Fitur Reset & Cetak/Simpan Ringkasan:** Pengguna bisa mengulang diagnosa dengan mudah.