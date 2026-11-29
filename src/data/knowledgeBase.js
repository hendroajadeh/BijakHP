/**
 * Basis Pengetahuan Sistem Pakar BijakHP
 * Memisahkan data gejala, klaster, vonis, dan aturan CF Pakar dari mesin inferensi & UI.
 */

export const CF_USER_LEVELS = [
  { value: 0.0, label: 'Tidak', shortLabel: '0.0', description: 'Tidak dialami sama sekali' },
  { value: 0.4, label: 'Ringan', shortLabel: '0.4', description: 'Kadang muncul, masih bisa ditoleransi' },
  { value: 0.7, label: 'Sedang', shortLabel: '0.7', description: 'Sering terjadi dan mulai terasa mengganggu' },
  { value: 1.0, label: 'Parah', shortLabel: '1.0', description: 'Pasti terjadi terus-menerus atau fatal' },
];

export const CLUSTERS = [
  {
    id: 'hardware',
    number: '01',
    title: 'Hardware & Fisik',
    subtitle: 'Kondisi komponen fisik: baterai, layar, port daya, dan stabilitas termal mesin.',
  },
  {
    id: 'software',
    number: '02',
    title: 'Software & Performa',
    subtitle: 'Kelancaran aplikasi harian, kapasitas penyimpanan, dan dukungan sistem operasi.',
  },
  {
    id: 'ekonomi',
    number: '03',
    title: 'Ekonomi & Urgensi',
    subtitle: 'Usia pakai, rasio biaya perbaikan, dampak ke produktivitas, dan motif ganti.',
  },
];

export const SYMPTOMS = [
  // Klaster 01: Hardware & Fisik
  {
    id: 'G01',
    code: 'G01',
    clusterId: 'hardware',
    zoneCode: '02',
    name: 'Baterai drop mendadak, boros ekstrem, atau mulai kembung',
    detail: 'Persentase baterai anjlok drastis, HP mati di sisa 20–30%, atau backdoor terangkat.',
  },
  {
    id: 'G02',
    code: 'G02',
    clusterId: 'hardware',
    zoneCode: '01',
    name: 'Layar retak parah, bergaris (green line), atau ghost touch',
    detail: 'Panel OLED/LCD bermasalah, sentuhan jalan sendiri, atau ada area layar yang mati.',
  },
  {
    id: 'G03',
    code: 'G03',
    clusterId: 'hardware',
    zoneCode: '02',
    name: 'Port charger longgar atau tombol fisik (power/volume) macet',
    detail: 'Harus digoyang agar ngecas, fast charging tidak masuk, atau tombol harus ditekan keras.',
  },
  {
    id: 'G04',
    code: 'G04',
    clusterId: 'hardware',
    zoneCode: '03',
    name: 'Mesin cepat panas berlebih (overheat) atau sering restart sendiri',
    detail: 'Suhu tinggi meski hanya dipakai chat/sosmed, atau HP bootloop/mati mendadak.',
  },

  // Klaster 02: Software & Performa
  {
    id: 'G05',
    code: 'G05',
    clusterId: 'software',
    zoneCode: '03',
    name: 'Aplikasi harian (WA / M-Banking) sering force close atau lag berat',
    detail: 'Aplikasi penting keluar sendiri saat dipakai atau butuh waktu lama untuk membuka menu.',
  },
  {
    id: 'G06',
    code: 'G06',
    clusterId: 'software',
    zoneCode: '03',
    name: 'Penyimpanan internal penuh kronis meski file sudah banyak dihapus',
    detail: 'Sistem sering memunculkan peringatan storage penuh dan gagal update aplikasi.',
  },
  {
    id: 'G07',
    code: 'G07',
    clusterId: 'software',
    zoneCode: '03',
    name: 'OS terlalu lawas hingga aplikasi penting tidak lagi kompatibel',
    detail: 'Versi Android/iOS sudah mentok, M-Banking atau aplikasi kerja menolak berjalan.',
  },
  {
    id: 'G08',
    code: 'G08',
    clusterId: 'software',
    zoneCode: '03',
    name: 'HP sering freeze/hang saat multitasking atau booting sangat lambat',
    detail: 'Pindah antar aplikasi terasa patah-patah parah dan layar membeku beberapa detik.',
  },

  // Klaster 03: Ekonomi & Urgensi
  {
    id: 'G09',
    code: 'G09',
    clusterId: 'ekonomi',
    zoneCode: '04',
    name: 'Usia pemakaian HP saat ini',
    detail: 'Komponen yang melewati siklus ideal berisiko mengalami kerusakan beruntun.',
    scaleLabels: ['< 2 Thn', '2–3 Thn', '3–4 Thn', '> 4 Thn'],
  },
  {
    id: 'G10',
    code: 'G10',
    clusterId: 'ekonomi',
    zoneCode: '04',
    name: 'Perbandingan estimasi biaya servis dengan harga pasaran HP',
    detail: 'Bandingkan kuotasi biaya servis terhadap harga unit bekas/baru yang sekelas.',
    scaleLabels: ['< 20%', '20–35%', '35–45%', '> 45%'],
  },
  {
    id: 'G11',
    code: 'G11',
    clusterId: 'ekonomi',
    zoneCode: '04',
    name: 'Kendala HP mengganggu pekerjaan, kuliah, atau pencarian nafkah',
    detail: 'Kerjaan tertunda karena HP mati di jalan, gagal transfer, atau tidak bisa dihubungi.',
    scaleLabels: ['Tidak', 'Sedikit', 'Cukup', 'Sangat'],
  },
  {
    id: 'G12',
    code: 'G12',
    clusterId: 'ekonomi',
    zoneCode: '04',
    name: 'Niat ganti HP lebih karena bosan atau ikut tren (FOMO)',
    detail: 'Fungsi inti masih aman, tapi tergoda kamera baru, desain fresh, atau rilisan terbaru.',
    scaleLabels: ['Tidak', 'Sedikit', 'Lumayan', 'Banget'],
  },
];

export const VERDICTS = [
  {
    id: 'V01',
    code: 'V01',
    title: 'Rawat Mandiri',
    shortTitle: 'RAWAT MANDIRI',
    badge: 'TAHAN DULU / ANTI-MUBAZIR',
    summary: 'Kondisi inti HP lu masih aman. Belum perlu keluar duit buat servis besar apalagi beli HP baru.',
    adviceTitle: 'Langkah Taktis Biar HP Kembali Ngebut',
    actions: [
      'Backup foto/video ke cloud atau PC, lalu bersihkan cache dan aplikasi yang jarang dibuka.',
      'Jika lag masih membandel, lakukan Factory Reset (Reset Pabrik) supaya sistem kembali segar.',
      'Hindari beli HP baru cuma karena FOMO — tahan 6–12 bulan lagi sambil alokasikan dana ke pos lain yang lebih penting.',
    ],
    valueNote: 'Secara teknis dan finansial, HP lu masih punya nilai pakai tinggi. Merawat yang ada adalah opsi paling cerdas.',
  },
  {
    id: 'V02',
    code: 'V02',
    title: 'Layak Servis Ringan',
    shortTitle: 'SERVIS RINGAN',
    badge: 'PERBAIKAN EKONOMIS',
    summary: 'Kerusakan terlokalisir di komponen habis pakai (baterai/port/tombol). Jauh lebih hemat diservis daripada ganti unit.',
    adviceTitle: 'Rekomendasi Servis Tanpa Boncos',
    actions: [
      'Fokus ganti part yang rusak saja (misal baterai resmi/OEM berkualitas atau fleksibel port charger).',
      'Minta estimasi harga di awal dan pastikan garansi part minimal 1–3 bulan dari tempat servis.',
      'Selama mesin dan layar masih sehat, servis ringan bisa memperpanjang umur HP 1,5–2 tahun dengan biaya kecil.',
    ],
    valueNote: 'Cost-per-month setelah servis ringan jauh lebih murah daripada nyicil atau beli HP entry-level baru.',
  },
  {
    id: 'V03',
    code: 'V03',
    title: 'Dilema (Servis Berat vs Nabung Ganti)',
    shortTitle: 'DILEMA SERVIS VS GANTI',
    badge: 'PERLU KALKULASI RASIONAL',
    summary: 'Lu ada di area abu-abu: bisa diservis tapi biayanya lumayan, atau mulai berisiko muncul penyakit susulan.',
    adviceTitle: 'Cara Ambil Keputusan Paling Rasional',
    actions: [
      'Bandingkan kuotasi harga servis resmi/terpercaya dengan harga bekas sehat HP yang sama di marketplace.',
      'Aturan praktis: kalau biaya servis di bawah 35% harga pasar dan HP butuh cepat, servis. Kalau di atas 45%, stop dan mulai nabung ganti.',
      'Jika HP menopang pekerjaan harian dan mulai sering rewel, jadikan ini sinyal buat siapkan dana transisi sebelum mati total.',
    ],
    valueNote: 'Jangan buru-buru checkout HP baru, tapi jangan juga buang duit ke servis yang nilainya melebihi harga unitnya.',
  },
  {
    id: 'V04',
    code: 'V04',
    title: 'Wajib Ganti HP',
    shortTitle: 'WAJIB GANTI HP',
    badge: 'TIDAK EFISIEN DISERVIS',
    summary: 'Perbaikan sudah tidak masuk akal secara biaya, keandalan mesin, atau dukungan software. Saatnya migrasi ke unit pengganti.',
    adviceTitle: 'Panduan Ganti HP Value For Money',
    actions: [
      'Segera backup seluruh data penting dan akun M-Banking/2FA sebelum unit benar-benar mati total.',
      'Pilih kelas HP sesuai kebutuhan riil: seri entry-mid dengan memori minimal 8/128GB dan dukungan update OS panjang sudah sangat cukup untuk kerja harian.',
      'Beli sesuai kemampuan finansial (utamakan cash atau dana siap), jangan memaksakan spesifikasi flagship kalau tidak dipakai kerja berat.',
    ],
    valueNote: 'Memaksakan servis di titik ini berisiko boncos berulang dan menghambat produktivitas harian lu.',
  },
];

/**
 * 16 Aturan Inferensi (Forward Chaining + CF Pakar)
 * Setiap rule memetakan satu gejala (G01-G12) ke salah satu vonis (V01-V04).
 */
export const RULES = [
  // Pendukung V01 — Rawat Mandiri
  { id: 'R01', symptomId: 'G05', verdictId: 'V01', cfPakar: 0.45, rationale: 'Force close ringan sering selesai lewat clear cache atau reset sistem.' },
  { id: 'R02', symptomId: 'G06', verdictId: 'V01', cfPakar: 0.70, rationale: 'Storage penuh adalah masalah manajemen file, bukan kerusakan hardware.' },
  { id: 'R03', symptomId: 'G08', verdictId: 'V01', cfPakar: 0.50, rationale: 'Freeze ringan akibat beban aplikasi latar bisa diatasi dengan optimasi software.' },
  { id: 'R04', symptomId: 'G12', verdictId: 'V01', cfPakar: 0.85, rationale: 'Motif ganti sekadar ikut tren (FOMO) menandakan unit sekarang masih layak dipertahankan.' },

  // Pendukung V02 — Layak Servis Ringan
  { id: 'R05', symptomId: 'G01', verdictId: 'V02', cfPakar: 0.80, rationale: 'Penggantian baterai adalah servis murah dengan dampak pemulihan paling tinggi.' },
  { id: 'R06', symptomId: 'G03', verdictId: 'V02', cfPakar: 0.85, rationale: 'Port charger dan tombol fisik merupakan modul terpisah yang ekonomis diganti.' },
  { id: 'R07', symptomId: 'G05', verdictId: 'V02', cfPakar: 0.35, rationale: 'Penurunan performa kadang dipicu throttling baterai yang sudah aus.' },

  // Pendukung V03 — Dilema (Servis Berat vs Nabung Ganti)
  { id: 'R08', symptomId: 'G02', verdictId: 'V03', cfPakar: 0.70, rationale: 'Penggantian panel layar original berbiaya tinggi dan perlu perbandingan harga unit.' },
  { id: 'R09', symptomId: 'G04', verdictId: 'V03', cfPakar: 0.65, rationale: 'Overheat atau restart berulang perlu pengecekan teknisi untuk pastikan tingkat kerusakan.' },
  { id: 'R10', symptomId: 'G09', verdictId: 'V03', cfPakar: 0.55, rationale: 'Usia di atas 4 tahun menempatkan HP di zona pertimbangan servis vs peremajaan.' },
  { id: 'R11', symptomId: 'G11', verdictId: 'V03', cfPakar: 0.50, rationale: 'Ketergantungan pekerjaan menuntut keputusan cepat antara servis kilat atau ganti.' },

  // Pendukung V04 — Wajib Ganti HP
  { id: 'R12', symptomId: 'G02', verdictId: 'V04', cfPakar: 0.60, rationale: 'Kerusakan layar berat seringkali membuat total biaya perbaikan mendekati harga HP.' },
  { id: 'R13', symptomId: 'G04', verdictId: 'V04', cfPakar: 0.75, rationale: 'Indikasi kerusakan motherboard/IC power berisiko kambuh meski sudah diservis.' },
  { id: 'R14', symptomId: 'G07', verdictId: 'V04', cfPakar: 0.85, rationale: 'OS yang sudah tidak kompatibel dengan aplikasi wajib tidak dapat diatasi servis fisik.' },
  { id: 'R15', symptomId: 'G09', verdictId: 'V04', cfPakar: 0.65, rationale: 'Usia > 4 tahun memperbesar potensi kerusakan beruntun pada komponen lain.' },
  { id: 'R16', symptomId: 'G10', verdictId: 'V04', cfPakar: 0.90, rationale: 'Biaya servis > 45% harga pasar secara ekonomi sudah tidak layak diperbaiki.' },
];
