# VencerLab — Perfume Formulation Studio

Aplikasi racikan parfum DIY (PWA, bisa dipasang di HP dan jalan offline). Tanpa akun, tanpa server:
semua data tersimpan di perangkat.

## Fitur

- **Takaran sederhana:** tiap bahan punya tiga kolom yang saling terhubung: **gram, ml, tetes**.
  Isi salah satu, dua lainnya terhitung otomatis dari kepadatan bahan dan tetes per ml.
- **Kelas konsentrasi:** EDT 5–15%, EDP 15–20%, Extrait / Parfum 20–40%, lengkap dengan tombol preset
  dan penanda posisi pada bar. Hitung berdasarkan **volume** atau **berat**.
- **Skala ke target:** satu ketukan untuk menyamakan konsentrasi dengan target pada volume botol.
- **Hasil lengkap:** total bibit (g/ml/tetes), pelarut (alkohol/DPG/air), isi akhir, dan komposisi Top/Middle/Base.
- **Notes aroma:** tambah banyak notes (mis. bergamot, mawar, vanila) dan pilih layer **Top / Middle / Base**.
- **Catatan:** catatan per bahan dan catatan formula.
- **Simpan formula:** simpan, perbarui, simpan sebagai baru, buka, duplikat, salin resep, hapus.
- **Daftar bahan:** kelola bahan (layer, kepadatan, tetes/ml, catatan) di tab Bahan.
- **Pengingat maserasi:** isi tanggal dibuat dan lama maserasi (minggu).
- **Cadangan:** salin/simpan file backup JSON dan pulihkan kapan saja.
- **Master Perfumer (opsional):** analisis dan penyeimbangan **offline** tanpa internet, plus chat AI online
  untuk tukar pikiran (lihat di bawah).

Data dari VencerLab versi lama (formula, bahan, resep, batch) otomatis dipindahkan saat pertama dibuka.
Fitur IFRA sudah dihapus.

## Struktur

```
├── index.html            (seluruh aplikasi)
├── manifest.json
├── sw.js
├── icon-192.png          (taruh sendiri)
├── icon-512.png          (taruh sendiri)
├── capacitor.config.json (untuk membuat APK)
├── package.json
├── scripts/prepare-www.js
├── ai-proxy/             (opsional)
│   ├── worker.js
│   └── wrangler.toml
└── README.md
```

## Jalankan sebagai web / PWA

Buka lewat server statis (service worker tidak jalan dari `file://`), misalnya `npx serve .`.
Untuk GitHub Pages cukup unggah `index.html`, `sw.js`, `manifest.json`, dan dua ikon.

## Master Perfumer (opsional)

Buka lewat tombol **🧠 Diskusi** di tab Racik.

**Offline (tanpa internet dan tanpa kunci)**
- **🧪 Analisis:** keseimbangan Top/Middle/Base, dominasi bahan, takaran terlalu kecil, pelarut, notes yang tercatat, bahan dari daftarmu yang bisa melengkapi, dan langkah berikutnya.
- **⚖️ Seimbangkan:** menghitung takaran baru menuju pola klasik Top 25 / Middle 35 / Base 40 (bergerak sebagian, total bibit dijaga) dan bisa langsung diterapkan.

Keduanya berbasis aturan umum, bukan penilaian aroma. Validasi dengan uji cium.

**Chat AI online (opsional, Setelan ▸ Master Perfumer AI)**
1. **Anthropic, kunci API sendiri** — kunci tersimpan di perangkat dan tidak ikut backup.
2. **Penyedia lain / model lokal (format OpenAI)** — Groq, OpenRouter, Google Gemini (mode OpenAI), Ollama, atau alamat sendiri.
   Kunci hanya dikirim ke penyedia yang dipilih. Kuota gratis dan nama model berubah-ubah, cek di situs penyedia.
3. **Proxy (Anthropic)** — kunci disimpan di server (contoh Cloudflare Worker di `ai-proxy/`):
   ```bash
   cd ai-proxy
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```
   Pastikan `ALLOWED_ORIGINS` di `wrangler.toml` memuat alamat situsmu dan `https://localhost` (untuk APK).

Saat chat online dipakai, data formula yang tampil dikirim ke penyedia yang kamu pilih. Jangan menaruh kunci
di kode atau repo, dan jangan membagikan HP/APK yang sudah terisi kunci.
Aplikasi ini **tidak memeriksa batas IFRA atau regulasi**; cek batas pemakaian tiap bahan dari SDS/sertifikat
pemasok dan lakukan uji tempel sebelum dipakai ke kulit.

## Membuat APK (Capacitor)

Prasyarat: Node.js dan Android Studio.

```bash
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npm run prepare:www
npx cap add android       # sekali saja
npm run cap:sync          # setiap kali index.html berubah
npm run cap:open          # membuka Android Studio
```

Di Android Studio: **Build ▸ Build Bundle(s) / APK(s) ▸ Build APK(s)**. Untuk rilis gunakan
**Generate Signed Bundle / APK** dan simpan keystore dengan aman (jangan di-commit).
Di dalam APK service worker dinonaktifkan karena file sudah dibundel lokal.

`icon-192.png` dan `icon-512.png` dipakai sebagai ikon `any`. Untuk ikon maskable (tidak terpotong di Android)
siapkan versi dengan area aman ±80% dan tambahkan ke `manifest.json` dengan `"purpose": "maskable"`.
