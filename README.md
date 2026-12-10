# Portfolio Rijal Fatkhuroziq

Website portfolio untuk editing, produksi foto dan video, serta konten media sosial. Dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, dan Motion.

## Menjalankan secara lokal

```cmd
npm install
npm run dev
```

Buka `http://localhost:3000`. Di PowerShell yang memblokir `npm.ps1`, gunakan `npm.cmd run dev`.

Sebelum membagikan perubahan, jalankan:

```cmd
npm run lint
npm run build
```

Untuk melihat hasil yang sama seperti Cloudflare Pages, jalankan `npm run preview` setelah build. Hasil statis berada di folder `out/`.

## Mengubah konten

Ubah teks dan informasi pribadi di `data/`. Jangan menaruh salinan konten di komponen.

| File | Isi |
| --- | --- |
| `data/site.ts` | Nama, profesi, lokasi, dan metadata umum |
| `data/home.ts` | Teks hero dan tautan di beranda |
| `data/about.ts` | Bio, layanan, dan alat kerja |
| `data/experience.ts` | Riwayat kerja dan organisasi |
| `data/contact.ts` | Email, Instagram, WhatsApp, dan ketersediaan |
| `data/projects.ts` | Daftar karya dan data detailnya |

Komponen tampilan berada di `components/`, sedangkan route dan metadata berada di `app/`. Aturan kerja lengkap ada di `AGENTS.md`.

## Karya video dan foto

Empat karya video saat ini memakai Cloudinary. Di `data/projects.ts`, setiap video menyimpan `cloudName` dan `publicId`; halaman detail membuat URL pemutar secara otomatis. Thumbnail kartu berasal dari frame video dan disimpan di `public/projects/`. Dukungan YouTube tetap tersedia untuk project berikutnya.

Seri foto Wisuda berisi empat gambar Cloudinary (`WISUDA1` sampai `WISUDA4`) yang disimpan sebagai JPG teroptimasi di `public/projects/`. Kartu `/projects` memperlihatkan keempatnya, sedangkan halaman detail menampilkan galeri potret. Tahun pemotretan belum diketahui dan sengaja tidak ditampilkan. Beranda menampilkan paling banyak empat project dengan `featuredOnHome: true` (saat ini tiga video dan seri Wisuda); `/projects` menampilkan semua karya.

Judul empat video saat ini disusun dari nama aset Cloudinary. Tahun, peran, dan deskripsi yang belum dikonfirmasi sengaja belum diisi dan tidak ditampilkan. Lengkapi di `data/projects.ts` ketika informasinya tersedia.

## Cloudflare Pages

Website aktif di https://rijalfatkhuroziq.com/ dan https://www.rijalfatkhuroziq.com/. Alamat `https://rjlftkhrzq.pages.dev/` tetap tersedia. Build memakai static export Next.js. Proyek Pages terhubung ke repository GitHub `Dimmas95/portfolio-rijal` dengan pengaturan:

| Pengaturan | Nilai |
| --- | --- |
| Nama proyek | `rjlftkhrzq` |
| Branch produksi | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Build environment variable (production) | `NEXT_PUBLIC_SITE_URL=https://rijalfatkhuroziq.com` |
| Build environment variable (preview) | `NEXT_PUBLIC_SITE_URL=https://rjlftkhrzq.pages.dev` |

`NEXT_PUBLIC_SITE_URL` harus tersedia **saat build** agar canonical URL, Open Graph, robots, dan sitemap menunjuk ke domain resmi. Domain utama dan `www` sudah terhubung ke Cloudflare Pages; canonical memakai alamat tanpa `www`. `public/_headers` memberi tipe PNG yang benar pada gambar metadata hasil static export.

Konfigurasi lokal sudah diuji lewat `npm run preview`. Deploy produksi pertama dibuat dari folder `out/` pada branch `main` (commit `431b1e3`).
