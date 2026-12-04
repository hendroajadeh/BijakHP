# 📱 BijakHP

### Sistem Pakar Rekomendasi Smartphone Berbasis Web

\<p align="center">   \<img src="[https://img.shields.io/badge/Project-Sistem%20Pakar-blue?style=for-the-badge](https://img.shields.io/badge/Project-Sistem%20Pakar-blue?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Platform-Web-green?style=for-the-badge](https://img.shields.io/badge/Platform-Web-green?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Language-Indonesia-orange?style=for-the-badge](https://img.shields.io/badge/Language-Indonesia-orange?style=for-the-badge)" /> \</p>

**BijakHP** merupakan aplikasi sistem pakar berbasis web yang dirancang untuk membantu pengguna menentukan smartphone paling sesuai berdasarkan kebutuhan, kebiasaan penggunaan, dan anggaran yang dimiliki.

Aplikasi ini mengombinasikan metode **Forward Chaining, Certainty Factor, dan Weighted Scoring** untuk menghasilkan rekomendasi smartphone yang lebih terarah, terukur, dan transparan.

Pengguna dapat melakukan konsultasi tanpa harus memahami spesifikasi teknis smartphone secara mendalam.

🌐 **Website:** [https://bijakhp.buatin.biz.id/](https://bijakhp.buatin.biz.id/)

---

## 🎯 Tujuan Pengembangan

BijakHP dikembangkan untuk:

- Membantu pengguna memilih smartphone sesuai kebutuhan dan anggaran.
- Mengurangi kesulitan dalam membandingkan spesifikasi smartphone.
- Mengimplementasikan konsep sistem pakar dalam proses pengambilan keputusan.
- Menghasilkan rekomendasi berdasarkan aturan pengetahuan dan perhitungan bobot kriteria.
- Memberikan penjelasan mengenai alasan suatu smartphone direkomendasikan.

## ✨ Fitur Utama

| Fitur                   | Deskripsi                                                                    |
| ----------------------- | ---------------------------------------------------------------------------- |
| Konsultasi Interaktif   | Pengguna menjawab pertanyaan berdasarkan kebutuhan dan kebiasaan penggunaan. |
| Rekomendasi Smartphone  | Menghasilkan rekomendasi smartphone berdasarkan hasil konsultasi.            |
| Top 5 Rekomendasi       | Menampilkan lima smartphone dengan nilai kecocokan tertinggi.                |
| Compatibility Score     | Menampilkan skor kecocokan setiap smartphone.                                |
| Perbandingan Smartphone | Membandingkan spesifikasi beberapa smartphone.                               |
| Filter Smartphone       | Menyaring berdasarkan merek, harga, spesifikasi, dan kondisi.                |
| Harga Baru dan Bekas    | Menampilkan informasi harga smartphone berdasarkan kondisi produk.           |
| Riwayat Konsultasi      | Menyimpan hasil konsultasi pengguna yang masuk ke akun.                      |
| Favorit                 | Menyimpan smartphone yang diminati pengguna.                                 |
| Dashboard Admin         | Mengelola data smartphone, spesifikasi, harga, dan basis pengetahuan.        |

## 🧠 Metode Sistem Pakar

BijakHP menggunakan kombinasi tiga metode untuk menghasilkan rekomendasi smartphone.

### 1. Forward Chaining

Forward Chaining merupakan metode inferensi yang bekerja dengan memulai proses dari fakta atau informasi yang diberikan pengguna, kemudian mencocokkannya dengan aturan dalam basis pengetahuan.

**Alur proses:**

1. Pengguna menjawab pertanyaan konsultasi.
2. Sistem mengumpulkan fakta berdasarkan jawaban.
3. Fakta dicocokkan dengan aturan IF-THEN.
4. Aturan yang memenuhi kondisi akan diaktifkan.
5. Hasil inferensi digunakan untuk menentukan kebutuhan dan karakteristik smartphone yang sesuai.

Contoh aturan:

```text
IF kebutuhan = Gaming
AND prioritas = Performa
AND anggaran = Menengah
THEN fokus_rekomendasi = Smartphone dengan performa tinggi
```

### 2. Certainty Factor (CF)

Certainty Factor digunakan untuk merepresentasikan tingkat keyakinan terhadap suatu kesimpulan berdasarkan aturan pengetahuan dan tingkat kepercayaan pakar.

Secara umum:

```text
CF(H,E) = MB(H,E) - MD(H,E)
```

Keterangan:

- CF: Nilai kepastian.
- MB: Measure of Belief atau tingkat kepercayaan.
- MD: Measure of Disbelief atau tingkat ketidakpercayaan.
- H: Hipotesis.
- E: Evidence atau fakta pendukung.

Nilai CF digunakan untuk membantu menggambarkan tingkat keyakinan sistem terhadap hasil inferensi.

### 3. Weighted Scoring

Weighted Scoring digunakan untuk menghitung nilai kecocokan smartphone berdasarkan sejumlah kriteria dan bobot kepentingannya.

Kriteria yang digunakan meliputi:

| Kriteria           | Keterangan                        |
| ------------------ | --------------------------------- |
| Chipset / Prosesor | Kemampuan pemrosesan              |
| RAM                | Kapasitas memori sementara        |
| Memori Internal    | Kapasitas penyimpanan             |
| Kamera Utama       | Kualitas kamera belakang          |
| Kamera Depan       | Kualitas kamera selfie            |
| Baterai            | Kapasitas daya                    |
| Charging           | Kecepatan pengisian daya          |
| Layar              | Kualitas panel layar              |
| Refresh Rate       | Kelancaran tampilan               |
| Audio              | Kualitas suara                    |
| Konektivitas       | 5G, NFC, dan Wi-Fi                |
| Sistem Operasi     | OS dan dukungan pembaruan         |
| Durabilitas        | Ketahanan perangkat dan IP Rating |
| Video Recording    | Kemampuan perekaman video         |

Rumus dasar Weighted Scoring:

```text
Score = Σ (Bobot Kriteria × Nilai Normalisasi)
```

Bobot kriteria disesuaikan berdasarkan kebutuhan pengguna. Nilai akhir digunakan untuk mengurutkan smartphone berdasarkan tingkat kecocokannya.

### Alur Kombinasi Metode

```text
Input Pengguna
      |
      v
Pengumpulan Fakta
      |
      v
Forward Chaining
      |
      v
Penentuan Kebutuhan
      |
      v
Certainty Factor
      |
      v
Weighted Scoring
      |
      v
Perankingan Smartphone
      |
      v
Hasil Rekomendasi
```

## 🗂️ Basis Pengetahuan (Knowledge Base)

Basis pengetahuan merupakan kumpulan informasi yang digunakan sistem untuk melakukan proses inferensi dan menghasilkan rekomendasi.

Basis pengetahuan BijakHP mencakup:

- Kategori kebutuhan pengguna.
- Preferensi penggunaan smartphone.
- Rentang anggaran.
- Aturan IF-THEN.
- Nilai kepastian pakar.
- Kriteria penilaian smartphone.
- Bobot setiap kriteria.
- Data spesifikasi smartphone.

Data smartphone digunakan sebagai dasar evaluasi berdasarkan kebutuhan dan preferensi pengguna.

**Sumber data:** Data spesifikasi dan harga perlu dicantumkan berdasarkan referensi yang benar-benar digunakan dalam pengembangan aplikasi.

## ⚙️ Teknologi yang Digunakan

Teknologi yang direncanakan dalam pengembangan BijakHP:

| Teknologi    | Penggunaan                      |
| ------------ | ------------------------------- |
| React.js     | Pengembangan antarmuka pengguna |
| Vite         | Build tool frontend             |
| Node.js      | Runtime backend                 |
| Express.js   | Pengembangan REST API           |
| Supabase     | Database PostgreSQL             |
| Google OAuth | Autentikasi pengguna            |

## 🚀 Menjalankan Project

### Prasyarat

Pastikan perangkat sudah memiliki:

- Node.js dan NPM.
- Git.
- Akun Supabase.
- Web browser.

### Instalasi

Clone repository:

```bash
git clone https://github.com/hendroajadeh/BijakHP.git
```

Masuk ke direktori project:

```bash
cd BijakHP
```

Instal dependensi frontend dan backend sesuai direktori masing-masing:

```bash
cd frontend
npm install
```

```bash
cd ../backend
npm install
```

### Konfigurasi Environment

Buat file `.env` sesuai kebutuhan konfigurasi frontend dan backend.

Contoh variabel konfigurasi:

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

**Catatan:** Sesuaikan nama variabel dengan konfigurasi aktual project. Jangan pernah mengunggah secret key ke repository publik.

### Menjalankan Aplikasi

Jalankan frontend dan backend menggunakan script yang tersedia pada masing-masing `package.json`.

```bash
npm run dev
```

Pastikan konfigurasi database dan koneksi API sudah sesuai sebelum menjalankan aplikasi.

## 📊 Explanation Facility

Salah satu bagian penting dalam sistem pakar adalah kemampuan menjelaskan alasan di balik kesimpulan yang dihasilkan.

BijakHP dirancang untuk memberikan informasi berupa:

1. Kebutuhan pengguna yang berhasil diidentifikasi.
2. Fakta yang terpenuhi berdasarkan jawaban konsultasi.
3. Aturan IF-THEN yang aktif.
4. Nilai Certainty Factor.
5. Bobot dan nilai setiap kriteria.
6. Skor akhir kecocokan smartphone.
7. Alasan smartphone masuk dalam daftar rekomendasi.

Dengan demikian, hasil rekomendasi tidak hanya berupa daftar smartphone, tetapi juga memiliki dasar penalaran yang dapat dijelaskan.

## 🧪 Skenario Pengujian

Berikut skenario pengujian yang digunakan sebagai dasar validasi aplikasi.

| No. | Skenario                               | Hasil yang Diharapkan                          |
| --- | -------------------------------------- | ---------------------------------------------- |
| 1   | Konsultasi kebutuhan gaming            | Rekomendasi memprioritaskan performa           |
| 2   | Konsultasi kebutuhan fotografi         | Rekomendasi memprioritaskan kamera             |
| 3   | Konsultasi kebutuhan pendidikan        | Rekomendasi sesuai kebutuhan kuliah            |
| 4   | Konsultasi kebutuhan multitasking      | Mempertimbangkan RAM dan prosesor              |
| 5   | Pengguna dengan anggaran terbatas      | Rekomendasi sesuai rentang anggaran            |
| 6   | Pengguna memprioritaskan baterai       | Rekomendasi mempertimbangkan kapasitas baterai |
| 7   | Pengguna memilih preferensi merek      | Rekomendasi mempertimbangkan preferensi        |
| 8   | Data konsultasi tidak lengkap          | Sistem menangani input dengan baik             |
| 9   | Tidak ditemukan smartphone yang sesuai | Sistem memberikan alternatif                   |
| 10  | Perbandingan beberapa smartphone       | Sistem menampilkan perbandingan spesifikasi    |

*Hasil aktual dan status kesesuaian setiap kasus harus diisi berdasarkan pengujian langsung pada aplikasi.*

## 🔐 Keamanan dan Pengelolaan Data

Pengembangan aplikasi memperhatikan beberapa aspek keamanan:

- Validasi input pengguna.
- Pengelolaan hak akses pengguna dan admin.
- Pengamanan konfigurasi database.
- Pengelolaan autentikasi.
- Perlindungan kredensial dan API key.

## 👨‍💻 Pengembang

**BijakHP** dikembangkan sebagai proyek akademik untuk penerapan mata kuliah Sistem Pakar.

- Nama: Hendro Tri Dewanto
- NIM: [Isi NIM]
- Mata Kuliah: Sistem Pakar
- Project: BijakHP

## 📄 Lisensi

Project ini dikembangkan untuk tujuan pembelajaran dan akademik.

---

\<p align="center">
&#x20; \<b>BijakHP\</b>\<br/>
&#x20; Smart Recommendation, Smarter Decision.
&#x20; \<br/>\<br/>
&#x20; © 2026 BijakHP
\</p>
