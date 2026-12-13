# 🌐 UNPAM CHRONO — Website Informasi Kalender Akademik (Semester Gasal 2026/2027)

Proyek Ujian Akhir Semester (UAS) Mata Kuliah **Pemrograman Web 1**  
Program Studi Sistem Informasi S-1 — Universitas Pamulang (Kampus Serang)


## 👤 Identitas Mahasiswa

| Keterangan | Detail |
| :--- | :--- |
| **Nama Lengkap** | Luthi Abel Taftian |
| **NIM** | `[241091700315]` |
| **Nomor Absensi** | `18` |
| **Tema Proyek** | Website Informasi Kalender Akademik |
| **Mata Kuliah / Kelas** | Pemrograman Web 1 / `[05SISE003]` |
| **Dosen Pengampu** | `[Eka Ramadhani Putra]` |



## 📝 Deskripsi & Tujuan Proyek

**UNPAM CHRONO** adalah aplikasi web interaktif bertema *Cyberpunk Futuristic UI* yang dirancang untuk menyajikan informasi **Kalender Akademik Resmi Universitas Pamulang (Semester Gasal Tahun Akademik 2026/2027)** secara digital, terstruktur, responsif, dan dinamis. Website ini mengadaptasi tata letak kalender bulanan (September 2026 – Februari 2027) lengkap dengan penanda warna kategori agenda dan daftar rincian kegiatan akademik.

### Tujuan Pengembangan:
1. Menyediakan pusat informasi kalender akademik Semester Gasal 2026/2027 yang mudah diakses melalui perangkat desktop maupun smartphone.
2. Menerapkan seluruh materi pemrograman web sisi klien (*client-side*) meliputi HTML5 semantik, CSS3 responsif, JavaScript (DOM, Array, Perulangan, `localStorage`), jQuery, dan AJAX JSON.
3. Memberikan fitur interaktif berupa visualisasi grid kalender bulanan dengan *highlight* warna kategori, pemfilteran agenda secara *real-time*, serta simulasi pengajuan dan pengelolaan agenda tambahan oleh pengguna.



## ✨ Daftar Fitur Utama

* **Halaman Utama (`index.html`):**
  Menampilkan identitas portal, ringkasan sorotan agenda akademik terdekat, informasi legenda kategori kalender, serta navigasi konsisten antar-halaman.
* **Kalender Akademik Interaktif (`kalender.html`):**
  * **Grid Kalender Bulanan (Sept 2026 – Feb 2027):** Menampilkan susunan kalender per bulan (`MIN. SEN. SEL. RAB. KAM. JUM. SAB.`) dengan penanda warna (*highlight*) sesuai kategori (*PMB, Pembayaran & Registrasi, Awal Perkuliahan, UTS/UAS, Tugas Dosen,* dan *Hari Libur*).
  * **Pemuatan Data via AJAX JSON:** Mengambil seluruh rincian agenda akademik dari file `data/jadwal.json` tanpa memuat ulang halaman (*reload*).
  * **Filter Kategori & Pencarian Langsung (*Live Search*):** Memungkinkan pengguna menyaring daftar agenda dan sorotan kalender berdasarkan kategori maupun kata kunci kegiatan.
* **Pengajuan & Pengelolaan Agenda (`pengajuan.html`):**
  * Formulir pengajuan agenda baru dengan **validasi input ketat** (pengecekan kolom wajib bertanda `*`, validasi format email dengan Regex, dan validasi nomor telepon/WhatsApp).
  * Penyimpanan data menggunakan **Array** dan **`localStorage`** agar data tetap tersimpan pada browser meskipun halaman dimuat ulang.
  * Fitur menampilkan, memfilter (dengan logika perulangan `break`/`continue`), dan menghapus data agenda secara dinamis menggunakan manipulasi DOM & jQuery `.on()`.
* **Desain Responsif & Interaktif:**
  Menggunakan kombinasi **Bootstrap 5** dan custom CSS bergaya *Cyberpunk Dark/Purple*, dilengkapi efek animasi jQuery (`.fadeIn()`, `.fadeOut()`, `.slideToggle()`).



## 🛠️ Teknologi yang Digunakan

* **HTML5:** Struktur dokumen dan penerapan elemen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
* **CSS3 & Bootstrap 5 (CDN):** Tata letak responsif (*Grid & Flexbox*), komponen UI, grid mini-kalender bulanan, dan kustomisasi tema *Cyberpunk Purple*.
* **JavaScript (ES6+):** Variabel, tipe data, percabangan, fungsi modular, array, perulangan (`for`/`forEach` dengan `break`/`continue`), manipulasi DOM, `addEventListener()`, dan `localStorage`.
* **jQuery (CDN):** Selector (ID, class, tag), manipulasi konten (`.text()`, `.html()`, `.val()`), manipulasi elemen (`.append()`, `.remove()`), efek tampilan, dan *event delegation* (`.on()`).
* **AJAX & JSON:** Pengambilan data asinkron menggunakan `$.ajax()` / `$.get()` dari sumber data lokal `data/jadwal.json`.



## 📂 Struktur Folder Proyek

```text
pemweb1-kalender-akademik/
├── index.html              # Halaman utama portal kalender akademik
├── kalender.html           # Halaman kalender bulanan (Sept 2026 - Feb 2027) & daftar agenda via AJAX
├── pengajuan.html          # Halaman formulir pengajuan & pengelolaan agenda pengguna
├── css/
│   └── style.css           # Stylesheet kustom tema Cyberpunk Purple & grid mini-kalender
├── js/
│   ├── app.js              # Logika Vanilla JS, render kalender, validasi form, array, & localStorage
│   └── jquery-main.js      # Logika jQuery, animasi efek, filter/search, & AJAX JSON
├── data/
│   └── jadwal.json         # Sumber data Kalender Akademik Gasal 2026/2027 dalam format JSON
├── screenshots/            # Folder penyimpanan gambar dokumentasi tampilan website
│   ├── desktop-home.png
│   ├── desktop-kalender.png
│   ├── desktop-form.png
│   └── mobile-view.png
└── README.md               # Dokumentasi proyek
```



## 🚀 Petunjuk Menjalankan Website

Proyek ini dapat dijalankan secara langsung melalui tautan **GitHub Pages** atau secara lokal di komputer menggunakan web server (seperti ekstensi **Live Server** di VS Code) agar pemanggilan file `data/jadwal.json` melalui AJAX berjalan tanpa hambatan CORS:

1. **Clone atau Unduh Repository:**
   ```bash
   git clone https://github.com/AbelTaftian18/pemweb1-kalender-akademik.git
   ```
2. **Buka Folder Proyek di Visual Studio Code.**
3. **Jalankan Menggunakan Live Server:**
   * Klik kanan pada file `index.html`, lalu pilih **"Open with Live Server"**.
   * Website akan otomatis terbuka di browser melalui alamat `http://127.0.0.1:5500/index.html`.



## 🌐 Tautan Publikasi & Video Tutorial

* **Live Website (GitHub Pages):** <https://abeltaftian18.github.io/pemweb1-kalender-akademik/>
* **Repository GitHub:** <https://github.com/AbelTaftian18/pemweb1-kalender-akademik>
* **Video Tutorial & Demonstrasi:** `https://drive.google.com/drive/folders/1jcSnqTOTfdd-707xT663TqKCSn574FRO?usp=drive_link` 



## 📸 Screenshot Tampilan Website

### 1. Tampilan Halaman Utama (Desktop)
![Halaman Utama](screenshots/desktop-home.png)

### 2. Tampilan Kalender Akademik Gasal 2026/2027 & Filter AJAX (Desktop)
![Halaman Kalender](screenshots/desktop-kalender.png)

### 3. Tampilan Formulir Pengajuan & Daftar Agenda (Desktop)
![Halaman Formulir](screenshots/desktop-form.png)

### 4. Tampilan Responsif (Mobile / Smartphone View)
![Tampilan Mobile](screenshots/mobile-view.png)
