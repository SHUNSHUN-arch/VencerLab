# VencerLab v4.1 — DIY Fragrance Lab (PWA)

Aplikasi formulasi parfum DIY serba lengkap dalam satu file `index.html` tanpa dependensi eksternal (100% bisa jalan offline & di-package lewat PWABuilder).

## Pembaruan Utama v4.1
- **Bebas Pembatas Kepatuhan Eksternal:** Fokus murni pada kreativitas & presisi racikan harian pribadi.
- **Manajemen Komposisi & Pustaka Bahan Penuh (CRUD):** Tambah, edit, duplikat, urutkan, dan hapus bahan langsung di tabel formula maupun lewat tab **Pustaka Bahan** (lengkap dengan pencarian, filter Top/Middle/Base, ekspor/impor JSON, dan undo hapus).
- **Pemilih Konsentrasi Interaktif (Body Mist → Extrait):** Setiap level menampilkan teks info **minimal & maksimal % bibit**, **nilai ideal**, estimasi pelarut & daya tahan, lengkap dengan **slider bar bergaris zona target**, **input ketik angka langsung**, serta tombol cepat `Min / Ideal / Max`.
  - **Body Mist:** Min 1% – Max 5% (Ideal 3%)
  - **Eau de Cologne (EDC):** Min 3% – Max 7% (Ideal 5%)
  - **Eau de Toilette (EDT):** Min 5% – Max 15% (Ideal 10%)
  - **Eau de Parfum (EDP):** Min 15% – Max 20% (Ideal 18%)
  - **Extrait de Parfum:** Min 20% – Max 40% (Ideal 30%)
- **22 Tema Unik + Custom Theme Builder:** 12 tema klasik/mewah + **10 tema baru yang lebih unik** (`Y2K Chrome Liquid`, `Bioluminescent Abyss`, `Terracotta Bazaar`, `Retro Terminal '84`, `Kyoto Bamboo Ink`, `Electric Matcha Soda`, `Blood Orange Sunset`, `Alchemical Brass`, `Crystal Quartz Aurora`, `Volcanic Obsidian`).
- **5 Kalkulator Laboratorium:** Formula Utama (sinkron 3 arah `0.01 g / mL / tetes`, tombol `+/−` tahan-tekan, Mode Timbang Kumulatif/Tare), Kalkulator Dilusi, Konversi Unit, Biaya & HPP, dan Rasio Piramida Aroma.
- **Pelacak Batch Maserasi, Resep Tersimpan & Linked Formulations, Mode Hide (Privasi), serta 8 Bahasa** (`ID`, `EN`, `FR`, `ES`, `AR` RTL, `JA`, `KO`, `ZH`).

## Cara Deploy ke GitHub Pages & APK (PWABuilder)
1. Ekstrak seluruh isi folder ini ke repositori `SHUNSHUN-arch/VencerLab`.
2. Pastikan `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `screenshot-wide.png`, dan `screenshot-mobile.png` berada di root branch utama.
3. Aktifkan **Settings → Pages → Deploy from branch (`main` / `root`)**.
4. URL aktif: `https://shunshun-arch.github.io/VencerLab/` — siap diinstal langsung dari browser atau dibungkus menjadi APK Android lewat PWABuilder.

© VencerLab — Dibuat untuk formulasi parfum independen.
