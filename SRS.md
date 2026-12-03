# Software Requirements Specification (SRS)

## 1. Arsitektur
Aplikasi statis client-side: portal HTML/CSS/JavaScript, dashboard Chart.js, dan peta OpenLayers yang menggunakan GeoJSON batas administrasi 19 kecamatan. Data statistik resmi untuk portal mengikuti Tabel 3 penelitian tahun 2024.

## 2. Kebutuhan fungsional
- **REQ-F01:** Memuat peta interaktif dan basemap OpenStreetMap.
- **REQ-F02:** Menyediakan layer kepadatan penduduk, jumlah murid SMP, dan klasifikasi kuadran.
- **REQ-F03:** Mengklasifikasikan kepadatan dan murid dengan lima rentang Natural Breaks yang sesuai data penelitian.
- **REQ-F04:** Menampilkan popup melalui klik poligon, dengan whitelist atribut ringkas sesuai layer aktif.
- **REQ-F05:** Menampilkan diagram pencar dengan pembagi rata-rata X̄ = 2.016,95 dan Ȳ = 1.680,58.
- **REQ-F06:** Menampilkan statistik Pearson/Spearman dan distribusi 4 kuadran.
- **REQ-F07:** Menyediakan tabel kecamatan dengan pencarian nama dan filter kuadran.

## 3. Kebutuhan data
Setiap fitur memiliki nama kecamatan, kepadatan penduduk (jiwa/km²), dan jumlah murid SMP. Kategori kuadran dihitung menggunakan ambang rata-rata penelitian. Tidak ada atribut metadata teknis yang ditampilkan pada popup.

## 4. Kebutuhan nonfungsional
- Responsif untuk layar desktop dan mobile.
- Navigasi kontrol dapat digunakan dengan tombol dan memiliki kontras yang memadai.
- Tidak memerlukan backend atau database.
- Menggunakan resource CDN dan tile OpenStreetMap; koneksi internet diperlukan.

## 5. Batasan interpretasi
Hasil penelitian bersifat cross-sectional dan korelasional. WebGIS tidak menyatakan hubungan kausal, dan hasilnya hanya instrumen skrining awal.
