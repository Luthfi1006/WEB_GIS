# WebGIS Kabupaten Pekalongan — Analisis Spasial 2024

WebGIS akademik untuk penelitian **Analisis Spasial Pola Persebaran dan Hubungan Kepadatan Penduduk dengan Jumlah Murid SMP Menggunakan Analisis Korelasi dan Kuadran di Kabupaten Pekalongan Tahun 2024**.

## Ruang lingkup

Aplikasi menampilkan 19 kecamatan menggunakan data BPS Kabupaten Pekalongan tahun 2024 dan batas administrasi hasil pengolahan QGIS 2.18.18. Fitur meliputi:

- Peta kepadatan penduduk dan jumlah murid SMP, masing-masing dengan lima kelas Natural Breaks.
- Peta klasifikasi kuadran I–IV dan popup ringkas per kecamatan.
- Diagram pencar dengan garis rata-rata, grafik komparatif, ringkasan korelasi Pearson dan Spearman, serta tabel yang dapat dicari dan difilter.

Nilai analisis yang ditampilkan mengikuti hasil penelitian: X̄ = 2.016,95 jiwa/km²; Ȳ = 1.680,58 murid; Pearson r = 0,4351 (p = 0,0626); Spearman ρ = 0,6789 (p = 0,0014). Korelasi tidak menunjukkan hubungan sebab-akibat.

## Struktur aplikasi

```text
index.html                     Portal dan dashboard
assets/css/style.css           Tampilan responsif
assets/js/app.js               Data dashboard dan visualisasi
data/data_penelitian.csv       Rekap data 19 kecamatan
peta_baru/index.html            Peta OpenLayers aktif
peta_baru/layers/               Geometri kecamatan dan layer tematik
peta_baru/resources/            Runtime OpenLayers dan utilitas
```

## Menjalankan

Buka folder ini di editor dan jalankan `index.html` menggunakan server statis lokal (misalnya Live Server). Aplikasi menggunakan Chart.js, Font Awesome, Google Fonts, dan basemap Esri World Topographic Map melalui koneksi internet.

## Pengembang

Muhamad Luthfi Abdullah — Program Studi Informatika, Universitas PGRI Semarang — NPM 24670109.
