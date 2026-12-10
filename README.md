# Remotion 2D Vox Studio

Studio video edukasi untuk format 9:16 dan 16:9, dibangun dengan React dan Remotion.

## Mode render gratis (browser)
- MP4 dirender langsung di browser/perangkat menggunakan `@remotion/web-renderer`.
- Tidak memerlukan server rendering atau layanan cloud berbayar.
- Uji awal menggunakan 15 detik dan tiga adegan pertama.
- Mendukung MP4 H.264 bila browser menyediakan WebCodecs.
- Safari memerlukan versi 26 atau lebih baru; Chrome 94+ dan Firefox 130+ juga didukung.
- Untuk iPhone, buka studio di Safari. Rendering video tetap memakai memori dan kemampuan perangkat; jika gagal, coba durasi atau resolusi lebih rendah.

## Hosting gratis dengan GitHub Pages
1. Buka repository → **Settings → Pages**.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Workflow membangun dan menerbitkan studio dari branch `feature/free-browser-render`.
4. Setelah workflow berhasil, alamat studio: `https://weigadharma03-crypto.github.io/remotion-2d-vox-studio/`.

## Jalankan lokal
```bash
npm install
npm run dev
```

## Catatan
- Rendering di browser dapat membuat perangkat panas atau lambat, terutama untuk video panjang atau resolusi tinggi.
- File hasil render dibuat sebagai Blob lokal. Simpan MP4 ke perangkat setelah selesai.
- Fitur server-side rendering lama tetap tersedia pada `server.mjs`, tetapi tidak digunakan oleh mode gratis browser.
- Komposisi saat ini memakai SVG dan elemen HTML/CSS yang didukung renderer; elemen web tertentu mungkin tidak kompatibel dengan client-side rendering.


Deployment trigger: browser renderer build validated successfully.
