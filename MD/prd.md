# PRD: Landing Page Sebaran Sekolah Dasar di Jepara

**Versi:** 0.3 (draf, menambahkan perbandingan jumlah SD dan murid)
**Status:** Dalam pengembangan
**Pemilik:** [isi nama]
**Terakhir diperbarui:** [isi tanggal]

---

## 1. Ringkasan

Landing page statis yang menyajikan informasi tentang sebaran dan perbandingan jumlah sekolah dasar (SD) dengan jumlah murid SD di Kabupaten Jepara, Jawa Tengah, per kecamatan. Halaman tunggal (`index.html`) berisi ringkasan angka, grafik batang perbandingan, temuan singkat, dan peta interaktif lebar penuh yang dibuat dengan QGIS dan ditampilkan melalui iframe.

Produk ini bersifat informatif. Ia tidak mengumpulkan data dari pengguna dan tidak memiliki fitur akun.

---

## 2. Latar Belakang dan Masalah

Data jumlah sekolah tersedia, tetapi tersebar di banyak dokumen dan portal, dalam format tabel mentah yang sulit dibandingkan antarkecamatan. Warga, pelajar, mahasiswa, peneliti, dan pejabat daerah perlu melihat pola sebarannya secara cepat, misalnya kecamatan mana yang memiliki sekolah paling sedikit atau bagaimana sebarannya terhadap wilayah pesisir dan pegunungan.

Masalah yang diselesaikan:

1. Angka per kecamatan sulit dibandingkan karena tidak tersaji dalam satu tampilan.
2. Hubungan antara jumlah sekolah dan letak wilayah tidak terlihat tanpa peta.
3. Sumber dan status data sering tidak jelas, sehingga sulit dipercaya atau dikutip.

---

## 3. Tujuan

### Tujuan produk

- Pengguna dapat memahami sebaran SD per kecamatan dalam waktu kurang dari dua menit.
- Pengguna dapat membandingkan jumlah SD dengan jumlah murid per kecamatan dan melihat rasio murid per SD.
- Pengguna dapat melihat posisi spasial kecamatan melalui peta penuh.
- Pengguna dapat mengetahui sumber dan tanggal data.

### Metrik keberhasilan

| Metrik | Target awal |
|---|---|
| Waktu sampai pengguna memahami temuan utama | < 2 menit (uji pengguna internal) |
| Halaman peta dimuat dengan benar | 100% di browser utama |
| Skor Lighthouse performa (mobile) | ≥ 90 |
| Skor Lighthouse aksesibilitas | ≥ 95 |
| Angka di halaman sesuai dengan sumber resmi | 100% sebelum publikasi |

---

## 4. Pengguna dan Kebutuhan

### Persona utama

**Warga dan orang tua.** Ingin tahu seberapa mudah akses sekolah dasar di kecamatannya.
Kebutuhan: angka cepat, peta lokasi, bahasa sederhana.

**Mahasiswa dan peneliti.** Membutuhkan data per kecamatan untuk tugas, skripsi, atau analisis.
Kebutuhan: sumber yang jelas, angka yang bisa dirujuk, peta yang bisa diperbesar.

**Pejabat dan perencana daerah.** Ingin melihat kesenjangan antarwilayah secara sekilas.
Kebutuhan: perbandingan kecamatan, temuan yang jelas, catatan status data.

### Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Menampilkan total SD, jumlah kecamatan, dan rata-rata per kecamatan | Wajib |
| F2 | Menampilkan grafik batang jumlah SD per kecamatan, diurutkan dari tertinggi | Wajib |
| F2a | Menampilkan jumlah murid SD per kecamatan | Wajib |
| F2b | Menampilkan rasio murid per SD per kecamatan, dihitung dari F2a dan F2 | Wajib |
| F2c | Menampilkan jumlah SD dan jumlah murid dalam satu grafik perbandingan per kecamatan, dengan keterangan bahwa skala kedua bar berbeda | Wajib |
| F3 | Menampilkan temuan utama (terbanyak, tersedikit, jumlah di bawah rata-rata, rasio murid per SD tertinggi dan terendah) yang dihitung otomatis dari data | Wajib |
| F4 | Menampilkan peta lebar penuh (tepi kiri ke tepi kanan) di bagian 03 `index.html` melalui iframe | Wajib |
| F5 | Tautan jangkar di navigasi atas menuju bagian peta (`#peta`) | Wajib |
| F6 | Bagian sumber dan catatan status data | Wajib |
| F7 | Angka dihitung ulang otomatis saat array data diganti | Wajib |
| F8 | Tabel data lengkap yang bisa diunduh (CSV) | Opsional, fase 2 |
| F9 | Halaman detail per kecamatan | Opsional, fase 2 |
| F10 | Filter berdasarkan jenis sekolah (negeri/swasta) | Opsional, fase 2 |
| F11 | Versi berbahasa Inggris | Opsional, fase 3 |

### Kebutuhan non-fungsional

| ID | Kebutuhan |
|---|---|
| N1 | Berjalan sebagai file statis (HTML, CSS, JS) tanpa server backend |
| N2 | Responsif pada lebar 360px hingga 1920px |
| N3 | Memenuhi WCAG 2.1 level AA untuk kontras dan navigasi keyboard |
| N4 | Memuat dalam waktu di bawah 2 detik pada koneksi 4G (tanpa peta) |
| N5 | Tidak menggunakan cookie, pelacak, atau analitik pihak ketiga pada versi awal |
| N6 | Font dimuat dari Google Fonts dengan fallback sistem |
| N7 | Kompatibel dengan browser modern (dua versi terakhir Chrome, Edge, Firefox, Safari) |

---

## 5. Lingkup

### Dalam lingkup (fase 1)

- Satu halaman (`index.html`) yang memuat ringkasan, grafik, temuan, dan peta lebar penuh dari hasil ekspor QGIS.
- Halaman `peta.html` hanya sebagai cadangan dan tidak masuk alur utama.
- Data jumlah SD dan jumlah murid SD per kecamatan di 16 kecamatan Kabupaten Jepara.
- Panduan pengisian data dan penggantian peta.

### Di luar lingkup (fase 1)

- Data selain jumlah sekolah dan jumlah murid SD (guru, kondisi bangunan, akreditasi, jumlah murid per kelas).
- Data tingkat pendidikan lain (TK, SMP, SMA).
- Sistem admin atau CMS.
- Input data oleh pengguna.
- Integrasi API langsung ke Dapodik.
- Pencarian sekolah individual.

---

## 6. Sumber Data

| Data | Sumber | Keterangan |
|---|---|---|
| Jumlah SD per kecamatan | Dapodik Kemendikbudristek atau BPS Kabupaten Jepara | Isi tahun data dan tanggal unduh |
| Jumlah murid SD per kecamatan | Dapodik Kemendikbudristek atau BPS Kabupaten Jepara | Harus memakai tahun data yang sama dengan jumlah SD. Hanya agregat, tanpa data individu |
| Batas kecamatan dan titik sekolah | Hasil olahan QGIS dari sumber batas wilayah resmi | Isi nama dataset dan lisensinya |

### Aturan data

- Angka dalam `index.html` harus sama persis dengan sumber yang dicantumkan.
- Setiap pembaruan data mencatat tanggal dan sumber di bagian "Sumber dan catatan".
- Angka contoh pada versi draf wajib diganti sebelum publikasi. Status ini harus tampak di halaman selama data belum resmi.

---

## 7. Alur Pengguna

1. Pengguna membuka `index.html`.
2. Pengguna membaca ringkasan (total, jumlah kecamatan, rata-rata).
3. Pengguna melihat grafik batang dan membandingkan kecamatan.
4. Pengguna membaca tiga temuan utama.
5. Pengguna menggulir ke bagian 03 dan melihat peta lebar penuh di `index.html`.
6. Pengguna menjelajahi peta dengan zoom dan geser, lalu kembali ke bagian atas melalui navigasi.
7. Pengguna membaca catatan sumber sebelum mengutip data.

---

## 8. Struktur Konten

| Bagian | Isi | Anchor |
|---|---|---|
| Hero | Judul, lede, tiga statistik | `#ringkasan` |
| 01 Sebaran | Grafik SD dan murid per kecamatan, dengan rasio | `#sebaran` |
| 02 Temuan | Tiga kartu temuan otomatis | - |
| 03 Peta | Peta lebar penuh (iframe) di luar container, tinggi responsif | `#peta` |
| 04 Catatan | Sumber dan status data | `#catatan` |

---

## 9. Logika Perhitungan

Seluruh angka turunan dihitung dari array `DATA` di JavaScript:

- **Total SD:** jumlah seluruh nilai `sd`.
- **Jumlah kecamatan:** panjang array `DATA`.
- **Rata-rata:** total dibagi jumlah kecamatan, ditampilkan satu desimal dengan koma.
- **Terbanyak dan tersedikit:** kecamatan dengan nilai `sd` tertinggi dan terendah.
- **Di bawah rata-rata:** jumlah kecamatan dengan nilai `sd` lebih kecil dari rata-rata.
- **Lebar bar:** nilai kecamatan dibagi nilai tertinggi pada jenisnya sendiri, dikali 100%. Bar SD dan bar murid masing-masing memakai skala sendiri, dan keterangan wajib menyatakan hal ini.
- **Rasio murid per SD:** jumlah murid dibagi jumlah SD pada kecamatan yang sama, dibulatkan satu desimal. Jika jumlah SD nol, tampilkan "–" dan jangan menghitung rasio.
- **Rasio murid per SD kabupaten:** total murid dibagi total SD, bukan rata-rata rasio kecamatan.

Jika terdapat dua kecamatan dengan nilai sama di posisi teratas atau terbawah, tampilkan kecamatan pertama sesuai urutan array. Tidak perlu menampilkan seri.

---

## 10. Integrasi Peta

- Peta dibuat di QGIS dan diekspor sebagai paket web (misalnya `qgis2web` atau *Web Map*).
- Hasil ekspor disimpan di subfolder `peta/` dan `peta/index.html` menjadi sumber iframe di `index.html`.
- Peta dibungkus elemen `.map-frame` dengan lebar 100% (tepi kiri ke tepi kanan), di luar container `.wrap`.
- Tinggi `.map-frame` adalah `clamp(480px, 82vh, 900px)` di desktop dan minimal 420px (70vh) di mobile.
- Iframe menggunakan `loading="lazy"`, `title` yang deskriptif, dan lebar 100%.
- Jika peta tidak tersedia, area `.map-frame` tetap tampil dengan latar `--paper-deep`. Tampilkan pesan singkat di dalamnya: "Peta belum tersedia. Silakan coba lagi nanti."

---

## 11. Asumsi dan Ketergantungan

- Pengguna memiliki akses ke hasil ekspor QGIS dalam format yang dapat dijalankan di browser.
- Google Fonts dapat diakses. Jika tidak, fallback sistem digunakan.
- Data resmi tersedia dengan tingkat rinci per kecamatan.
- Pemilik proyek bertanggung jawab atas izin penggunaan data dan peta.

---

## 12. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Data Dapodik berubah setelah publikasi | Angka tidak akurat | Cantumkan tanggal data dan sumber, perbarui berkala |
| Ekspor QGIS terlalu besar | Peta lambat dimuat | Sederhanakan geometri, kurangi jumlah titik, gunakan lazy loading |
| Ekspor QGIS memakai skrip pihak ketiga | Peta gagal di beberapa browser | Uji di Chrome, Firefox, dan Safari sebelum publikasi |
| Angka contoh terpublikasi tanpa diganti | Informasi salah dan merugikan kredibilitas | Checklist publikasi wajib, dan status "data contoh" tampil di halaman |
| Lisensi batas wilayah tidak jelas | Risiko hukum | Cantumkan sumber dan lisensi pada bagian catatan |
| Jumlah murid dan jumlah SD berasal dari tahun atau definisi berbeda | Rasio menyesatkan | Gunakan tahun data yang sama, tulis definisinya di catatan, dan jangan hitung rasio jika tahunnya berbeda |

---

## 13. Rencana Rilis

| Fase | Isi | Keterangan |
|---|---|---|
| Fase 1 (MVP) | F1 hingga F7 (termasuk F2a hingga F2c), N1 hingga N7 | Data resmi pertama, peta penuh |
| Fase 2 | F8 hingga F10 | Unduhan CSV, halaman kecamatan, filter jenis sekolah |
| Fase 3 | F11 | Terjemahan dan data tambahan |

### Kriteria selesai fase 1

- Semua kebutuhan wajib lolos uji manual di tiga perangkat (mobile, tablet, desktop).
- Angka sudah diverifikasi dengan sumber resmi.
- Checklist di `design.md` bagian 10 sudah terpenuhi.
- Tautan antarhalaman berfungsi.

---

## 14. Pertanyaan Terbuka

- Apakah data yang dipakai per tahun ajaran atau per tahun kalender?
- Apakah sekolah swasta dan madrasah ibtidaiyah ikut dihitung sebagai SD? Jika tidak, bagaimana penamaannya di halaman?
- Siapa yang akan memperbarui data setiap tahun?
- Apakah peta boleh dipublikasikan dengan batas wilayah dari sumber yang sama?
- Apakah jumlah murid mencakup kelas 1 hingga 6 saja, dan apakah murid madrasah ibtidaiyah ikut dihitung?
- Berapa ambang jumlah murid kecil yang harus disembunyikan atau digabung untuk menjaga privasi (lihat R7.5)?
