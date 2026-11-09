# Design System: Sebaran SD Jepara

Dokumen ini menjelaskan arah visual, tipografi, warna, komponen, dan perilaku antarmuka untuk landing page dan halaman peta. Tujuannya agar setiap halaman terasa berasal dari satu tangan, dan agar hasilnya tidak terlihat seperti template generik yang dihasilkan AI.

---

## 1. Prinsip Visual

**Editorial, bukan dashboard.** Halaman ini membaca seperti laporan koran daerah yang serius: hierarki jelas, ruang kosong lega, angka tampil sebagai angka. Ia tidak berusaha tampak "canggih".

**Tenang.** Tidak ada animasi yang meminta perhatian, tidak ada gradasi, tidak ada bayangan lembut, tidak ada efek kaca (glassmorphism).

**Data didahulukan.** Warna dan tipografi melayani angka. Jika ada pilihan antara dekorasi dan kejelasan data, pilih kejelasan.

**Lokal, tidak generik.** Warna diambil dari nuansa kertas, tinta, dan tanah Jepara (ukiran kayu, pesisir, sawah). Bukan palet startup biru-ungu.

### Yang dilarang

- Gradasi ungu, biru-ke-ungu, atau gradasi apa pun pada latar atau teks.
- Kartu dengan `border-radius` besar plus bayangan tebal di setiap blok.
- Ikon emoji sebagai pengganti ilustrasi atau penanda fitur.
- Ikon berwarna penuh dari library ikon populer di setiap item daftar.
- Angka statistik yang dibesarkan dengan animasi "count up".
- Teks hero generik seperti "Solusi terbaik untuk Anda" atau "Revolusi pendidikan digital".
- Ilustrasi vektor orang berkumpul atau gedung sekolah kartun.
- Tombol CTA berlebihan ("Mulai Sekarang!", "Pelajari Lebih Lanjut!").

---

## 2. Warna

Palet dibuat dari nuansa kertas dan tinta. Warna aksen dipakai sangat hemat.

| Token | Nilai | Pemakaian |
|---|---|---|
| `--paper` | `#f3efe6` | Latar utama |
| `--paper-deep` | `#e9e3d4` | Latar trek bar, blok sekunder |
| `--ink` | `#1c1a16` | Teks utama, bar data |
| `--ink-soft` | `#5b564b` | Teks sekunder, keterangan |
| `--rule` | `#cfc7b5` | Garis pemisah, border halus |
| `--accent` | `#9a3f22` | Penanda interaktif, nomor bagian, hover |

### Aturan pemakaian warna

- Rasio pemakaian kira-kira: 85% kertas dan tinta, 10% garis, 5% aksen.
- Aksen hanya untuk: nomor bagian, tautan, hover, dan satu elemen penting per layar.
- Bar data memakai `--ink` secara default dan berpindah ke `--accent` hanya saat hover.
- Bar jumlah murid memakai `--ink-soft` agar bisa dibedakan dari bar SD tanpa menambah warna baru.
- Jangan memakai merah untuk menandai kecamatan "buruk". Sebaran jumlah sekolah bukan penilaian.

### Kontras

Semua pasangan teks dan latar harus memenuhi WCAG AA minimal (rasio 4.5:1 untuk teks normal). `--ink-soft` di atas `--paper` sudah memenuhi standar ini; jangan menggantinya dengan abu-abu yang lebih terang.

### Warna peta

Warna pada peta QGIS harus diturunkan dari palet di atas, bukan warna default QGIS. Gunakan skala satu hue (misalnya dari `#f3efe6` ke `#1c1a16`, atau ke `#9a3f22`) untuk kepadatan sekolah. Hindari pelangi (rainbow) dan skala merah-hijau.

---

## 3. Tipografi

| Peran | Font | Bobot | Keterangan |
|---|---|---|---|
| Judul dan angka besar | Newsreader | 500 | Serif, dengan kesan cetak |
| Teks isi dan UI | IBM Plex Sans | 400, 500 | Sans yang tenang, angka tabular |
| Fallback serif | Georgia, "Times New Roman" | - | Jika Google Fonts gagal dimuat |
| Fallback sans | system-ui, Segoe UI | - | Jika Plex gagal dimuat |

### Skala ukuran

| Elemen | Ukuran desktop | Ukuran mobile |
|---|---|---|
| H1 hero | clamp(40px, 6vw, 72px) | 40px |
| H2 bagian | clamp(28px, 3.6vw, 40px) | 28px |
| Angka statistik | 40px | 36px |
| Nilai bar | 18px serif | 16px serif |
| Lede | 18px | 17px |
| Body | 16px | 16px |
| Label kecil, eyebrow | 13px, uppercase, letter-spacing 0.08em | 12px |

### Aturan tipografi

- Angka di tabel dan bar selalu memakai `font-variant-numeric: tabular-nums` agar rata kanan.
- Format angka mengikuti locale Indonesia: `1.234` untuk seribu, `3,5` untuk desimal.
- Panjang baris isi maksimal sekitar 60 hingga 70 karakter (`max-width: 52ch` hingga `60ch`).
- Judul bagian tidak memakai huruf kapital seluruhnya, kecuali eyebrow.
- Jangan mengatur `letter-spacing` negatif pada teks kecil.

---

## 4. Tata Letak dan Grid

### Lebar konten

- Container utama: `width: min(1120px, 92vw)`, rata tengah.
- Peta: lebar penuh viewport (dari tepi kiri ke tepi kanan), diletakkan di luar container `.wrap`.

### Grid

- Hero: dua kolom dengan rasio 1.4 : 1 di desktop, satu kolom di mobile (breakpoint 860px).
- Bagian bernomor: kolom label 120px dan konten fleksibel.
- Temuan: tiga kolom dengan garis vertikal pemisah, satu kolom di mobile.

### Ritme vertikal

- Padding bagian: `clamp(56px, 8vw, 104px)` atas dan bawah.
- Setiap bagian dipisahkan oleh garis `1px solid var(--rule)`, bukan oleh latar warna berbeda.

### Breakpoint

| Nama | Lebar | Perubahan utama |
|---|---|---|
| Desktop | > 860px | Layout penuh |
| Tablet | 561px hingga 860px | Hero dan temuan jadi satu kolom |
| Mobile | ≤ 560px | Kolom bar lebih sempit, navigasi lebih rapat |

---

## 5. Komponen

### 5.1 Top bar

- Tinggi sekitar 60px, garis bawah `--rule`.
- Kiri: nama brand dalam serif, 18px.
- Kanan: empat tautan jangkar (Ringkasan, Sebaran, Peta, Catatan data), 14px, warna `--ink-soft`.
- Tidak ada sticky header. Halaman ini membaca linear dan tidak membutuhkan navigasi yang menempel.

### 5.2 Hero

- Eyebrow dengan warna aksen, uppercase, 13px.
- H1 serif, maksimal dua baris di desktop.
- Lede maksimal dua kalimat.
- Di sisi kanan, tiga baris statistik dengan garis atas tebal (`--ink`) dan garis bawah tipis.
- Hero diratakan ke bawah (`align-items: end`) agar judul dan statistik sejajar di dasar.

### 5.3 Bagian bernomor

- Nomor dua digit (01, 02, ...) dalam serif warna aksen, di kolom kiri.
- Judul H2 dan keterangan pendek.
- Nomor bagian berurutan. Jika bagian dihapus, nomor dihitung ulang.

### 5.4 Bar chart perbandingan SD dan murid

- Satu baris per kecamatan berisi: nama (140px), bar jumlah SD (fleksibel), nilai SD (56px, rata kanan), bar jumlah murid (fleksibel), nilai murid (84px, rata kanan), dan rasio murid per SD (72px, rata kanan).
- Di atas grafik wajib ada keterangan: "Skala bar SD dan murid berbeda. Bandingkan nilainya, bukan panjang bar antarjenis."
- Kolom: `grid-template-columns: 140px 1fr 56px 1fr 84px 72px`, dengan jarak 16px.
- Trek: tinggi 14px, latar `--paper-deep`.
- Bar jumlah SD: `--ink`, lebar proporsional terhadap nilai SD tertinggi.
- Bar jumlah murid: `--ink-soft`, lebar proporsional terhadap nilai murid tertinggi, dengan skala terpisah dari bar SD.
- Rasio murid per SD ditulis sebagai angka saja, dengan satu desimal dan pemisah koma.
- Pemisah antarbaris: garis putus-putus `--rule`.
- Hover: bar berubah ke `--accent`. Transisi 0.2 detik, tidak ada efek lain.
- Data diurutkan dari jumlah SD terbanyak ke tersedikit. Urutan ini tetap dipakai saat pembaca melihat jumlah murid.
- Di mobile, bar SD dan bar murid disusun vertikal dalam satu blok kecamatan.
- Tidak ada sumbu, grid, atau legenda berlebihan. Nilai sudah tertulis di setiap baris.

### 5.5 Kartu temuan

- Tiga kolom: label kecil uppercase, angka atau nama besar serif, satu kalimat penjelasan.
- Pemisah antarkolom berupa garis vertikal, bukan kotak.
- Tidak ada ikon, tidak ada latar warna, tidak ada bayangan.

### 5.6 Peta lebar penuh

- Bagian 03 berisi judul dan keterangan singkat di dalam container `.wrap`, lalu iframe peta di luar container.
- `.map-frame` memakai lebar 100%, tinggi `clamp(480px, 82vh, 900px)`, dan di mobile 70vh dengan minimal 420px.
- Batas atas dan bawah memakai garis `1px solid var(--rule)`. Tidak ada border samping, bayangan, atau radius sudut.
- Latar `.map-frame` memakai `--paper-deep` selama peta belum dimuat.
- Caption kecil di bawah peta memakai `--ink-soft` 14px, di dalam container `.wrap`.

### 5.7 Catatan sumber

- Teks 14px, warna `--ink-soft`, lebar maksimal 70ch.
- Dua paragraf: sumber data dan status data.
- Status data wajib menyatakan apakah angka sudah resmi atau masih contoh.

### 5.8 Footer

- Garis atas `--rule`, teks 13px.
- Hanya memuat keterangan singkat. Tidak ada tautan media sosial.

### 5.9 Halaman peta cadangan (`peta.html`)

- Opsional. Tidak dipakai dalam alur utama.
- Jika dipakai, bar atas berisi judul serif 22px dan tautan kembali, dan iframe mengisi sisa layar.
- Tidak ada panel tambahan. Legenda dan kontrol disediakan oleh ekspor QGIS.

---

## 6. Interaksi dan Gerak

- Tidak ada animasi masuk (fade-in, slide-up) saat halaman dimuat.
- Satu-satunya transisi: warna hover pada bar dan tautan, durasi 0.2 detik.
- `scroll-behavior: smooth` hanya untuk tautan jangkar.
- Hormati `prefers-reduced-motion`: nonaktifkan transisi jika diminta pengguna.

---

## 7. Aksesibilitas

- Gunakan elemen semantik: `header`, `main`, `section`, `footer`, `nav`.
- Setiap `section` punya judul H2 yang terbaca.
- Tautan harus punya teks yang bermakna. Hindari "klik di sini".
- Iframe peta wajib punya atribut `title`.
- Bar chart dibaca oleh layar: nilai angka tertulis di teks, bukan hanya lebar bar. Pertimbangkan `role="img"` dengan `aria-label` atau tabel tersembunyi untuk pembaca layar.
- Fokus keyboard harus terlihat. Jangan hilangkan `outline` tanpa pengganti.
- Ukuran target sentuh minimal 44px di mobile.

---

## 8. Responsif dan Cetak

- Desain mobile-first dalam logika, tetapi diuji di kedua arah.
- Tabel dan bar tidak boleh terpotong. Jika nama kecamatan panjang, kolom nama boleh turun ke dua baris.
- Untuk cetak, sembunyikan top bar dan footer, dan ubah latar ke putih.

---

## 9. Konten dan Penulisan

- Bahasa Indonesia baku, kalimat pendek dan faktual.
- Tidak ada superlatif tanpa dasar ("terbaik", "luar biasa").
- Angka selalu disertai satuan atau konteks ("sekolah dasar", "kecamatan").
- Jika sebuah temuan belum pasti, nyatakan batasannya.

Contoh yang diterima:
> Kecamatan Jepara memiliki 27 sekolah dasar, jumlah tertinggi di antara 16 kecamatan.

Contoh yang ditolak:
> Jepara adalah jantung pendidikan yang luar biasa!

---

## 10. Checklist Sebelum Publikasi

- [ ] Angka berasal dari sumber resmi, dan sumbernya tertulis di halaman.
- [ ] Tidak ada gradasi, bayangan tebal, atau ikon emoji.
- [ ] Semua teks lolos kontras WCAG AA.
- [ ] Peta menggunakan palet kertas-tinta, bukan warna default QGIS.
- [ ] Halaman diuji di lebar 375px, 768px, dan 1280px.
- [ ] Peta tampil dari tepi kiri ke tepi kanan di desktop, dan tidak terpotong di mobile.
- [ ] Tautan `#peta` di navigasi atas menggulir ke bagian peta.
- [ ] Tidak ada teks placeholder yang tertinggal (`[isi sumber]`, `–`).
- [ ] Jumlah SD dan jumlah murid di grafik berasal dari tahun data yang sama, dan keterangan skala tampil.
