# test-landing-page

Halaman login statis siap deploy ke Vercel.

## Isi repo

- `index.html` — halaman login utama
- `styles.css` — gaya tampilan
- `script.js` — validasi sederhana dan umpan balik login

## Deploy ke Vercel

1. Commit semua file ke GitHub:
   ```bash
   git add .
   git commit -m "Add static login page"
   git push origin main
   ```
2. Masuk ke https://vercel.com dan hubungkan repository GitHub.
3. Pilih project dan deploy.

> Vercel otomatis mendeteksi situs statis. Pastikan `index.html` berada di folder root repository.
