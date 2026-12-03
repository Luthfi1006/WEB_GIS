# WebGIS Kabupaten Pekalongan

**WebGIS akademik untuk analisis spasial kepadatan penduduk dan persebaran murid SMP di Kabupaten Pekalongan tahun 2024.** Aplikasi menyajikan peta tematik interaktif, ringkasan statistik, serta tahapan penelitian dalam satu dashboard.

- **Situs aktif:** [https://luthfi1006.github.io/WEB_GIS/](https://luthfi1006.github.io/WEB_GIS/)
- **Repositori:** [github.com/Luthfi1006/WEB_GIS](https://github.com/Luthfi1006/WEB_GIS)

## Tentang penelitian

Penelitian mencakup 19 kecamatan di Kabupaten Pekalongan, menggunakan data BPS tahun 2024 dan batas administrasi yang diolah dengan QGIS 2.18.18. Analisis berfokus pada kepadatan penduduk serta jumlah murid SMP negeri dan swasta. Data MTs merupakan data terpisah dan tidak digabungkan ke dalam jumlah murid SMP.

Hasil ringkasan yang ditampilkan pada aplikasi:

| Indikator | Hasil |
| --- | ---: |
| Rata-rata kepadatan penduduk (X̄) | 2.016,95 jiwa/km² |
| Rata-rata jumlah murid SMP (Ȳ) | 1.680,58 murid |
| Korelasi Pearson | r = 0,4351; p = 0,0626 |
| Korelasi Spearman | ρ = 0,6789; p = 0,0014 |

Hasil korelasi merupakan ukuran asosiasi dan tidak digunakan untuk menyimpulkan hubungan sebab-akibat.

## Fitur

- Peta interaktif untuk kepadatan penduduk, jumlah murid SMP, dan klasifikasi kuadran.
- Popup informasi kecamatan saat diarahkan atau diklik, legenda yang mengikuti layer terpilih, serta kontrol **Zoom ke layer** untuk kembali ke cakupan wilayah penelitian.
- Peta layar penuh dengan navigasi kembali ke dashboard.
- Diagram alir penelitian yang dapat dibuka dalam ukuran penuh.
- Grafik statistik, ringkasan korelasi, dan tabel kecamatan yang dapat dicari dan difilter.
- Tata letak responsif dan umpan balik interaksi pada elemen yang dapat diklik.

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
images/                             Diagram alir dan gambar pendukung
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
