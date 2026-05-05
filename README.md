# Roestica Restaurant Modernization

Projek website ini dibangun menggunakan **React + Vite** untuk performa maksimal dan UI yang modern.

## Cara Menjalankan Projek (Untuk Client)

Ikuti langkah-langkah berikut agar projek dapat berjalan dengan lancar di komputer Anda:

### 1. Prasyarat (Prerequisites)
Pastikan Anda sudah menginstal **Node.js** di komputer Anda.
- Jika belum, download dan instal versi **LTS** dari [nodejs.org](https://nodejs.org/).
- Untuk mengecek, buka Terminal/Command Prompt dan ketik: `node -v`

### 2. Ekstrak File
- Ekstrak file ZIP yang Anda terima ke dalam sebuah folder (contoh: `D:/Roestica-Project`).

### 3. Instal Dependencies
- Buka folder hasil ekstrak di **Terminal** atau **Command Prompt**.
- Jalankan perintah berikut untuk mengunduh semua library yang dibutuhkan:
  ```bash
  npm install
  ```
  *(Tunggu hingga proses selesai. Pastikan Anda terhubung ke internet.)*

### 4. Menjalankan Website (Mode Pengembangan)
- Setelah instalasi selesai, jalankan website dengan perintah:
  ```bash
  npm run dev
  ```
- Terminal akan memberikan link (biasanya `http://localhost:5173`).
- Buka link tersebut di browser Anda (Chrome/Edge/Safari).

---

## Cara Membuat Build Produksi (Opsional)
Jika Anda ingin menyiapkan website untuk diupload ke hosting/server:
1. Jalankan perintah: `npm run build`
2. Folder `dist` akan muncul. Isi dari folder `dist` inilah yang diupload ke server.

## Catatan Penting:
- Jangan menghapus file `package.json` atau folder `src`.
- Jika Anda melihat error terkait "Command not found", pastikan instalasi Node.js Anda sudah benar.
- Website ini sudah dikonfigurasi untuk **Vercel** melalui file `vercel.json`.

---
*Dibuat dengan ❤️ untuk Roestica Restaurant*
