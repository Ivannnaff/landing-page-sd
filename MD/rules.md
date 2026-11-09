# Rules: Sebaran SD Jepara

Dokumen ini berisi aturan kerja yang wajib diikuti saat membuat, mengubah, dan memublikasikan landing page dan peta. Aturan dibagi menjadi aturan data, kode, desain, konten, dan proses. Setiap aturan bersifat wajib kecuali ditandai "disarankan".

Kata **wajib** berarti tidak boleh dilanggar. Kata **dilarang** berarti tidak boleh dilakukan. Kata **disarankan** berarti sebaiknya dilakukan jika tidak ada alasan kuat sebaliknya.

---

## 1. Aturan Data

**R1.1** Setiap angka dalam halaman harus bisa ditelusuri ke sumber resmi yang tercantum di bagian "Sumber dan catatan".

**R1.2** Dilarang mempublikasikan angka contoh atau angka perkiraan sebagai data resmi. Selama data belum resmi, status "data contoh" wajib terlihat di halaman.

**R1.3** Setiap pembaruan data wajib mencatat tahun data, tanggal unduh, dan nama sumber.

**R1.4** Dilarang mengubah angka di halaman tanpa mengubah catatan sumber yang sesuai.

**R1.5** Jumlah kecamatan wajib 16 sesuai wilayah administratif Kabupaten Jepara. Jika ada perubahan wilayah, perbarui seluruh bagian yang terpengaruh dan catat di changelog.

**R1.6** Jumlah SD dihitung dengan definisi yang sama untuk semua kecamatan. Definisi ini wajib ditulis di bagian catatan (misalnya, hanya SD negeri, atau SD negeri dan swasta).

**R1.7** Dilarang membulatkan atau memanipulasi angka untuk membuat grafik terlihat lebih menarik.

**R1.8** Angka turunan (total, rata-rata, temuan) wajib dihitung dari array `DATA`, bukan diketik manual.

**R1.9** Pembulatan rata-rata ditampilkan satu desimal. Pemisah desimal memakai koma, pemisah ribuan memakai titik.

**R1.10** Batas wilayah dan titik sekolah wajib memiliki lisensi penggunaan yang jelas. Jika lisensi tidak diketahui, dilarang mempublikasikannya.

**R1.11** Jumlah murid dan jumlah SD wajib berasal dari tahun data dan sumber yang sama. Jika tahunnya berbeda, dilarang menghitung rasio dan wajib menuliskan perbedaannya di catatan sumber.

**R1.12** Rasio murid per SD dihitung sebagai jumlah murid dibagi jumlah SD pada kecamatan yang sama, dibulatkan satu desimal. Jika jumlah SD nol, rasio ditampilkan sebagai "–" dan dilarang dihitung.

**R1.13** Rata-rata murid per SD kabupaten dihitung dari total murid dibagi total SD, bukan dari rata-rata rasio kecamatan.

---

## 2. Aturan Kode

### 2.1 Struktur

**R2.1.1** Versi awal wajib berupa file statis: `index.html` yang memuat peta melalui iframe, dan folder `peta/` dari ekspor QGIS. `peta.html` bersifat opsional sebagai cadangan. Dilarang menambahkan build tool, framework, atau backend pada fase 1 kecuali ada persetujuan tertulis dari pemilik.

**R2.1.2** Semua CSS dan JavaScript untuk `index.html` wajib berada dalam file yang sama (inline). Pemisahan ke file terpisah baru boleh dilakukan jika file melebihi 800 baris.

**R2.1.3** Peta QGIS wajib berada di subfolder `peta/` dan diakses melalui iframe. Dilarang mengubah isi folder ekspor QGIS secara manual kecuali untuk memperbaiki tautan rusak.

**R2.1.4** Data sumber ditaruh di satu tempat: array `DATA` di bagian atas script, dengan field `sd` (jumlah SD) dan `murid` (jumlah murid SD). Dilarang menyebar data ke banyak tempat dalam HTML.

### 2.2 JavaScript

**R2.2.1** Gunakan `const` dan `let`. Dilarang menggunakan `var`.

**R2.2.2** Dilarang menggunakan `innerHTML` dengan data dari sumber yang tidak tepercaya. Untuk fase 1, data berasal dari file lokal dan dianggap tepercaya, tetapi jika data nanti diambil dari luar, gunakan `textContent` atau escape karakter khusus.

**R2.2.3** Dilarang menggunakan `localStorage`, `sessionStorage`, atau cookie kecuali untuk fitur yang sudah disetujui dalam PRD.

**R2.2.4** Setiap fungsi perhitungan wajib memiliki penanganan untuk array kosong. Jika `DATA` kosong, tampilkan "–" pada statistik, dan jangan menampilkan temuan yang salah.

**R2.2.5** Dilarang menambahkan pustaka JavaScript pihak ketiga untuk fitur yang bisa ditulis dalam kurang dari 20 baris vanilla JS.

### 2.3 CSS

**R2.3.1** Semua warna, font, dan spasi wajib menggunakan CSS custom properties yang didefinisikan di `:root`. Dilarang menulis kode warna heksadesimal langsung di selektor kecuali di `:root`.

**R2.3.2** Dilarang menggunakan `!important` kecuali untuk mengatasi konflik yang tidak bisa diselesaikan dengan cara lain, dan wajib diberi komentar alasannya.

**R2.3.3** Gunakan `rem` atau `clamp()` untuk ukuran teks. Dilarang menggunakan `px` untuk ukuran teks isi.

**R2.3.4** Dilarang menggunakan `position: fixed` untuk konten utama. Header dan footer tidak boleh menutupi konten.

### 2.4 Iframe dan peta

**R2.4.1** Iframe wajib memiliki atribut `title` yang deskriptif.

**R2.4.2** Iframe wajib memiliki `loading="lazy"`. Peta berada di bagian 03 di bawah lipatan halaman, sehingga atribut ini tetap berlaku.

**R2.4.3** Dilarang menanamkan peta dari sumber luar (misalnya Google Maps embed) tanpa persetujuan. Peta harus berasal dari hasil ekspor QGIS milik proyek.

**R2.4.4** Peta di `index.html` wajib ditampilkan dalam elemen `.map-frame` dengan lebar 100%, di luar container `.wrap`. Dilarang membatasi lebar peta dengan `max-width` pada container.

**R2.4.5** Tinggi `.map-frame` wajib responsif: `clamp(480px, 82vh, 900px)` di desktop dan minimal 420px di mobile. Dilarang menggunakan tinggi tetap dalam piksel.

### 2.5 Font

**R2.5.1** Font dimuat dari Google Fonts hanya dengan bobot dan variasi yang benar-benar dipakai. Dilarang memuat bobot yang tidak digunakan.

**R2.5.2** Setiap font wajib memiliki fallback sistem.

**R2.5.3** Gunakan `display=swap` pada tautan font.

### 2.6 Kualitas kode

**R2.6.1** Setiap file HTML wajib lolos validasi W3C tanpa error.

**R2.6.2** Dilarang meninggalkan `console.log` atau komentar debugging di versi publikasi.

**R2.6.3** Indentasi dua spasi. Atribut HTML ditulis dalam tanda kutip ganda.

**R2.6.4** Nama class menggunakan huruf kecil dengan tanda hubung (misalnya `.sec-head`, `.stat-num`).

---

## 3. Aturan Desain

**R3.1** Ikuti seluruh ketentuan di `design.md`. Jika ada konflik antara kebiasaan umum dan `design.md`, `design.md` yang dipakai.

**R3.2** Dilarang menggunakan gradasi pada teks, latar, atau tombol.

**R3.3** Dilarang menggunakan emoji sebagai ikon atau ilustrasi.

**R3.4** Dilarang menggunakan ikon dari library ikon populer sebagai dekorasi. Ikon hanya boleh dipakai jika membantu pemahaman fungsi (misalnya panah pada tautan eksternal).

**R3.5** Dilarang menggunakan bayangan (`box-shadow`) pada kartu atau blok konten. Gunakan garis `1px solid var(--rule)` sebagai pemisah.

**R3.6** Dilarang menggunakan efek kaca (`backdrop-filter`) atau transparansi tinggi untuk elemen utama.

**R3.7** Animasi hanya boleh berupa transisi warna dengan durasi maksimal 0.2 detik. Dilarang menambahkan animasi masuk, parallax, atau efek gulir.

**R3.8** Warna peta harus berasal dari palet kertas-tinta di `design.md`. Dilarang menggunakan palet default QGIS atau skala pelangi.

**R3.9** Setiap halaman wajib diuji pada lebar 375px, 768px, dan 1280px sebelum publikasi.

**R3.10** Tombol dan tautan interaktif wajib memiliki target sentuh minimal 44px di perangkat mobile.

**R3.11** Fokus keyboard wajib terlihat. Dilarang menghapus `outline` tanpa pengganti.

**R3.12** Peta lebar penuh hanya boleh memakai garis tipis `--rule` sebagai batas atas dan bawah, tanpa bayangan dan tanpa radius sudut.

---

## 4. Aturan Konten dan Penulisan

**R4.1** Seluruh konten ditulis dalam Bahasa Indonesia baku.

**R4.2** Dilarang menggunakan frasa pemasaran atau superlatif tanpa dasar data. Contoh yang dilarang: "terbaik", "luar biasa", "revolusioner", "solusi utama".

**R4.3** Dilarang menggunakan kalimat ajakan yang berlebihan. Contoh yang dilarang: "Mulai sekarang!", "Jangan lewatkan!".

**R4.4** Setiap angka wajib disertai satuan atau konteks (misalnya "27 sekolah dasar", bukan "27").

**R4.5** Judul bagian menggunakan kata benda atau frasa deskriptif, bukan pertanyaan retoris.

**R4.6** Teks temuan wajib berdasarkan angka di halaman. Dilarang menulis temuan yang tidak bisa dihitung dari data, misalnya "kecamatan paling maju" atau "akses paling mudah".

**R4.7** Dilarang menyimpulkan penyebab sebaran (misalnya "karena kepadatan penduduk") tanpa sumber. Jika ingin menjelaskan penyebab, cantumkan sumbernya atau tandai sebagai dugaan.

**R4.8** Dilarang menilai kecamatan sebagai baik atau buruk berdasarkan jumlah sekolah. Gunakan kalimat deskriptif.

**R4.10** Dilarang menyebut rasio murid per SD yang tinggi sebagai "kekurangan sekolah" atau "beban berlebih", dan rasio yang rendah sebagai "keunggulan", kecuali ada sumber dan konteks yang mendukung. Tulis rasio sebagai angka, misalnya "Rasio murid per SD di kecamatan ini adalah 152,3."

**R4.9** Istilah teknis dijelaskan saat pertama muncul. Contoh: "Dapodik (Data Pokok Pendidikan)".

---

## 5. Aturan Aksesibilitas

**R5.1** Semua halaman wajib memenuhi WCAG 2.1 level AA untuk kontras teks.

**R5.2** Struktur heading wajib berurutan: satu H1 per halaman, lalu H2, dan seterusnya tanpa melompat level.

**R5.3** Setiap bagian `section` wajib memiliki heading yang dapat dibaca pembaca layar.

**R5.4** Bar chart wajib menyertakan nilai angka sebagai teks, sehingga informasi tidak hanya tersampaikan lewat lebar bar.

**R5.5** Seluruh elemen interaktif wajib dapat diakses dengan keyboard dan memiliki urutan tab yang logis.

**R5.6** Dilarang menggunakan warna sebagai satu-satunya penanda informasi.

---

## 6. Aturan Proses dan Perubahan

**R6.1** Setiap perubahan pada angka, struktur, atau peta wajib dicatat di `CHANGELOG.md` dengan tanggal, deskripsi, dan alasan.

**R6.2** Perubahan yang mengubah lingkup, data, atau desain wajib memperbarui dokumen terkait (`prd.md`, `design.md`, atau `rules.md`) pada hari yang sama.

**R6.3** Sebelum publikasi, jalankan checklist di `design.md` bagian 10 dan `prd.md` bagian 13 (kriteria selesai).

**R6.4** Dilarang mempublikasikan dari salinan lokal yang belum diuji di minimal dua browser.

**R6.5** Perubahan besar pada fase 1 wajib disetujui pemilik sebelum diterapkan. Perubahan kecil seperti perbaikan teks atau koreksi angka boleh langsung diterapkan asal dicatat.

**R6.6** Jika ditemukan kesalahan data setelah publikasi, koreksi wajib dilakukan dalam 48 jam dan dicatat di changelog.

**R6.7** Setiap nama file dan folder menggunakan huruf kecil dan tanda hubung, tanpa spasi.

---

## 7. Aturan Privasi dan Hukum

**R7.1** Dilarang mengumpulkan data pribadi pengguna pada fase 1, termasuk alamat IP yang disimpan oleh sistem pihak ketiga, kecuali disepakati dan diungkapkan di halaman.

**R7.2** Dilarang menampilkan data pribadi siswa, guru, atau kepala sekolah. Data yang ditampilkan hanya agregat per kecamatan.

**R7.5** Jumlah murid hanya boleh ditampilkan sebagai agregat per kecamatan atau kabupaten. Dilarang menampilkan jumlah murid per sekolah. Jika jumlah murid pada satu kecamatan atau sekolah sangat kecil, sehingga bisa mengarah ke individu, tandai atau gabungkan. Ambang angka kecil ditetapkan pemilik proyek (lihat prd.md bagian 14).

**R7.3** Dilarang menampilkan nama sekolah individual tanpa izin atau sumber terbuka yang jelas. Jika fitur ini ditambahkan di fase 2, wajib ada pemeriksaan lisensi.

**R7.4** Setiap sumber data dan peta wajib mencantumkan atribusi sesuai lisensinya.

---

## 8. Aturan Lisensi

**R8.1** Kode yang ditulis untuk proyek ini dapat dipakai ulang oleh pemilik proyek. Lisensi kode ditetapkan oleh pemilik dan dicantumkan di repositori.

**R8.2** Font dan pustaka pihak ketiga wajib mengikuti lisensinya masing-masing. Google Fonts dan IBM Plex menggunakan SIL Open Font License.

**R8.3** Hasil ekspor QGIS wajib mencantumkan atribusi dari dataset dasar yang digunakan.

---

## 9. Pelanggaran dan Pengecualian

**R9.1** Pengecualian terhadap aturan wajib tertulis, mencantumkan alasan, dan disetujui pemilik proyek.

**R9.2** Pengecualian berlaku untuk satu perubahan saja, kecuali dinyatakan lain secara tertulis.

**R9.3** Jika aturan dan kebutuhan pengguna bertentangan, aturan data (bagian 1) dan aturan privasi (bagian 7) selalu diutamakan.

---

## 10. Ringkasan Cepat

Sebelum publikasi, pastikan:

1. Setiap angka punya sumber dan tanggal.
2. Tidak ada data contoh yang tampak sebagai data resmi.
3. Tidak ada gradasi, bayangan, emoji, atau animasi masuk.
4. Warna peta memakai palet kertas-tinta.
5. Iframe punya `title` dan `loading="lazy"`.
6. Halaman diuji di 375px, 768px, dan 1280px.
7. Tidak ada teks placeholder yang tertinggal.
8. Perubahan sudah dicatat di changelog.
9. Jumlah murid dan jumlah SD berasal dari tahun data yang sama, dan rasio sudah dihitung ulang.
