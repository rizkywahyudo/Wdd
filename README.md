# Silk Seal Letter — Web Undangan Pernikahan Digital

Template undangan pernikahan digital bergaya **amplop surat sutra dengan segel lilin (wax seal)** yang responsif (mobile-first) dan siap langsung di-hosting.

## Struktur Folder
- `index.html` — Struktur utama halaman undangan (sampul amplop, hero, ayat, mempelai, acara, kisah cinta, galeri, amplop digital, RSVP).
- `css/style.css` — Styling tema Silk Seal Letter + variabel warna (`:root`) yang mudah diganti.
- `js/config.js` — Pengaturan cepat nama pengantin, tanggal, foto, link kalender, dan musik latar.
- `js/main.js` — Interaksi buka segel lilin, countdown, baca nama tamu via URL, salin rekening, galeri lightbox, dan buku tamu.
- `assets/` — Taruh foto prewedding (`hero.jpg`, `bride.jpg`, `groom.jpg`) dan musik MP3 (`wedding-song.mp3`) di folder ini.

## Cara Mengganti Nama Tamu di Link
Tambahkan parameter `?to=Nama+Tamu` di akhir URL, contohnya:
`https://domain-anda.com/?to=Budi+Santoso+dan+Partner`

## Cara Mengganti Warna Tema
Buka `css/style.css` lalu ubah variabel warna di bagian `:root` (sudah tersedia contoh palet Burgundy, Sage, Dusty Blue, dan Terracotta).

## Cara Online-kan Gratis
1. Ekstrak file ZIP ini.
2. Upload folder ke **Netlify Drop** (`app.netlify.com/drop`), **Vercel**, atau **GitHub Pages**.
