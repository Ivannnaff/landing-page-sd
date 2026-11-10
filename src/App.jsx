import React, { useState } from 'react';

const DATA = [
    { kecamatan: "Bangsri", sd: 37, murid: 4791 },
    { kecamatan: "Batealit", sd: 37, murid: 4789 },
    { kecamatan: "Donorojo", sd: 31, murid: 2376 },
    { kecamatan: "Jepara", sd: 40, murid: 8196 },
    { kecamatan: "Kalinyamatan", sd: 37, murid: 6978 },
    { kecamatan: "Karimunjawa", sd: 14, murid: 1113 },
    { kecamatan: "Kedung", sd: 33, murid: 4495 },
    { kecamatan: "Keling", sd: 33, murid: 2880 },
    { kecamatan: "Kembang", sd: 41, murid: 4379 },
    { kecamatan: "Mayong", sd: 45, murid: 7333 },
    { kecamatan: "Mlonggo", sd: 33, murid: 4222 },
    { kecamatan: "Nalumsari", sd: 42, murid: 4930 },
    { kecamatan: "Pakis Aji", sd: 26, murid: 3297 },
    { kecamatan: "Pecangaan", sd: 38, murid: 6246 },
    { kecamatan: "Tahunan", sd: 39, murid: 6524 },
    { kecamatan: "Welahan", sd: 45, murid: 6711 }
];

export default function App() {
    const [mapActive, setMapActive] = useState(false);

    const totalSD = DATA.reduce((sum, item) => sum + item.sd, 0);
    const totalMurid = DATA.reduce((sum, item) => sum + item.murid, 0);
    const ratioKab = (totalMurid / totalSD).toFixed(1).replace('.', ',');

    const sortedData = [...DATA].sort((a, b) => b.sd - a.sd);
    const maxSdVal = Math.max(...DATA.map(i => i.sd));
    const maxMuridVal = Math.max(...DATA.map(i => i.murid));

    const maxSdItem = [...DATA].sort((a, b) => b.sd - a.sd)[0];
    const maxMuridItem = [...DATA].sort((a, b) => b.murid - a.murid)[0];
    const withRatio = DATA.map(item => ({ ...item, ratio: item.sd > 0 ? item.murid / item.sd : 0 }));
    const maxRatioItem = [...withRatio].sort((a, b) => b.ratio - a.ratio)[0];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Topbar */}
            <header className="topbar">
                <div className="wrap topbar-inner">
                    <a href="#" className="brand">Sebaran SD Jepara</a>
                    <nav>
                        <ul className="nav-links">
                            <li><a href="#ringkasan">Ringkasan</a></li>
                            <li><a href="#peta">Peta Spasial</a></li>
                            <li><a href="#sebaran">Perbandingan</a></li>
                            <li><a href="#temuan">Temuan</a></li>
                            <li><a href="#catatan">Catatan & Sumber</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main style={{ flexGrow: 1 }}>
                {/* Hero / Ringkasan */}
                <section id="ringkasan" className="hero">
                    <div className="wrap hero-grid">
                        <div>
                            <div className="eyebrow">Pemetaan Pendidikan Kabupaten Jepara</div>
                            <h1>Sebaran Sekolah Dasar dan Jumlah Murid</h1>
                            <p className="lede">Gambaran ringkas jumlah satuan pendidikan sekolah dasar serta jumlah murid (negeri dan swasta) di seluruh wilayah administratif Kabupaten Jepara berdasarkan data resmi Badan Pusat Statistik (BPS) Tahun 2025/2026.</p>
                            <div className="draft-notice">Sumber: BPS Kabupaten Jepara, Publikasi 2025/2026.</div>
                        </div>
                        <div className="stats-stack">
                            <div className="stat-item">
                                <div className="stat-label">Total Sekolah Dasar</div>
                                <div className="stat-value">{totalSD.toLocaleString('id-ID')}</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Total Murid SD</div>
                                <div className="stat-value">{totalMurid.toLocaleString('id-ID')}</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Rata-rata Murid / SD</div>
                                <div className="stat-value">{ratioKab}</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Peta Spasial Lebar Penuh */}
                <section id="peta" className="map-section">
                    <div className="wrap">
                        <div className="sec-header">
                            <div className="sec-num">01</div>
                            <div className="sec-title">
                                <h2>Peta Sebaran Spasial</h2>
                                <p className="sec-desc">Peta interaktif wilayah administratif dan sebaran titik sekolah dasar di 16 kecamatan Kabupaten Jepara.</p>
                            </div>
                        </div>
                    </div>
                    <div className="map-frame">
                        {!mapActive && (
                            <div className="map-overlay" onClick={() => setMapActive(true)}>
                                Klik untuk aktifkan peta
                            </div>
                        )}
                        <iframe src="/peta/index.html" title="Peta Sebaran Sekolah Dasar Kabupaten Jepara" loading="lazy"></iframe>
                        <div className="map-fallback is-hidden" id="map-fallback">
                            Peta belum tersedia. Silakan unggah hasil ekspor QGIS ke folder peta/
                        </div>
                    </div>
                    <div className="wrap map-caption">
                        Sumber peta: Hasil olahan QGIS dari batas wilayah administratif resmi Kabupaten Jepara.
                    </div>
                </section>

                {/* 02 Perbandingan SD dan Murid per Kecamatan (Card Layout) */}
                <section id="sebaran">
                    <div className="wrap">
                        <div className="sec-header">
                            <div className="sec-num">02</div>
                            <div className="sec-title">
                                <h2>Perbandingan per Kecamatan</h2>
                                <p className="sec-desc">Perbandingan jumlah satuan pendidikan sekolah dasar dan jumlah murid disajikan per wilayah kecamatan di Kabupaten Jepara.</p>
                            </div>
                        </div>
                        <div className="chart-container">
                            <div className="chart-note">Skala bar SD dan murid independen per metrik. Urutan diurutkan dari jumlah SD terbanyak.</div>
                            
                            <div className="comparison-grid">
                                {sortedData.map(item => {
                                    const pctSd = Math.round((item.sd / maxSdVal) * 100);
                                    const pctMurid = Math.round((item.murid / maxMuridVal) * 100);
                                    const ratioVal = item.sd > 0 ? (item.murid / item.sd).toFixed(1).replace('.', ',') : '–';

                                    return (
                                        <div key={item.kecamatan} className="comparison-card">
                                            <div className="comparison-header">
                                                <div className="comparison-title">{item.kecamatan}</div>
                                                <div className="comparison-ratio">Rasio: <strong>{ratioVal}</strong> murid/SD</div>
                                            </div>

                                            <div className="comparison-metric">
                                                <div className="metric-info">
                                                    <span>Jumlah Sekolah Dasar</span>
                                                    <span className="metric-value">{item.sd} SD</span>
                                                </div>
                                                <div className="chart-track" role="img" aria-label={`${item.kecamatan}: ${item.sd} sekolah dasar`}>
                                                    <div className="chart-bar bar-sd" style={{ width: `${pctSd}%` }}></div>
                                                </div>
                                            </div>

                                            <div className="comparison-metric">
                                                <div className="metric-info">
                                                    <span>Jumlah Murid</span>
                                                    <span className="metric-value">{item.murid.toLocaleString('id-ID')} murid</span>
                                                </div>
                                                <div className="chart-track" role="img" aria-label={`${item.kecamatan}: ${item.murid.toLocaleString('id-ID')} murid`}>
                                                    <div className="chart-bar bar-murid" style={{ width: `${pctMurid}%` }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 03 Temuan Utama */}
                <section id="temuan">
                    <div className="wrap">
                        <div className="sec-header">
                            <div className="sec-num">03</div>
                            <div className="sec-title">
                                <h2>Temuan Utama & Kesimpulan Spasial</h2>
                                <p className="sec-desc">Analisis mendalam berdasarkan perbandingan data resmi BPS Kabupaten Jepara 2025/2026 dan pendekatan SIG.</p>
                            </div>
                        </div>
                        <div className="findings-grid findings-grid-spaced">
                            <div className="finding-card">
                                <div>
                                    <div className="finding-eyebrow">SD Terbanyak</div>
                                    <div className="finding-main">{maxSdItem.kecamatan}</div>
                                    <div className="finding-text">{maxSdItem.kecamatan} memiliki {maxSdItem.sd} sekolah dasar, jumlah tertinggi di Kabupaten Jepara.</div>
                                </div>
                            </div>
                            <div className="finding-card">
                                <div>
                                    <div className="finding-eyebrow">Murid Terbanyak</div>
                                    <div className="finding-main">{maxMuridItem.kecamatan}</div>
                                    <div className="finding-text">{maxMuridItem.kecamatan} memiliki {maxMuridItem.murid.toLocaleString('id-ID')} murid, jumlah tertinggi di Kabupaten Jepara.</div>
                                </div>
                            </div>
                            <div className="finding-card">
                                <div>
                                    <div className="finding-eyebrow">Rasio Tertinggi</div>
                                    <div className="finding-main">{maxRatioItem.kecamatan}</div>
                                    <div className="finding-text">Rasio murid per SD di {maxRatioItem.kecamatan} adalah {maxRatioItem.ratio.toFixed(1).replace('.', ',')}, jauh di atas rata-rata kabupaten (138,8).</div>
                                </div>
                            </div>
                        </div>

                        {/* Tambahan Kesimpulan Komprehensif dari PPT Final */}
                        <div className="conclusion-block">
                            <h3>Kesimpulan Analisis Spasial &amp; Rekomendasi Kebijakan</h3>
                            <p>
                                <strong>1. Ketimpangan Struktural (Perkotaan vs Perdesaan):</strong> Distribusi SD di Kabupaten Jepara menunjukkan ketimpangan struktural. Wilayah perkotaan seperti <strong>Kecamatan Jepara</strong> menanggung beban rasio tertinggi (&gt;200 murid/SD), mengindikasikan potensi kekurangan unit sekolah akibat urbanisasi. Sebaliknya, wilayah selatan dan kepulauan memiliki kapasitas yang sangat longgar (&lt;100 murid/SD di Donorojo dan Karimunjawa).
                            </p>
                            <p>
                                <strong>2. Stabilitas Tren (2024–2025):</strong> Berdasarkan perbandingan data BPS setahun terakhir, seluruh 16 kecamatan berada dalam kategori <strong>Stabil</strong> (selisih rasio berkisar antara -2,9 hingga +2,7), menandakan struktur persebaran yang konsisten namun memerlukan intervensi terarah.
                            </p>
                            <p className="conclusion-lead">
                                <strong>3. Rekomendasi Tindak Lanjut:</strong>
                            </p>
                            <ul className="conclusion-list">
                                <li><strong>Kecamatan Jepara (Perkotaan):</strong> Prioritas penambahan unit SD baru atau penambahan ruang kelas di sekolah eksisting guna menekan kepadatan rombongan belajar.</li>
                                <li><strong>Keling, Donorojo, Kembang (Perdesaan/Pegunungan):</strong> Fokus pada optimalisasi kapasitas sekolah eksisting dan efisiensi anggaran pendidikan.</li>
                                <li><strong>Karimunjawa (Kepulauan):</strong> Perhatian khusus pada peningkatan kualitas fasilitas, guru, dan teknologi pendidikan mengingat tantangan isolasi geografis.</li>
                            </ul>
                            <p className="conclusion-source">
                                Sumber kesimpulan: Analisis Spasial Distribusi SD dan Rasio Peserta Didik per Kecamatan di Kabupaten Jepara 2025/2026 (SIG), dengan data BPS Kabupaten Jepara.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 04 Catatan dan Sumber Data */}
                <section id="catatan">
                    <div className="wrap">
                        <div className="sec-header">
                            <div className="sec-num">04</div>
                            <div className="sec-title">
                                <h2>Catatan dan Sumber Data</h2>
                                <p className="sec-desc">Transparansi dan landasan informasi resmi yang digunakan dalam halaman pemetaan ini.</p>
                            </div>
                        </div>
                        <div className="notes-content">
                            <p><strong>Sumber Data Utama:</strong> Data jumlah satuan pendidikan dan jumlah murid (SD negeri dan swasta) mengacu pada tabel resmi <a href="https://jeparakab.bps.go.id/id/statistics-table/3/VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMzMzIw/jumlah-satuan-pendidikan--kepala-sekolah-dan-pendidik--serta-peserta-didik-sekolah-dasar--sd--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-kecamatan-di-kabupaten-jepara.html?year=2025" target="_blank" rel="noopener noreferrer">Badan Pusat Statistik (BPS) Kabupaten Jepara</a>, "Jumlah Satuan Pendidikan, Kepala Sekolah dan Pendidik, serta Peserta Didik Sekolah Dasar (SD) di Bawah Kementerian Pendidikan Dasar dan Menengah Menurut Kecamatan di Kabupaten Jepara, 2025/2026". Diakses pada 9 November 2026.</p>
                            <p><strong>Definisi Angka:</strong> Jumlah sekolah dasar merupakan penjumlahan SD negeri dan swasta pada kolom "Jumlah Sekolah SD (Negeri+Swasta)" dan jumlah murid pada kolom "Jumlah Murid SD (Negeri+Swasta)". Total keseluruhan di 16 kecamatan adalah 571 sekolah dan 79.260 murid.</p>
                            <p><strong>Cakupan Wilayah:</strong> Mencakup seluruh 16 wilayah kecamatan administratif di Kabupaten Jepara tanpa terkecuali, disajikan secara agregat untuk keperluan analisis dan perencanaan daerah.</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div className="wrap footer-inner">
                    <div>Sebaran Sekolah Dasar dan Murid di Kabupaten Jepara &copy; 2025/2026</div>
                    <div>Sumber: BPS Kabupaten Jepara</div>
                </div>
            </footer>
        </div>
    );
}
