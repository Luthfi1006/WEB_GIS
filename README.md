# WebGIS Kabupaten Pekalongan

**WebGIS akademik untuk analisis spasial kepadatan penduduk dan persebaran murid SMP di Kabupaten Pekalongan tahun 2024.** Aplikasi menyajikan peta tematik interaktif, ringkasan statistik, serta tahapan penelitian dalam satu dashboard.

- **Situs aktif:** [https://luthfi1006.github.io/WEB_GIS/](https://luthfi1006.github.io/WEB_GIS/)
- **Repositori:** [github.com/Luthfi1006/WEB_GIS](https://github.com/Luthfi1006/WEB_GIS)

## Tentang penelitian

Penelitian mencakup 19 kecamatan di Kabupaten Pekalongan menggunakan data BPS tahun 2024 dan batas administrasi yang diolah dengan QGIS 2.18.18. Variabel murid berfokus khusus pada **31.931 murid SMP** binaan Kemendikbudristek (**24.792 negeri** dan **7.139 swasta**); data peserta didik MTs Kementerian Agama tercatat pada tabel terpisah dan tidak digabungkan.

Hasil ringkasan yang ditampilkan pada aplikasi:

| Indikator | Hasil |
| --- | ---: |
| Rata-rata kepadatan penduduk (X̄) | 2.016,95 jiwa/km² |
| Rata-rata jumlah murid SMP (Ȳ) | 1.680,58 murid |
| Korelasi Pearson | r = 0,4351; r² = 18,93%; p = 0,0626 |
| Korelasi Rank Spearman | ρ = 0,6789; p = 0,0014 |
| Distribusi Kuadran (I / II / III / IV) | 5 / 3 / 8 / 3 kecamatan |

Hasil analisis bersifat deskriptif-korelasional (*cross-sectional* 2024) sebagai skrining awal dan tidak menyimpulkan hubungan sebab-akibat.

## Fitur

- **Abstrak & kata kunci:** Ringkasan penelitian lengkap beserta lima kata kunci (*Analisis Kuadran*, *Kabupaten Pekalongan*, *Kepadatan Penduduk*, *Korelasi Pearson*, *WebGIS*).
- **Kerangka akademik:** Tujuan penelitian, celah penelitian (*research gap*) dan kebaruan, Persamaan (1) Product Moment Pearson, daftar notasi, serta Tabel 1 rincian data spasial dan nonspasial.
- **Peta tematik interaktif:** Layer Kepadatan Penduduk, Jumlah Murid SMP (5 kelas *Natural Breaks*), dan Klasifikasi Kuadran dengan basemap Esri World Topographic.
- **Kontrol peta lengkap:** Popup saat hover maupun diklik (tetap tertambat saat diklik), **Zoom ke layer**, dropdown loncat cepat ke kecamatan, filter kuadran melalui legenda, serta tampilan layar penuh dengan tombol kembali ke dashboard.
- **Sinkronisasi dashboard ↔ peta:** Klik baris tabel, titik pada diagram pencar, atau chip kecamatan pada kartu kuadran untuk langsung mengarahkan dan menyorot kecamatan di peta.
- **Visualisasi & narasi penelitian:** Ringkasan statistik deskriptif, diagram alir penelitian terstruktur (HTML/CSS), interpretasi hasil Pearson vs Spearman, tabel rentang kelas *Natural Breaks* 5 kelas, rincian 4 kartu kuadran, pembahasan wilayah anomali (termasuk MAUP dan hukum pertama Tobler), kesimpulan, batasan, ucapan terima kasih, serta **22 referensi**.
- **Tabel interaktif & ekspor data:** Pencarian nama kecamatan, filter kuadran, serta tombol unduh `data/data_penelitian.csv`.
- **Responsif & ringkas:** Tata letak adaptif untuk desktop dan mobile, umpan balik klik interaktif, serta informasi pengembang ringkas pada bagian footer.

## Teknologi

- HTML, CSS, dan JavaScript
- [OpenLayers](https://openlayers.org/) untuk peta interaktif
- [Chart.js](https://www.chartjs.org/) untuk visualisasi statistik
- QGIS 2.18.18 untuk pengolahan data spasial
- Basemap Esri World Topographic Map

Chart.js, Font Awesome, Google Fonts, dan basemap memerlukan koneksi internet.

## Struktur proyek

```text
index.html                         Halaman utama dan dashboard
assets/css/style.css               Gaya dan tata letak responsif
assets/js/app.js                   Interaksi dashboard dan visualisasi
data/data_penelitian.csv           Data penelitian 19 kecamatan
images/                            Latar beranda, foto profil, dan referensi diagram alir
peta_baru/index.html                Halaman peta interaktif mandiri
peta_baru/layers/                   Layer dan geometri peta
peta_baru/resources/                OpenLayers dan utilitas peta
```

## Menjalankan secara lokal

1. Klon repositori:

   ```bash
   git clone https://github.com/Luthfi1006/WEB_GIS.git
   cd WEB_GIS
   ```

2. Sajikan folder proyek menggunakan server statis, misalnya ekstensi **Live Server** di Visual Studio Code.
3. Buka URL lokal yang diberikan server. Menjalankan melalui server lokal disarankan agar pemuatan aset dan peta bekerja konsisten.

## Deployment

Situs dipublikasikan menggunakan GitHub Pages dari branch `master`. Perubahan pada branch tersebut akan memicu proses deployment otomatis.

**Buka WebGIS:** [https://luthfi1006.github.io/WEB_GIS/](https://luthfi1006.github.io/WEB_GIS/)

## Pengembang

- **Nama:** Muhamad Luthfi Abdullah
- **Program Studi:** Informatika
- **Institusi:** Universitas PGRI Semarang
- **NPM:** 24670109
