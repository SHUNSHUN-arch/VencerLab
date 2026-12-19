// Menyalin file web ke folder www/ (dibaca Capacitor sebagai webDir).
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const files = ['index.html', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let missing = 0;
for (const f of files) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) {
    console.error('! File tidak ditemukan: ' + f);
    missing++;
    continue;
  }
  fs.copyFileSync(src, path.join(out, f));
  console.log('  disalin: ' + f);
}
if (missing) {
  console.error('\nBeberapa file hilang. Letakkan di root repo lalu jalankan ulang.');
  process.exit(1);
}
console.log('\nSelesai -> www/');
