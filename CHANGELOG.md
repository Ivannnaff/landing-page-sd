# Changelog: Sebaran Sekolah Dasar di Jepara

Semua perubahan penting pada proyek ini dicatat dalam file ini.

## [0.5.2] - 2026-03-08
### Ditambahkan
- Menambahkan blok **Kesimpulan Analisis Spasial & Rekomendasi Kebijakan** pada seksi `#temuan` di `src/App.jsx`, dirangkum dari materi presentasi final *Analisis Spasial Distribusi SD dan Rasio Peserta Didik per Kecamatan di Kabupaten Jepara 2025/2026*.
- Memperbarui judul seksi menjadi "Temuan Utama & Kesimpulan Spasial" dan menambahkan pembanding rata-rata kabupaten (138,8) pada kartu rasio tertinggi.
- Menambahkan kelas `.conclusion-block`, `.conclusion-list`, dan `.conclusion-source` pada `src/index.css` dengan gaya editorial (tanpa gradasi, tanpa `box-shadow`, tanpa `border-radius`).

## [0.5.1] - 2026-03-08
### Diubah
- Mengubah tampilan diagram/grafik perbandingan per kecamatan di `src/App.jsx` dan `src/index.css` dari tabel baris padat menjadi **kartu wilayah (editorial card layout)**. Setiap kecamatan kini memiliki kartu mandiri dengan bar visual terpisah untuk Jumlah SD dan Jumlah Murid, sehingga jauh lebih mudah dibaca, bersih, dan informatif.

## [0.5.0] - 2026-03-08
### Ditambahkan
- Migrasi seluruh proyek ke **Vite + React** untuk pengembangan komponen yang lebih modular dan modern.
- Menggunakan **Standard CSS** kustom yang dioptimalkan dalam `src/index.css` (berdasarkan `style.css` sebelumnya) untuk memastikan performa build yang instan dan desain yang 100% setia pada `design.md`.
- Struktur folder `public/peta` untuk aset statis QGIS yang tetap dapat diakses via iframe di dalam komponen React.
- Dukungan untuk Tailwind CSS (v4) telah dikonfigurasi melalui PostCSS, meskipun saat ini lebih mengutamakan Standard CSS untuk kejelasan desain Anthropic.

## [0.4.2] - 2026-03-08
### Diubah
- Mengembalikan file bawaan ekspor QGIS (`peta/index.html` dan `peta/resources/qgis2web.js`) ke kondisi bersih tanpa modifikasi tombol atau emoji.
- Menambahkan *click-to-interact overlay* bersih pada `.map-frame` di `index.html` (parent): secara default, iframe peta tidak menangkap scroll/zoom mouse wheel sehingga halaman utama dapat digulir dengan lancar. Pengguna dapat mengeklik lapisan overlay teks sederhana untuk mengaktifkan interaksi peta.

## [0.4.1] - 2026-03-08
### Diubah
- Menonaktifkan interaksi *mouse wheel zoom* pada peta QGIS (`mouseWheelZoom: false`) agar pengguna dapat melakukan *scrolling* halaman dengan lancar tanpa terperangkap di dalam iframe peta.
- Menambahkan tombol reset tampilan awal (ikon 🏠) di pojok kiri atas peta untuk memudahkan pengguna mengembalikan posisi peta ke cakupan wilayah Kabupaten Jepara.

## [0.4.0] - 2026-03-08
### Diubah
- Memperbarui `DATA` dan struktur perbandingan di `index.html` serta `style.css` untuk menyertakan **jumlah murid SD** dan **rasio murid per SD** per kecamatan sesuai pembaruan `prd.md` dan `design.md` v0.3.
- Menambahkan kolom perbandingan bar jumlah SD (`--ink`) dan bar jumlah murid (`--ink-soft`) lengkap dengan catatan skala yang berbeda.
- Memperbarui kartu temuan utama untuk mencakup kecamatan dengan SD terbanyak, murid terbanyak, dan rasio murid per SD tertinggi.

## [0.3.1] - 2026-03-08
### Diubah
- Memperbarui `DATA` di `index.html` dengan angka resmi BPS 2025/2026 (SD Negeri dan Swasta) sesuai tabel `VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMzMzIw`: total 571 sekolah di 16 kecamatan (Mayong dan Welahan tertinggi 45, Karimunjawa terendah 14).
- Menyesuaikan penomoran seksi secara berurutan: Peta (01), Perbandingan per Kecamatan (02), Temuan Utama (03), Catatan & Sumber Data (04).
- Menambahkan tautan navigasi ke seksi Temuan.

## [0.3.0] - 2026-03-08
### Diubah
- Mengadopsi **Anthropic Theme** (nuansa warm cream `#faf9f5`, deep terracotta `#b34720`, espresso ink `#1e1b18`, border halus `#e5e0d8`, kartu bersih dengan bayangan lembut).
- Memindahkan posisi **Peta Spasial** ke bagian atas langsung di bawah Hero, sebelum sub-bab perbandingan kecamatan.
- Memperbarui sumber data resmi menjadi **Badan Pusat Statistik (BPS) Kabupaten Jepara Tahun 2025** (lengkap dengan tautan referensi resmi).

## [0.2.0] - 2026-03-08
### Diubah
- Memisahkan seluruh CSS dari `index.html` ke `style.css` atas permintaan pemilik proyek. Ini adalah pengecualian sadar terhadap R2.1.2, yang mewajibkan CSS inline selama file belum melebihi 800 baris.
- Memisahkan CSS halaman cadangan ke `peta/style.css`.
- Menormalkan indentasi HTML dan CSS menjadi dua spasi sesuai R2.6.3.
- Menambahkan gaya fokus keyboard, target sentuh navigasi 44px, tata ulang top bar di layar sempit, dan gaya cetak.
- Mengganti tanda pisah pada pengumuman status data dengan koma.

## [0.1.0] - 2026-03-08
### Ditambahkan
- Membangun `index.html` (MVP fase 1) sesuai dengan PRD dan design system (`design.md`).
- Menambahkan struktur data 16 kecamatan Kabupaten Jepara dengan status draf / data contoh (`DATA`).
- Menambahkan grafik batang interaktif yang diurutkan dari terbanyak ke tersedikit.
- Menambahkan tiga kartu temuan otomatis (terbanyak, tersedikit, dan jumlah kecamatan di bawah rata-rata).
- Menambahkan peta lebar penuh (full-width) menggunakan `.map-frame` dan iframe ke `peta/index.html` dengan atribut `loading="lazy"` dan `title`.
- Menambahkan halaman cadangan `peta/index.html`.
- Menambahkan catatan sumber dan status data.
