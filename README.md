# Hunify — Frontend Sistem Hunian Sewa

Aplikasi web frontend untuk **Hunify** (Sistem Manajemen Hunian Sewa / Kost) yang dibangun menggunakan **Svelte 5** dan **Vite**. Aplikasi ini menyediakan antarmuka berbasis peran (*role-based*) untuk Pemilik (*Owner*), Pengelola (*Caretaker*), Penyewa (*Tenant*), dan Wali (*Guardian*).

## Repositori Terkait

Proyek Hunify terdiri dari dua repositori terpisah:

- **Frontend (Svelte + Vite)**: [https://github.com/Khaa2409/hunian-sewa-frontend](https://github.com/Khaa2409/hunian-sewa-frontend)
- **Backend (Node.js + Express + PostgreSQL)**: [https://github.com/Verrellaksono/hunian-sewa-backend](https://github.com/Verrellaksono/hunian-sewa-backend)

## Teknologi Utama

- **Framework**: [Svelte 5](https://svelte.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Routing**: `svelte5-router` (History API, pola URL `/role/halaman`)
- **Pembayaran**: Integrasi Midtrans Snap (dengan fallback ke `payment_url` apabila `VITE_MIDTRANS_CLIENT_KEY` tidak diatur)

## Fitur Berdasarkan Peran

1. **Owner (Pemilik)**
   - Dashboard ringkasan okupansi kamar, tiket kerusakan aktif, dan status tagihan bulan berjalan
   - Manajemen kamar & penghuni, pengguna, kontrak sewa, pengumuman, laporan kerusakan, dan laporan keuangan
2. **Caretaker (Pengelola)**
   - Dashboard operasional harian, antrean tiket komplain, dan kontrak aktif
   - Manajemen kamar & penghuni, pengguna, kontrak sewa, pengumuman, dan penanganan laporan kerusakan
3. **Tenant (Penyewa)**
   - Beranda ringkasan kontrak & tagihan aktif
   - Tagihan & pembayaran sewa (via Midtrans Snap), riwayat pembayaran, pengumuman, dan pelaporan kerusakan
4. **Guardian (Wali)**
   - Pemantauan ringkasan tagihan dan pengumuman untuk penyewa yang ditautkan
   - Pembayaran tagihan sewa atas nama penyewa

## Prasyarat

- **Node.js** (disarankan v18 / v20 atau lebih baru) dan **npm**
- **PostgreSQL** (untuk menjalankan backend)

## Cara Menjalankan Proyek (Backend + Frontend)

Agar aplikasi berjalan penuh, jalankan **backend** terlebih dahulu, lalu **frontend**.

### 1. Setup & Jalankan Backend

```bash
git clone https://github.com/Verrellaksono/hunian-sewa-backend.git
cd hunian-sewa-backend
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi konfigurasi database PostgreSQL (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`), `JWT_SECRET`, serta kredensial Midtrans bila menggunakan pembayaran Snap:

```bash
cp .env.example .env
```

Jalankan migrasi database, lalu jalankan server backend (default di `http://localhost:3000`):

```bash
npm run migrate
npm run dev
```

### 2. Setup & Jalankan Frontend

```bash
git clone https://github.com/Khaa2409/hunian-sewa-frontend.git
cd hunian-sewa-frontend
npm install
```

Salin file contoh environment dan sesuaikan konfigurasi bila diperlukan:

```bash
cp .env.example .env
```

Variabel environment yang tersedia di frontend:
- `VITE_API_BASE_URL`: Base URL backend, default `http://localhost:3000`. Biarkan default saat development karena Vite mem-proxy `/api`; untuk produksi isi URL backend atau `''` bila backend dan frontend satu origin.
- `VITE_MIDTRANS_CLIENT_KEY`: Client key Midtrans Snap (opsional; jika kosong, pembayaran dialihkan ke `payment_url`).
- `VITE_MIDTRANS_IS_PRODUCTION`: `false` untuk sandbox, `true` untuk production.

Jalankan server pengembangan frontend:

```bash
npm run dev
```

Aplikasi frontend dapat diakses di `http://localhost:5173`. Secara default Vite mem-proxy seluruh request `/api` ke `http://localhost:3000` (dikonfigurasi pada `vite.config.js`).

## Cara Menggunakan Aplikasi

1. Buka `http://localhost:5173` di browser dan login sesuai akun peran (**Owner**, **Caretaker**, **Tenant**, atau **Guardian**).
2. **Owner / Caretaker** mengelola data kamar, akun pengguna (penyewa & wali), serta membuat kontrak sewa baru pada menu **Kontrak Sewa**.
3. Saat kontrak dibuat, tagihan pertama otomatis diterbitkan dengan status kontrak `pending`.
4. **Tenant / Guardian** membuka menu **Tagihan & Pembayaran** untuk melunasi tagihan sewa. Setelah pembayaran pertama lunas, status kontrak otomatis berubah menjadi `active` dan kamar menjadi terisi.
5. **Tenant** dapat melaporkan kerusakan kamar melalui menu **Laporan Kerusakan**, yang kemudian ditindaklanjuti oleh **Caretaker** dan dipantau oleh **Owner**.

## Perintah Build & Preview Frontend

- **Build produksi**:
  ```bash
  npm run build
  ```
- **Preview hasil build**:
  ```bash
  npm run preview
  ```

### SPA fallback untuk produksi

Router memakai History API, sehingga URL seperti `/owner/dashboard` harus tetap membuka `index.html` saat diakses langsung atau di-refresh. Vite development dan preview sudah menangani ini otomatis. Di produksi, konfigurasikan server statis/CDN agar semua path yang bukan berkas statis diarahkan ke `index.html` (HTTP 200), tanpa mengunci provider tertentu. Contoh aturan:

- Nginx: `try_files $uri $uri/ /index.html;`
- Apache: `FallbackResource /index.html`
- Platform statis: aktifkan opsi SPA/history fallback atau rewrite `/*` ke `/index.html`.

Pastikan aset di `/assets/*` dan request `/api/*` tidak ikut di-rewrite.

## Struktur Direktori (`src/`)

```text
src/
├── assets/       # Aset gambar & logo Hunify
├── components/   # Komponen UI bersama (RouteView, LogoutButton, AccessDenied)
├── layouts/      # Layout utama dashboard (DashboardLayout.svelte)
├── lib/          # Utilitas routing, navigasi, Midtrans Snap, API kontrak, tipe kamar
├── pages/        # Halaman berdasarkan role (auth, owner, caretaker, tenant, guardian, public, shared)
├── services/     # Klien HTTP API (api.js), autentikasi (auth.js), manajemen token (token.js)
├── stores/       # Svelte store untuk state autentikasi pengguna (auth.js)
├── App.svelte    # Root komponen & konfigurasi router
└── main.js       # Entry point aplikasi
```
