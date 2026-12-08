 🌐 UNPAM CHRONO — Website Informasi Kalender Akademik

Proyek Ujian Akhir Semester (UAS) Mata Kuliah Pemrograman Web 1  
Program Studi Sistem Informasi S-1 — Universitas Pamulang (Kampus Serang)


 👤 Identitas Mahasiswa

| Keterangan | Detail |
| Nama Lengkap | `[Luthi Abel Taftian]` |
| NIM | `[241091700315]` |
| Nomor Absensi | `18` |
| Tema Proyek | Website Informasi Kalender Akademik |
| Mata Kuliah / Kelas | Pemrograman Web 1 / `[05SISE003]` |
| Dosen Pengampu | `[Eka Ramadhani Putra]` |


 📝 Deskripsi & Tujuan Proyek

UNPAM CHRONO adalah aplikasi web interaktif bertema Cyberpunk Futuristic UI yang dirancang untuk menyajikan informasi kalender akademik kampus secara terstruktur, responsif, dan dinamis. Website ini membantu mahasiswa maupun civitas akademika dalam memantau jadwal perkuliahan, jadwal ujian (UTS/UAS), hari libur akademik, serta agenda penting kampus dalam satu portal terpadu.

 Tujuan Pengembangan:
1. Menyediakan pusat informasi kalender akademik yang mudah diakses melalui perangkat desktop maupun smartphone.
2. Menerapkan konsep pemrograman web sisi klien (client-side) secara menyeluruh meliputi HTML5 semantik, CSS3 responsif, JavaScript (DOM, Array, Perulangan, `localStorage`), jQuery, dan AJAX JSON.
3. Memberikan fitur interaktif berupa pencarian/filter jadwal secara real-time serta simulasi pengajuan dan pengelolaan agenda akademik oleh pengguna.


 ✨ Daftar Fitur Utama

- Halaman Utama (`index.html`): Menampilkan profil portal, ringkasan agenda akademik terdekat, *countdown/highlight kegiatan penting, serta navigasi terintegrasi antar-halaman.
- Kalender & Jadwal Dinamis (`kalender.html`): Mengambil data jadwal akademik dari file eksternal `data/jadwal.json` menggunakan jQuery AJAX tanpa memuat ulang halaman (reload), dilengkapi fitur filter kategori (Perkuliahan, Ujian, Libur Akademik, Event Kampus) dan pencarian kata kunci secara langsung (live search).
- Pengajuan & Pengelolaan Agenda (`pengajuan.html`):
  - Formulir pengajuan agenda baru dengan validasi input ketat (pengecekan kolom wajib, validasi format email menggunakan Regex, dan validasi nomor telepon/WhatsApp).
  - Penyimpanan data menggunakan Array dan `localStorage` agar data tetap tersimpan pada browser.
  - Fitur menampilkan, memfilter (menggunakan logika perulangan dengan `break`/`continue`), dan menghapus data agenda secara dinamis menggunakan manipulasi DOM & jQuery `.on()`.
- Desain Responsif & Interaktif: Menggunakan kombinasi Bootstrap 5 dan custom CSS bergaya Cyberpunk Purple, lengkap dengan efek animasi jQuery (`.fadeIn()`, `.fadeOut()`, `.slideToggle()`).


 🛠️ Teknologi yang Digunakan

- HTML5: Struktur dokumen dan penerapan elemen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- CSS3 & Bootstrap 5 (CDN):** Tata letak responsif (Grid & Flexbox), komponen UI, dan kustomisasi tema Cyberpunk Dark/Purple.
- JavaScript (ES6+): Variabel, tipe data, percabangan, fungsi modular, array, perulangan (`for`/`forEach` dengan `break`/`continue`), manipulasi DOM, `addEventListener()`, dan `localStorage`.
- jQuery (CDN): Selector (ID, class, tag), manipulasi konten (`.text()`, `.html()`, `.val()`), manipulasi elemen (`.append()`, `.remove()`), efek tampilan, dan event delegation (`.on()`).
- AJAX & JSON: Pengambilan data asinkron menggunakan `$.ajax()` / `$.get()` dari sumber data lokal `data/jadwal.json`.


 📂 Struktur Folder Proyek

```text
project-kalender-akademik/
├── index.html              # Halaman utama portal kalender akademik
├── kalender.html           # Halaman daftar jadwal & filter berbasis AJAX JSON
├── pengajuan.html          # Halaman formulir pengajuan & pengelolaan agenda pengguna
├── css/
│   └── style.css           # Stylesheet kustom tema Cyberpunk Purple
├── js/
│   ├── app.js              # Logika Vanilla JS, DOM, validasi form, array, & localStorage
│   └── jquery-main.js      # Logika jQuery, animasi efek, event handling, & AJAX JSON
├── data/
│   └── jadwal.json         # Sumber data jadwal akademik dalam format JSON
├── screenshots/            # Folder penyimpanan gambar dokumentasi tampilan website
│   ├── desktop-home.png
│   ├── desktop-kalender.png
│   ├── desktop-form.png
│   └── mobile-view.png
└── README.md               # Dokumentasi proyek
```


 🚀 Petunjuk Menjalankan Website

Karena proyek ini menggunakan fitur AJAX untuk membaca file lokal `data/jadwal.json`, website harus dijalankan melalui server lokal (local web server) agar tidak terblokir oleh kebijakan keamanan CORS browser:

1. Clone atau Unduh Repository:
   ```bash
   git clone https://github.com/[username-github-anda]/[nama-repository-anda].git
   ```
2. Buka Folder Proyek di Visual Studio Code.
3. Jalankan Menggunakan Live Server:
   - Pastikan ekstensi Live Server (by Ritwick Dey) sudah terpasang di VS Code.
   - Klik kanan pada file `index.html`, lalu pilih "Open with Live Server".
4. Website akan otomatis terbuka di browser melalui alamat `http://127.0.0.1:5500/index.html`.


 🌐 Tautan Publikasi & Video Tutorial

- Live Website (GitHub Pages): `[Tempel Tautan GitHub Pages Anda di sini, misal: https://username.github.io/unpam-chrono/]`
- Video Tutorial & Demonstrasi (±30 Menit): `[Tempel Tautan Google Drive / YouTube Unlisted Anda di sini]` (Pastikan akses tautan sudah diatur ke Publik / Siapa saja yang memiliki tautan dapat melihat)


 📸 Screenshot Tampilan Website

 1. Tampilan Halaman Utama (Desktop)
![Halaman Utama Desktop](screenshots/desktop-home.png)

 2. Tampilan Kalender Akademik & Filter AJAX (Desktop)
![Halaman Kalender Desktop](screenshots/desktop-kalender.png)

 3. Tampilan Formulir Pengajuan & Daftar Agenda (Desktop)
![Halaman Pengajuan Desktop](screenshots/desktop-form.png)

 4. Tampilan Responsif (Smartphone / Mobile)
![Tampilan Mobile](screenshots/mobile-view.png)



© 2026 — Dibuat oleh **[Isi Nama Anda]** (`[Isi NIM Anda]`) untuk UAS Pemrograman Web 1 Universitas Pamulang.
