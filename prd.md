# PRD — MenuApa (Product Requirements Document & Master Context)

================================================================================
ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL)
================================================================================

## 1. Nama Projek & Problem Statement
- **Nama Aplikasi:** **MenuApa** (*Ide Masak Setiap Hari*)
- **Masalah yang Diselesaikan:** Pengguna sering bingung menentukan menu masakan dan cara memasaknya dengan keterbatasan alat serta bahan yang tersedia di rumah. Aplikasi resep konvensional hanya menampilkan teks statis tanpa menyesuaikan isi dapur pengguna, dan antarmuka chat AI biasa terasa membosankan serta sulit diikuti sambil memasak.
- **Solusi:** Aplikasi web & PWA (*Progressive Web App*) **MenuApa** yang dipandu AI (Google Gemini), dengan tampilan visual bergaya kartu modern (mengikuti referensi desain pengguna), panduan langkah demi langkah interaktif (checklist alat/bahan, pengatur porsi otomatis, dan timer masak bawaan), serta penyimpanan riwayat agar resep bisa dimasak ulang kapan saja.

## 2. Peran Pengguna
- **Pengguna Terdaftar (User):**
  - Mendaftar akun baru (`username` + `password`) dan login secara mandiri.
  - Menggunakan fitur **Menu Apa?** (2 jalur: langsung sebut menu atau pilih alat + bahan dulu).
  - Mengatur porsi dan mengikuti panduan masak interaktif dengan timer.
  - Melihat dan membuka ulang **Riwayat** masakan.
  - Mengubah tema (Terang / Gelap), foto profil (tersimpan di Google Drive), dan pengaturan akun.

## 3. Arsitektur & Lingkungan Kerja
- **Pendekatan Arsitektur:** Modular Full-Stack Web App (Next.js App Router + TypeScript) — satu repositori terstruktur rapi antara halaman UI, komponen interaktif, dan API Route backend.
- **Frontend:** Next.js (React), CSS Variables / Tailwind CSS untuk sistem tema Terang & Gelap yang presisi sesuai referensi desain, ikon SVG vektor minimalis, serta dukungan PWA (`manifest.json`, Service Worker, ikon dari `logo MenuApa.jpeg`).
- **Backend API:** Next.js Route Handlers (`/api/*`) untuk autentikasi, komunikasi ke Gemini AI, query database, dan proxy gambar Google Drive.
- **AI Engine:** **Google Gemini API (Free Tier)** menggunakan output JSON terstruktur untuk menghasilkan resep, takaran numerik (agar bisa dikali porsi), daftar alat, dan langkah memasak berdurasi.
- **Database:** **Neon (PostgreSQL)** via `@neondatabase/serverless` / `pg` dengan pencarian, filter, dan pagination di sisi backend.
- **Penyimpanan Gambar:**
  - **Aset Bawaan (Katalog Alat & Bahan + Ilustrasi Kategori Masakan):** Disimpan di folder `public/images/` proyek agar muat instan, 100% gratis, dan tanpa batas kuota.
  - **Foto Profil & Upload Pengguna:** Disimpan ke **Google Drive** melalui Google Drive API (Service Account) dan disajikan lewat endpoint proxy `/api/drive/[fileId]` agar aman dari pemblokiran *hotlink* Google dan tidak membebani Neon.
- **Deployment:** **GitHub** (repositori kode) → **Vercel** (hosting gratis otomatis & environment variables).

## 4. Alur Kerja Aplikasi (User Flow)
1. **Autentikasi (`/login`):**
   - Pengguna baru memilih tab **Daftar**, mengisi `username` & `password`, akun tersimpan ke Neon, lalu otomatis masuk ke Dashboard.
   - Pengguna lama login dengan `username` & `password`.
2. **Dashboard (`/`):**
   - Menampilkan sapaan personal (`Hai, [username]!`), bar pencarian cepat, ringkasan metrik 3 kolom (Total Dimasak, Menu Favorit/Terakhir, Tema Aktif), kartu Hero menu rekomendasi/terakhir, dan daftar menu populer/riwayat terbaru.
3. **Menu Apa? (`/menu-apa`):**
   - Pengguna memilih salah satu dari 2 jalur:
     - **Jalur 1 — Sampaikan Mau Masak Apa:** Pengguna mengetik nama masakan (misal: *Nasi Goreng*) → AI memproses → tampil halaman **Panduan Masak Visual** (foto hidangan, kartu alat berfoto + checklist, kartu bahan berfoto + pengatur jumlah porsi otomatis, lalu langkah memasak interaktif dengan timer).
     - **Jalur 2 — Sesuaikan Alat & Bahan di Rumah:**
       1. *Langkah 1 (Pilih Alat):* Pengguna mengetuk kartu alat masak berfoto yang tersedia di rumah (Wajan, Panci, Rice Cooker, Blender, Teflon, Kukusan, dll.).
       2. *Langkah 2 (Pilih Bahan & Jumlah):* Pengguna memilih kartu bahan berfoto dan mengisi perkiraan jumlah/takaran yang ada di rumah (plus input bahan tambahan manual).
       3. *Langkah 3 (Mau Masak Apa?):* Pengguna mengetik menu yang diinginkan (atau memilih saran menu otomatis dari AI berdasarkan alat & bahan tadi) → langsung masuk ke **Panduan Masak Visual** yang sama seperti Jalur 1.
   - Saat selesai memasak, pengguna menekan **"Selesai Masak & Simpan ke Riwayat"**.
4. **Riwayat (`/riwayat`):**
   - Menampilkan daftar masakan yang pernah dibuat, diurutkan dari yang paling baru di atas (dilengkapi pencarian & pagination backend).
   - Menekan salah satu kartu riwayat akan langsung membuka kembali **Panduan Masak Visual** agar bisa dimasak ulang tanpa memanggil AI lagi.
5. **Pengaturan (`/pengaturan`):**
   - Mengganti foto profil (upload langsung ke Google Drive), mengubah **Tema Terang / Gelap**, mengganti password, serta tombol **Install Aplikasi (PWA)** jika dibuka lewat Chrome.

## 5. Desain Basis Data (Neon PostgreSQL)
*(Nama tabel dibuat bersih tanpa karakter underscore `_` sesuai standar ZettBOT)*

1. **Tabel `users`**
   | Kolom | Tipe Data | Keterangan |
   |---|---|---|
   | `id` | `SERIAL PRIMARY KEY` | ID unik pengguna |
   | `username` | `VARCHAR(50) UNIQUE NOT NULL` | Username login |
   | `passwordhash` | `TEXT NOT NULL` | Password terenkripsi (bcrypt) |
   | `avatarfileid` | `TEXT` | ID file foto profil di Google Drive (opsional) |
   | `theme` | `VARCHAR(10) DEFAULT 'light'` | Preferensi tema (`light` / `dark`) |
   | `createdat` | `TIMESTAMP DEFAULT NOW()` | Waktu pendaftaran |

2. **Tabel `recipes`**
   | Kolom | Tipe Data | Keterangan |
   |---|---|---|
   | `id` | `SERIAL PRIMARY KEY` | ID unik resep |
   | `code` | `VARCHAR(30) UNIQUE NOT NULL` | Kode unik sekuensial (`RCP-YYYYMM-XXX`) |
   | `userid` | `INTEGER REFERENCES users(id)` | Pemilik resep |
   | `title` | `VARCHAR(150) NOT NULL` | Nama masakan (misal: Nasi Goreng Kampung) |
   | `category` | `VARCHAR(50) NOT NULL` | Kategori (Makan Berat, Cemilan, Minuman) |
   | `modetype` | `VARCHAR(20) NOT NULL` | Asal jalur (`direct` / `inventory`) |
   | `servings` | `INTEGER DEFAULT 2` | Porsi standar resep |
   | `preptime` | `INTEGER DEFAULT 15` | Estimasi durasi masak (menit) |
   | `toolsjson` | `JSONB NOT NULL` | Daftar alat & referensi ikon/gambar |
   | `ingredientsjson` | `JSONB NOT NULL` | Daftar bahan, angka takaran, satuan, & gambar |
   | `stepsjson` | `JSONB NOT NULL` | Langkah masak, instruksi, & durasi timer (detik) |
   | `imagekey` | `VARCHAR(100)` | Kunci ilustrasi/foto hidangan |
   | `createdat` | `TIMESTAMP DEFAULT NOW()` | Waktu dibuat |

3. **Tabel `history`**
   | Kolom | Tipe Data | Keterangan |
   |---|---|---|
   | `id` | `SERIAL PRIMARY KEY` | ID unik riwayat |
   | `code` | `VARCHAR(30) UNIQUE NOT NULL` | Kode unik sekuensial (`HIS-YYYYMM-XXX`) |
   | `userid` | `INTEGER REFERENCES users(id)` | Pengguna yang memasak |
   | `recipeid` | `INTEGER REFERENCES recipes(id)` | Referensi ke resep |
   | `servingsused` | `INTEGER DEFAULT 2` | Porsi yang dipilih saat memasak |
   | `cookedat` | `TIMESTAMP DEFAULT NOW()` | Waktu selesai dimasak (diurutkan terbaru di atas) |

## 6. Aturan Validasi & Logika Khusus
- **Keamanan Autentikasi:** Password wajib di-hash dengan `bcryptjs`. Sesi disimpan pada HTTP-only Cookie bertanda tangan JWT (`AUTH_SECRET`). Semua endpoint data (`/api/recipes`, `/api/history`, `/api/ai/*`, `/api/user/*`) wajib memverifikasi sesi pengguna.
- **Penomoran Kode Unik Otomatis:** Kode `RCP-YYYYMM-XXX` dan `HIS-YYYYMM-XXX` dihitung di backend menggunakan `MAX` nomor urut pada periode bulan berjalan di dalam transaksi database agar aman dari duplikasi.
- **Penyesuaian Porsi Otomatis:** Setiap bahan dari AI wajib memiliki `amount` (angka) dan `unit` (satuan). Ketika pengguna mengubah jumlah porsi di layar (misal dari 2 ke 4 porsi), semua takaran dikalikan `(targetPorsi / porsiDefault)` secara instan.
- **Timer Masak Bawaan:** Jika langkah memasak memiliki durasi (misal `durationSeconds: 180`), kartu langkah menampilkan tombol **Mulai Timer (03:00)** lengkap dengan notifikasi visual/suara saat waktu habis.
- **Anti-Dummy & Caching Klien:** Seluruh daftar riwayat dan dashboard mengambil data riil dari Neon PostgreSQL. Perpindahan antar tab menggunakan cache memori klien dengan invalidasi otomatis saat ada data baru disimpan.
- **Pencarian & Pagination Backend:** Daftar riwayat dan pencarian di Dashboard diproses via query SQL `ILIKE` + `LIMIT` & `OFFSET` di backend.

## 7. Rencana Antarmuka (UI & Desain Referensi)
- **Identitas Visual (Mengikuti Desain Referensi + Logo):**
  - **Mode Terang:** Latar utama putih bersih (`#FFFFFF`), sidebar navigasi kiri hijau limau pastel (`#B8DF7B`), kartu fitur hijau limau/mint lembut (`#E4F3C8` & `#B8DF7B`), teks utama navy gelap dari logo (`#14213D`), tombol/indikator aktif tegas.
  - **Mode Gelap:** Latar utama slate gelap (`#0F1714`), sidebar hijau zaitun gelap (`#1D2D1B`), kartu permukaan gelap (`#19261D`), teks terang (`#F1F5F2`), aksen hijau limau lembut (`#A3D45E`).
  - **Tata Letak:**
    - Di **HP / PWA**: Sidebar vertikal ramping di kiri dengan avatar bulat di atas, label menu vertikal miring + indikator lengkung bertitik bulat pada tab aktif, serta tombol `⋮` di kiri bawah (plus dukungan drawer menu lengkap).
    - Di **PC / Desktop**: Sidebar kiri tetap proporsional, area konten utama melebar menggunakan grid 2–3 kolom yang rapi tanpa ruang kosong berlebihan.
    - Kartu hidangan menggunakan gaya sudut membulat besar (`rounded-3xl`) dengan ilustrasi makanan menonjol keluar dari batas kartu (*floating overhang*) seperti referensi.
- **Aset PWA & Logo:** `logo MenuApa.jpeg` dijadikan favicon, logo halaman login/pengaturan, serta ikon aplikasi PWA (`192x192` dan `512x512`) agar saat di-install via Chrome ikon di layar HP/PC sesuai logo.

## 8. Kriteria Pengujian (Checklist Verifikasi Pengguna)
- [ ] Daftar user baru dengan `username` & `password` berhasil dan langsung masuk ke Dashboard.
- [ ] Login dengan user yang sudah terdaftar berhasil dan sesi tetap aktif saat halaman di-refresh.
- [ ] Tema Terang & Gelap bisa diganti dari Pengaturan (atau tombol cepat) dan tersimpan permanen.
- [ ] Jalur 1 (*Sampaikan Mau Masak Apa*): ketik "Nasi Goreng" → muncul alat berfoto, bahan + pengatur porsi berfungsi, dan langkah masak bertimer berjalan lancar.
- [ ] Jalur 2 (*Sesuaikan Alat & Bahan*): pilih alat berfoto → pilih bahan & jumlah → tulis menu / pilih saran AI → muncul panduan masak lengkap.
- [ ] Selesai masak menyimpan data ke **Riwayat** dengan urutan terbaru paling atas; klik riwayat bisa langsung **Masak Ulang**.
- [ ] Upload foto profil di Pengaturan tersimpan ke **Google Drive** dan tampil di avatar sidebar.
- [ ] Aplikasi responsif di layar HP maupun PC, serta muncul opsi **Install App / Tambahkan ke Layar Utama** di Chrome (PWA) dengan logo MenuApa.

================================================================================
ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)
================================================================================

- **Status Arsitektur & Lingkungan Aktif:** Implementasi Full-Stack Next.js App Router selesai dan lulus verifikasi `npx tsc --noEmit` serta `npm run build` (Next.js 15.5.31). Siap deploy ke GitHub + Vercel dengan Neon PostgreSQL, Google Gemini API (`gemini-2.5-flash`), Google Drive API (avatar/upload), dan PWA.
- **Skema Kolom Database Terkini:** `users` (`id`, `username`, `passwordhash`, `avatarfileid`, `theme`, `createdat`), `recipes` (`id`, `code`, `userid`, `title`, `description`, `category`, `modetype`, `servings`, `preptime`, `toolsjson`, `ingredientsjson`, `stepsjson`, `imagekey`, `createdat`), `history` (`id`, `code`, `userid`, `recipeid`, `servingsused`, `cookedat`).
- **Logika Bisnis & Formula Hitung Berlaku:** Kalkulasi takaran dinamis `amount * (selectedServings / baseServings)`; penomoran kode `RCP-YYYYMM-XXX` & `HIS-YYYYMM-XXX` berbasis `MAX + 1` per bulan.
- **Log Pembaruan Resmi:**
  - `2026-12-19`: Penyusunan PRD awal MenuApa berdasarkan wawancara kebutuhan, analisis `logo MenuApa.jpeg`, dan referensi desain visual.
  - `2026-12-19`: Implementasi penuh seluruh fitur (Login/Daftar, Dashboard, Menu Apa 2 jalur + Panduan Interaktif + Timer, Riwayat Masak Ulang, Pengaturan + Upload Google Drive + Tema Terang/Gelap + PWA) dan verifikasi build produksi sukses.
