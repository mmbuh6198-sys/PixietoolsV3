PIXIETOOLS — UPDATE KATALOG BERDASARKAN SCREENSHOT

Upload index.html, style.css, app.js, firebase-config.js ke root repository GitHub Pages.

Fitur lokal yang sudah dibuat:
- Hitung kata
- Huruf besar kecil
- Buat QR
- Gambar ke QR (membuat QR dari URL gambar)
- Pencarian GitHub/repo/npm/YouTube dan beberapa katalog melalui tautan pencarian

Katalog lainnya sudah ditampilkan sebagai kartu/halaman, tetapi belum aktif karena
memerlukan API resmi, layanan backend, atau pemrosesan media. Ini termasuk edit foto,
unduhan lintas platform, pencarian katalog, cuaca, kurs, jadwal salat, dan cek ID game.

VIP:
- Semua 10 item VIP dari screenshot ditampilkan.
- Item yang memerlukan integrasi masih berstatus belum aktif.
- "Token Netflix" tidak menyediakan token akun atau akses tidak sah.
- "Bypass tautan" tidak akan melewati pembatasan akses atau keamanan.

Email sementara ditampilkan sebagai kartu dengan label Dibatasi, mengikuti screenshot.

FIREBASE:
1. Firebase Console > project pixietools-975d7 > Project settings > Your apps.
2. Salin konfigurasi Web ke firebase-config.js.
3. Authentication > Sign-in method > aktifkan Google.
4. Firestore Database > buat database > Rules > tempel firestore.rules > Publish.
5. Authentication > Settings > Authorized domains > tambahkan username.github.io.

Jangan pernah menaruh service-account private key di website. Jangan bagikan rahasia akun.
