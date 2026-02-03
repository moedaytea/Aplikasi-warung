# WaruAda - Sistem Manajemen Warung Modern 2026

WaruAda adalah aplikasi manajemen Point of Sales (POS) dan Inventori yang dirancang khusus untuk pemilik warung kecil hingga menengah. Dengan desain "Indigo Premium Modern", aplikasi ini menawarkan pengalaman pengguna yang sangat halus, responsif, dan fungsional.

## ✨ Fitur Utama

- **Dashboard Real-time**: Visualisasi ringkasan bisnis harian dengan grafik performa.
- **Manajemen Inventori & Barcode**:
  - Scanning barcode menggunakan kamera browser.
  - Tracking stok otomatis dengan peringatan stok rendah.
  - Manajemen SKU dan Kategori barang.
- **Sistem Transaksi**: Pencatatan Pemasukan dan Pengeluaran yang cepat dan mudah.
- **Laporan Analitik**:
  - Laporan keuangan Harian dan Bulanan.
  - Visualisasi grafik interaktif (Income vs Expense).
  - Peringkat barang terlaris.
  - **Ekspor PDF**: Unduh laporan keuangan dalam format PDF profesional.
- **Keamanan**:
  - Autentikasi User (Login/Register) dengan JWT.
  - Password hashing menggunakan bcrypt.
  - Proteksi Middleware pada route sensitif.
- **Mode Premium**: UI eksklusif dengan efek glassmorphism dan animasi halus.

## 🚀 Teknologi yang Digunakan

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: MySQL (MariaDB via XAMPP)
- **Styling**: Vanilla CSS + Tailwind CSS utilities
- **Grafik**: [Recharts](https://recharts.org/)
- **Scanner Barcode**: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- **Dokumen PDF**: [jsPDF](https://github.com/parallax/jsPDF) + [jsPDF-AutoTable](https://github.com/simonbengtsson/jspdf-autotable)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🛠️ Instalasi & Persiapan

### 1. Prasyarat
- Node.js versi terbaru.
- XAMPP (untuk database MySQL).

### 2. Setup Database
1. Buka XAMPP Control Panel dan jalankan **Apache** & **MySQL**.
2. Buat database baru bernama `warung_db` di phpMyAdmin.
3. Jalankan perintah berikut untuk menginisialisasi skema database:
   ```bash
   node run-schema.js
   ```

### 3. Instalasi Aplikasi
1. Clone repository atau download source code.
2. Install dependensi:
   ```bash
   npm install
   ```

### 4. Menjalankan Aplikasi
Jalankan server pengembangan:
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 5. Data Simulasi (Seed)
Untuk mengisi aplikasi dengan data contoh (termasuk barcode simulasi), buka URL berikut setelah server berjalan:
`POST http://localhost:3000/api/seed` (atau klik tombol Simulasi jika tersedia di UI).

## 📄 Struktur Folder
- `/src/app`: Route aplikasi (Next.js App Router).
- `/src/components`: Komponen UI reusable (Card, Sidebar, dsb).
- `/src/lib`: Konfigurasi database, autentikasi, dan helper utility.
- `/database`: Script SQL dan script inisialisasi skema.

---
Dikembangkan dengan ❤️ oleh Tim Antigravity.
