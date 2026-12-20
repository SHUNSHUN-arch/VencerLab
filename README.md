# VencerLab — Fragrance & Batch Studio

Kalkulator formulasi parfum DIY (PWA). Fitur: takaran bibit dalam gram / mL / tetes, rasio pelarut,
konsentrasi v/v dan w/w, referensi batas IFRA, resep, tracker maserasi, dan backup data.

> **Catatan IFRA:** pengecekan batas IFRA di aplikasi ini hanyalah **alat bantu**, bukan sertifikasi.
> Aplikasi tidak membawa database batas IFRA bawaan. Batas tiap bibit adalah angka yang kamu isi sendiri
> dari sertifikat IFRA / SDS pemasok (lihat bagian *Batas IFRA* di bawah). Selalu pakai edisi terbaru.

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
├── ai-proxy/            (opsional, untuk fitur AI tanpa menyimpan kunci di HP)
│   ├── worker.js
│   └── wrangler.toml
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

## Batas IFRA

Batas IFRA ditetapkan **per bahan dan per kategori produk**, sedangkan fragrance oil jadi (blend) tidak punya
batas publik: angkanya ada di **sertifikat IFRA dari pemasok** untuk setiap produk. Karena itu aplikasi
tidak mengarang angka; kamu mengisinya sendiri.

- Pilih kategori produk (Cat 1–12 termasuk 5A–5D, 7A/7B, 10A/10B, 11A/11B) di meja Racik.
- Isi batas per bibit di **Setelan** (Cat 4 di bagian utama, kategori lain di "Batas kategori lain"),
  atau massal lewat **Setelan ▸ Impor Batas IFRA** (CSV).
- Arti nilai: kosong = belum diisi (bibit **tidak dicek**, bukan dianggap aman), `0` = tidak diizinkan,
  `100` = tanpa batas.
- CSV: kolom `name,note,sg,cat1,cat2,cat3,cat4,cat5a,…,cat12`. Nilai boleh `4,54`, `not limited`,
  `not approved`, atau `on request`. Pemisah koma, titik koma, atau tab.

Referensi resmi: IFRA Standards Library dan dokumen Guidance for the Use of IFRA Standards di ifrafragrance.org.

## Master Perfumer AI

Tombol **🧠 Tanya Master Perfumer (AI)** di meja Racik membuka chat dengan asisten peracik parfum.
Formula yang sedang dibuka (bibit, gram, pelarut, status batas input) ikut dikirim sebagai konteks,
dan saran takaran bisa diterapkan ke meja Racik dengan satu ketukan (dengan konfirmasi).

Pengaturan ada di **Setelan ▸ Master Perfumer AI**. Dua cara koneksi:

1. **Kunci API sendiri (langsung)** — paling mudah untuk pemakaian pribadi. Kunci disimpan di
   localStorage perangkat, terpisah dari data formula, dan tidak ikut backup. Jangan membagikan
   HP/APK yang sudah terisi kunci, dan jangan menaruh kunci di kode atau repo.
2. **Proxy (disarankan jika aplikasi dibagikan)** — kunci disimpan di server:
   ```bash
   cd ai-proxy
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```
   Lalu isi URL Worker di Setelan. Pastikan `ALLOWED_ORIGINS` di `wrangler.toml` memuat alamat
   situsmu dan `https://localhost` (untuk APK). Aktifkan rate limiting di Cloudflare dan pasang
   batas pengeluaran pada akun API.

Tanpa internet, semua fitur lain tetap berjalan; hanya chat AI yang butuh koneksi.

Saran AI hanyalah bantuan. Tetap lakukan uji cium, uji tempel, dan cek batas IFRA resmi dari pemasok.

## Backup data

Tab **Setelan ▸ Cadangan Data**: salin atau simpan backup JSON, dan pulihkan dari teks atau file.
Data tersimpan di localStorage perangkat, jadi buat backup sebelum menghapus cache atau memasang ulang aplikasi.
