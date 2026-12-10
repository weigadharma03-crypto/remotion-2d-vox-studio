# Remotion 2D Vox Studio

Studio video edukasi 2D + elemen 3D, dibangun dengan React, Remotion Player, dan Remotion Renderer.

## Fitur
- Preview storyboard langsung di browser.
- Editor judul dan adegan.
- Format Shorts 9:16 (1080x1920) dan YouTube 16:9 (1920x1080).
- Render MP4 H.264 pada server cloud melalui `POST /api/render`.
- Hasil render dapat diunduh melalui tautan `/renders/<nama-file>.mp4`.

## Jalankan lokal
```bash
npm install
npx remotion browser ensure
npm run dev
```
Untuk menguji render, jalankan backend dengan `npm start`.

## Deploy cloud dengan Docker
Hubungkan repository ini ke Render sebagai **Web Service**, pilih **Docker** runtime dan region Singapore. Dockerfile menginstal FFmpeg, Chromium dependencies, dan browser Remotion. Gunakan instance minimal 2 GB RAM untuk render video; instance kecil dapat kehabisan memori pada komposisi 1080x1920.

Aplikasi menggunakan port dari environment `PORT` (default 10000).

## API
`POST /api/render` menerima JSON:
```json
{
  "title": "Judul video",
  "scenes": [{"title":"HOOK","subtitle":"Kalimat pembuka","caption":"Penjelasan adegan","visual":"IDE|PROSES|HASIL"}],
  "format": "9:16",
  "duration": 45
}
```
Respons sukses: `{ "url": "/renders/vox-<timestamp>.mp4" }`.

## Catatan operasional
- File hasil render saat ini disimpan di filesystem layanan. Pada layanan cloud tanpa persistent disk, file dapat hilang ketika instance diganti atau deploy ulang. Unduh MP4 setelah render selesai.
- Untuk penyimpanan permanen dan distribusi skala besar, integrasikan object storage (mis. S3/R2) pada tahap berikutnya.
- Jangan menaruh API key atau kredensial di source code. Simpan rahasia di environment variables layanan.
