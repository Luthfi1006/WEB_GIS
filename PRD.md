# Product Requirements Document (PRD)

## Produk
WebGIS Kabupaten Pekalongan untuk menyajikan penelitian analisis spasial kepadatan penduduk dan jumlah murid SMP tahun 2024.

## Pengguna
Akademisi, peneliti, pemerintah daerah, dan masyarakat umum.

## Kebutuhan utama
- Menampilkan 19 kecamatan dengan data BPS tahun 2024.
- Menyediakan peta choropleth kepadatan penduduk dan jumlah murid SMP menggunakan 5 kelas Natural Breaks.
- Menyediakan layer klasifikasi kuadran: I Tinggi–Tinggi, II Tinggi–Rendah, III Rendah–Rendah, IV Rendah–Tinggi.
- Popup hanya menampilkan informasi relevan: nama kecamatan, nilai variabel untuk layer aktif, kelas peta, dan/atau kategori kuadran.
- Menampilkan hasil korelasi Pearson, Spearman, diagram pencar dengan garis rata-rata, diagram distribusi kuadran, komparasi variabel, dan tabel filterable.
- Menyatakan bahwa analisis merupakan skrining awal dan bukan bukti sebab-akibat.

## Nilai analisis
- Total murid SMP: 31.931 (24.792 negeri dan 7.139 swasta).
- Rata-rata kepadatan: 2.016,95 jiwa/km².
- Rata-rata murid SMP: 1.680,58 murid.
- Pearson r = 0,4351; r² = 18,93%; p = 0,0626.
- Spearman ρ = 0,6789; p = 0,0014.
- Distribusi kuadran: I = 5, II = 3, III = 8, IV = 3 kecamatan.

## Teknologi dan batasan
HTML, CSS, JavaScript vanilla, Chart.js, OpenLayers, GeoJSON, dan basemap OpenStreetMap. Aplikasi berjalan statis di browser tanpa backend/database.
