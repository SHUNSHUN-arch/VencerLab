# VencerLab — Fragrance & Batch Studio

Kalkulator formulasi parfum DIY (PWA). Fitur: takaran bibit dalam gram / mL / tetes, rasio pelarut,
konsentrasi v/v dan w/w, referensi batas IFRA, resep, tracker maserasi, dan backup data.

> **Catatan IFRA:** pengecekan batas IFRA di aplikasi ini hanyalah **alat bantu**, bukan sertifikasi.
> Batas tiap bibit adalah angka yang kamu isi sendiri. Selalu cocokkan dengan IFRA Standards Library
> edisi terbaru atau SDS dari pemasok bahan.

## Struktur

```
├── index.html
├── manifest.json
├── sw.js
├── icon-192.png
├── icon-512.png
├── capacitor.config.json
├── package.json
├── scripts/prepare-www.js
└── README.md
```

## Jalankan sebagai web / PWA

Buka lewat server statis (service worker tidak jalan dari `file://`), misalnya:

```bash
npx serve .
```

Versi online: GitHub Pages dari branch `main`.

## Membuat APK (Capacitor)

Prasyarat: Node.js, Android Studio (sudah termasuk Android SDK & JDK).

```bash
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npm run prepare:www
npx cap add android       # sekali saja
npm run cap:sync          # setiap kali index.html berubah
npm run cap:open          # membuka Android Studio
```

Di Android Studio: **Build ▸ Build Bundle(s) / APK(s) ▸ Build APK(s)** untuk APK uji coba.
Untuk rilis, gunakan **Build ▸ Generate Signed Bundle / APK** dan simpan keystore dengan aman
(jangan di-commit).

Di dalam APK, service worker otomatis dinonaktifkan karena file sudah dibundel lokal;
pembaruan berarti membangun APK baru.

### Ikon

`icon-192.png` dan `icon-512.png` dipakai sebagai ikon `any`. Agar ikon tidak terpotong di Android
(adaptive icon), siapkan juga versi **maskable** (gambar logo di area aman ±80% tengah, latar penuh)
lalu tambahkan ke `manifest.json` dengan `"purpose": "maskable"`. Untuk APK, ikon launcher bisa
dibuat di Android Studio lewat **Image Asset**.

## Backup data

Tab **Setelan ▸ Cadangan Data**: salin atau simpan backup JSON, dan pulihkan dari teks atau file.
Data tersimpan di localStorage perangkat, jadi buat backup sebelum menghapus cache atau memasang ulang aplikasi.
