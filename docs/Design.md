# Design System: BijakHP (Technical Blueprint — GadgetIn Dark Palette)

## 1. Visual Identity & Anti-Slop Rules
- **Gaya Desain:** Technical Industrial / Swiss Editorial Blueprint. Tegas, presisi, fungsional, dan *data-driven*.
- **ATURAN KETAT (Anti-AI Slop):**
  - **DILARANG** memakai sudut membulat (`rounded-xl`, `rounded-2xl`, `rounded-full`). Gunakan sudut tajam `rounded-none` (`0px`) untuk semua kartu, tombol, input, badge, dan bar.
  - **DILARANG** memakai *glassmorphism*, *drop-shadow* buram (*soft blur shadow*), *gradient* dekoratif, atau ikon hiasan yang tidak fungsional.
  - Gunakan garis pemisah `1px solid` yang tegas dan *hard offset shadow* (`4px 4px 0px`) hanya pada kartu utama (Lembar Kerja).

## 2. Color Palette (GadgetIn Theme)
- **Canvas Utama (Background):** Deep Navy (`#0F223D`)
- **Canvas Blueprint / Panel Gelap:** Midnight Navy (`#081324`) — dipakai untuk kotak skema HP, header kartu Lembar Kerja, dan badge nomor.
- **Surface / Card Elevated:** Lighter Navy (`#162C4E`)
- **Primary Accent (CTA, Highlight, Dot, Active State):** Crimson Red (`#E6192E`) dengan hover (`#C81426`)
- **Teks Utama:** Crisp White (`#FFFFFF`)
- **Teks Sekunder:** Cool Gray (`#CBD5E1`)
- **Teks Teknis / Monospace Muted:** Slate Gray (`#94A3B8`)
- **Garis Border / Divider:** `rgba(255, 255, 255, 0.18)` (tegas dan rapi)

## 3. Typography
Import dari Google Fonts:
- **Display Headline (Judul Raksasa & Angka Besar):** `Barlow Condensed` atau `Anton` (`font-extrabold uppercase tracking-tight leading-[0.9]`).
- **Body & UI Text:** `Plus Jakarta Sans` atau `Inter`.
- **Technical Labels, Counters, Rumus CF:** `JetBrains Mono` atau `IBM Plex Mono` (`uppercase tracking-wider text-xs`).

## 4. Struktur Halaman & Komponen

### A. Navbar (Top Bar)
- Full-width di dalam container `max-w-6xl mx-auto`, dipisahkan garis bawah tegas `border-b border-white/20`.
- **Kiri:** Logo geometris tajam + teks bold **`BIJAK`** (`#FFFFFF`) **`/`** (`#E6192E`) **`HP`** (`#FFFFFF`).
- **Kanan:** 3 menu teks bersih: `Inspeksi cepat`, `Konsultasi terarah`, `Buku aturan` (tab aktif memakai garis bawah tebal `border-b-2 border-[#E6192E]`).

### B. Hero Section (Grid 2 Kolom Asimetris: 45% Kiri / 55% Kanan)
- **Kolom Kiri:**
  - *Eyebrow tag:* Ikon jajar genjang miring kecil warna `#E6192E` + teks monospace `DIAGNOSA KELAYAKAN SMARTPHONE`.
  - *Display Headline:* 2 baris raksasa super padat, misal:
    **CEK**
    **HP LU.** (dengan titik berbentuk kotak merah solid `#E6192E`).
  - *Subcopy:* 2–3 baris singkat, lugas, tanpa basa-basi.
  - *Action Row:* Tombol kotak solid merah `#E6192E` bertuliskan `Mulai inspeksi ↘` berdampingan dengan link teks bergaris bawah `Lihat buku aturan →`.
- **Kolom Kanan (Kotak Skema Blueprint):**
  - Container tajam background Midnight Navy (`#081324`) dengan border `1px solid rgba(255,255,255,0.2)` dan pola *grid* halus tipis (`24px x 24px`).
  - Header bar tipis di dalam kotak: kiri `FIG 01 / PETA KOMPONEN`, kanan indikator titik merah + `03 KLASTER`.
  - **Visual Tengah:** Ilustrasi SVG teknis (*line-art blueprint*) siluet smartphone tampak depan/belakang dengan garis penunjuk (*leader lines*) ke 3–4 zona komponen utama (`01 Layar & Fisik`, `02 Baterai & Daya`, `03 Mesin & Performa`, `04 Ekonomi & Usia`) dengan tag kotak bernomor warna `#E6192E` (teks putih).
  - Footer bar tipis di bawah skema: `SKEMA PEMERIKSAAN / TANPA SKALA` + legenda bernomor sejajar horizontal.

### C. Stats / Telemetry Ribbon Bar (Pembatas Hero & Inspeksi)
- Strip horizontal *full-width* ber-border tegas `1px solid`, latar solid **Crimson Red (`#E6192E`)** dengan teks **Crisp White (`#FFFFFF`)** (adaptasi dari pita stats Velocek agar masuk tema GadgetIn).
- Terbagi dalam sel grid dengan garis vertikal `border-r border-white/30`:
  - Sel 1: `12` `GEJALA`
  - Sel 2: `16` `ATURAN`
  - Sel 3: `4` `VONIS`
  - Sel Kanan (flex-1, rata kanan): `CATATAN PEMERIKSAAN SMARTPHONE` (monospace bold).

### D. Bagian Inspeksi (`#cek` — Lembar Inspeksi)
- **Header Seksi:**
  - Kiri: Jajar genjang merah + `LEMBAR INSPEKSI / 01-03`, di bawahnya judul besar **`Pilih gejala.`**
  - Kanan: Paragraf instruksi singkat (gejala yang dilewati dianggap tidak dialami / `0.0`).
  - Garis pemisah horizontal penuh `border-b border-white/20`.
- **Grid 2 Kolom (Kiri 65% Accordion Gejala / Kanan 35% Sticky Lembar Kerja):**
  1. **Daftar Klaster (Kiri):**
     - Baris accordion dipisahkan garis horizontal `border-b border-white/20` (tanpa kotak membungkus masing-masing klaster).
     - Tiap header baris berisi: kotak nomor solid hitam/midnight (`01`, `02`, `03`), judul klaster bold (`Hardware & Fisik`, `Software & Performa`, `Ekonomi & Urgensi`), counter monospace rata kanan (`0 / 4`), dan ikon `+` / `−`.
     - **Isi saat dibuka:** Daftar gejala dengan 4 tombol kotak tajam berderet (`Tidak`, `Ringan`, `Sedang`, `Parah`). Default transparan border tipis; saat aktif menjadi solid `#E6192E` teks putih.
  2. **Kartu "LEMBAR KERJA" (Kanan — Sticky):**
     - Container kotak tajam `bg-[#162C4E] border border-white/25` dengan *hard offset shadow* (`shadow-[6px_6px_0px_#081324]`).
     - Header bar solid Midnight Navy (`#081324`): kiri `LEMBAR KERJA`, kanan `Nº 01` (monospace).
     - Isi kartu: Angka raksasa condensed **`00`** sejajar teks `gejala dipilih`, garis putus-putus (`border-dashed border-white/20`), catatan singkat, tombol solid merah penuh **`Telusuri vonis →`**, dan link bawah `Kosongkan pilihan`.

### E. Halaman Hasil Diagnosa & Buku Aturan
- Tetap mempertahankan bahasa desain tajam (`0px` radius, garis 1px, label monospace):
  - **Blok Vonis Utama:** Header bar `HASIL ANALISIS / CF ENGINE`, vonis raksasa condensed, persentase CF besar dalam monospace (`84.2%`), dan bar perbandingan 4 vonis berbentuk persegi panjang tajam.
  - **Jejak Aturan (Explanation Facility):** Tabel monospace teknis menampilkan `KODE`, `GEJALA`, `CF PAKAR`, `CF USER`, dan `CF COMBINE` agar langsung bisa diaudit seperti lembar inspeksi bengkel resmi.