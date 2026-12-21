# 2428240136-frontend — Liga Sepak Bola (PAW II)

Proyek frontend React + Vite untuk **Kuis 2, Kuis 3, dan Tugas 4** mata kuliah **Pengembangan Aplikasi Web II (PAW II)** yang mengonsumsi RESTful API Liga Sepak Bola (Tugas 3).

- **Nama:** Nada Salsabilah
- **NPM:** `2428240136`

## Cakupan Fitur

- **Kuis 2 – Build Tools (Vite):** proyek React + Vite, struktur folder (`components/`, `pages/`, `utils/`), React Router, konfigurasi `.env` & `vite.config.js` (proxy `/api` → backend `http://localhost:3000`), serta menampilkan data pemain dari REST API.
- **Kuis 3 – Form & Validasi:** form Register (`AuthForm.jsx`) dan form Tambah/Ubah Pemain (`FormDialog.jsx` + `PlayersPage.jsx`) dengan validasi sisi klien dan state bersarang (`alamat.jalan`, `alamat.kota`), serta filter/sorting/pagination tersimpan di URL (`useSearchParams`).
- **Tugas 4 – Axios & JWT:** Axios instance dengan request & response interceptor (`src/api.js`), login + penyimpanan token JWT di `localStorage` + auto-logout saat `401`, Context API (`src/auth.jsx`), halaman wajib login `/profil` (`WajibLogin.jsx`), serta CRUD lengkap dengan hak akses hapus khusus `admin`.

## Cara Menjalankan

1. Pastikan backend API Tugas 3 berjalan di `http://localhost:3000` dengan `CORS_ORIGIN=http://localhost:5173`.
2. Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
3. Pasang dependensi dan jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
4. Buka `http://localhost:5173`.

## Akun Uji Backend

| Role | Username | Password | Hak Akses |
| --- | --- | --- | --- |
| `admin` | `admin` | `admin123` | Lihat, Tambah, Ubah, Hapus |
| `user` | `user` | `user1234` | Lihat, Tambah, Ubah (tidak bisa Hapus) |
| Tamu | *(tanpa login)* | — | Hanya Lihat data (`/players`, `/dashboard`, `/players/:id`), `/profil` dialihkan ke `/login` |
