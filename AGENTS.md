# AGENTS.md — Portfolio Rijal

> Dokumen ini adalah konteks kerja utama untuk AI coding agent yang melanjutkan pengembangan project ini.
> Baca file ini sebelum melakukan perubahan apa pun.

## 1. Tujuan Project

Project ini adalah website portfolio custom frontend untuk **Rijal Fatkhuroziq** dengan fokus profesi:

- Editor
- Videographer
- Photographer
- Konten media sosial
- Visual storytelling

Website awalnya direferensikan dari desain portfolio Framer, tetapi implementasi sekarang dibuat sebagai custom frontend agar lebih fleksibel, ringan, mudah dikembangkan, dan tidak bergantung pada kredit Framer.

Target akhir:

- portfolio profesional
- responsive
- animasi editorial/cinematic yang halus
- mudah mengubah konten
- siap deploy melalui GitHub + Cloudflare
- nantinya memakai custom domain `.com`

---

## 2. Tech Stack

Gunakan stack yang sudah ada. Jangan mengganti framework/library utama tanpa alasan kuat.

- Next.js App Router
- Next.js 16.x
- React
- TypeScript
- Tailwind CSS
- Motion (`motion/react`)
- Next Image
- Cloudinary Video Player untuk video saat ini
- YouTube embed menggunakan `youtube-nocookie.com` sebagai opsi tambahan

Development environment utama:

- Windows
- VS Code
- npm
- Command Prompt / terminal VS Code

---

## 3. Prinsip Arsitektur

Project menggunakan pemisahan:

```text
CONTENT / DATA
      ↓
data/*.ts
      ↓
COMPONENT / UI
      ↓
components/*.tsx
      ↓
ROUTES
      ↓
app/
```

### Aturan utama

**Konten pengguna tidak boleh ditulis langsung di component jika bisa diletakkan di `data/`.**

Folder `data/` bertindak sebagai **content layer / local CMS**.

Folder `components/` menangani:

- layout
- responsive behavior
- animation
- interaction
- rendering
- navigation behavior

Folder `app/` menangani:

- routes
- page wrappers
- metadata
- dynamic routing
- sitemap / robots / Open Graph

---

## 4. Struktur Content Layer

Content utama berada di:

```text
data/
├── site.ts
├── home.ts
├── about.ts
├── experience.ts
├── projects-page.ts
├── projects.ts
├── project-detail.ts
├── contact.ts
└── navigation.ts
```

### `data/site.ts`

Pusat identitas website:

- nama
- initials/logo teks
- profesi
- lokasi
- tahun
- URL website
- SEO global
- keywords

Komponen jangan menulis ulang identitas jika sudah tersedia melalui `siteConfig`.

---

### `data/home.ts`

Isi homepage:

- PORTO / FOLIO
- hero description
- Selected Visuals labels
- View All Projects label

---

### `data/about.ts`

Isi halaman About:

- SEO
- hero
- bio / Who I Am
- profile visual caption
- services
- approach
- CTA

---

### `data/experience.ts`

Isi halaman Experience:

- SEO
- hero
- intro
- riwayat pengalaman
- services/skills tiap pengalaman
- philosophy
- CTA

---

### `data/projects-page.ts`

Isi umum halaman `/projects`:

- SEO
- hero
- intro
- CTA

Data project individual **jangan diletakkan di file ini**.

---

### `data/projects.ts`

Ini adalah sumber utama semua project.

Struktur project saat ini:

```ts
export type ProjectVideo =
  | { provider: "cloudinary"; cloudName: string; publicId: string }
  | { provider: "youtube"; id: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  mediaType: "video" | "photo";
  featuredOnHome: boolean;
  year?: string;
  role?: string;
  description?: string;
  video?: ProjectVideo;
  photos?: { src: string; alt: string; position?: string }[];
  thumbnail: string;
};
```

Contoh:

```ts
{
  slug: "company-profile-abc",
  title: "Company Profile ABC",
  category: "Commercial",
  mediaType: "video",
  featuredOnHome: true,
  year: "2026",
  role: "Editor / Videographer",
  description: "Deskripsi project...",
  video: { provider: "cloudinary", cloudName: "NAMA_CLOUD", publicId: "ID_VIDEO" },
  thumbnail: "/projects/company-profile-abc.jpg",
}
```

### Nomor project

Nomor project sedang/refactor agar **tidak disimpan manual** di data.

Nomor harus berasal dari urutan array:

```text
index 0 → 01
index 1 → 02
index 2 → 03
...
```

Helper yang dituju:

```text
lib/projectNumber.ts
```

dengan named export:

```ts
export function getProjectNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}
```

Import yang benar:

```ts
import { getProjectNumber } from "@/lib/projectNumber";
```

JANGAN gunakan:

```ts
import getProjectNumber from "@/lib/getProjectNumber";
```

---

### `data/project-detail.ts`

Teks UI umum detail project:

- All Projects
- Role
- Category
- Year
- About Project
- Video belum tersedia
- Previous Project
- Next Project

Data project individual tetap berasal dari `data/projects.ts`.

---

### `data/contact.ts`

Isi halaman Contact:

- SEO
- hero
- intro
- email
- Instagram
- WhatsApp
- availability
- status
- information

---

### `data/navigation.ts`

Menu website:

- Portfolio
- About
- Experience
- Projects
- Contact

Menu boleh ditambah, dikurangi, atau diurutkan melalui file ini.

---

## 5. Struktur Routes

Target/current route structure:

```text
app/
├── page.tsx
├── about/page.tsx
├── experience/page.tsx
├── projects/page.tsx
├── projects/work/[slug]/page.tsx
├── contact/page.tsx
├── layout.tsx
├── icon.tsx
├── opengraph-image.tsx
├── twitter-image.tsx
├── robots.ts
├── sitemap.ts
└── globals.css
```

Dynamic project route:

```text
/projects/work/[slug]
```

Project route dibuat dari `data/projects.ts` menggunakan `generateStaticParams()`.

`dynamicParams = false`.

Pada Next.js versi project ini, `params` diperlakukan sebagai Promise:

```ts
type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};
```

---

## 6. Project Add / Remove / Reorder

Target behavior:

### Tambah project

Tambahkan object di `data/projects.ts`.

Hasil yang harus ikut menyesuaikan otomatis:

- Home / Selected Visuals
- `/projects`
- detail route project
- Previous / Next
- sitemap
- metadata project
- project numbering

### Hapus project

Menghapus object dari `projects.ts` harus otomatis:

- menghilangkan card
- menghilangkan route hasil build
- memperbarui numbering
- memperbarui sitemap
- memperbarui Previous / Next

### Reorder project

Posisi project di array menentukan urutan dan nomor tampil.

### Hanya 1 project

Previous / Next sebaiknya tidak ditampilkan.

### 0 project

Komponen yang membaca project harus gagal secara aman dan tidak mengakses `projects[0]` tanpa guard.

---

## 7. Layout Project Grid

Empat project pertama menggunakan pola editorial/asimetris khusus pada desktop.

Contoh classes:

```ts
const layoutClasses = [
  "md:col-span-2 lg:col-span-8",
  "md:col-span-1 lg:col-span-5 lg:col-start-8 lg:mt-28",
  "md:col-span-1 lg:col-span-5 lg:col-start-1",
  "md:col-span-2 lg:col-span-7 lg:col-start-6 lg:mt-16",
];
```

Project ke-5 dst harus tetap tampil otomatis.

Saat menghitung layout dinamis, jika variabel akan direassign, deklarasikan dengan `let`, bukan `const`.

Contoh benar:

```ts
let layoutClass = layoutClasses[index];
```

---

## 8. Components Penting

Target/current components:

```text
components/
├── Navbar.tsx
├── Hero.tsx
├── SelectedVisuals.tsx
├── AboutContent.tsx
├── ExperienceContent.tsx
├── ProjectsContent.tsx
├── ProjectDetail.tsx
├── ContactContent.tsx
├── PageTransitionProvider.tsx
├── TransitionLink.tsx
├── VisualPolish.tsx
└── Parallax.tsx
```

### Navbar

- desktop navigation
- mobile fullscreen menu
- menu data dari `data/navigation.ts`
- site identity dari `data/site.ts`
- menggunakan `TransitionLink`

Jangan memakai effect berikut hanya untuk menutup menu setelah pathname berubah:

```ts
useEffect(() => {
  setMenuOpen(false);
}, [pathname]);
```

React/ESLint versi project dapat menganggap synchronous setState dalam effect bermasalah.

Mobile menu link sudah menutup menu lewat `onClick`.

`usePathname()` tetap diperlukan untuk active state.

---

### Hero

Konten dari:

```text
data/home.ts
data/site.ts
```

---

### SelectedVisuals

Konten section dari `data/home.ts`.

Project dari `data/projects.ts`. Beranda hanya menampilkan paling banyak empat project dengan `featuredOnHome: true`; halaman `/projects` tetap menampilkan semuanya.

Desktop:

- hover project
- sticky image preview

Mobile/tablet:

- list tanpa hover preview desktop

Guard jika project kosong.

---

### AboutContent

Konten dari:

```text
data/about.ts
data/site.ts
```

Profile image saat ini dapat masih berupa placeholder.

Parallax hanya halus.

---

### ExperienceContent

Konten dari:

```text
data/experience.ts
data/site.ts
```

Jangan membuat array pengalaman kedua di component.

---

### ProjectsContent

Konten umum:

```text
data/projects-page.ts
```

Data project:

```text
data/projects.ts
```

Nomor project:

```text
lib/projectNumber.ts
```

---

### ContactContent

File ini WAJIB berada di:

```text
components/ContactContent.tsx
```

Import route yang benar:

```ts
import ContactContent from "@/components/ContactContent";
```

Jika muncul:

```text
Cannot find module '@/components/ContactContent'
```

cek dahulu apakah file benar-benar ada dan nama/casing tepat.

Jangan mengubah import menjadi path lain hanya untuk menutupi file yang hilang.

---

### ProjectDetail

Template yang digunakan semua detail project.

Menerima data:

```ts
project
projectIndex
previousProject
nextProject
showProjectNavigation
```

Project content berasal dari `data/projects.ts`.

UI labels berasal dari `data/project-detail.ts`.

Site identity berasal dari `data/site.ts`.

Nomor project dihitung via `getProjectNumber(projectIndex)`.

Project foto dapat menyimpan beberapa gambar di `photos`. Halaman detail menampilkan semuanya dalam galeri potret. `year` boleh dikosongkan sampai tahun pemotretan diketahui.

---

## 9. Page Transition

Project memiliki global page transition.

Komponen:

```text
components/PageTransitionProvider.tsx
components/TransitionLink.tsx
```

Target behavior:

1. klik internal link
2. transition overlay menutup halaman
3. router berpindah
4. halaman baru tampil
5. transition overlay membuka

Warna overlay:

```text
#f2f2ed
```

Jangan membuat page navigation terasa instant tanpa animasi.

### Penting

`app/template.tsx` sebelumnya pernah digunakan tetapi sebaiknya **tidak ada** jika global transition provider aktif, karena dapat menyebabkan double animation.

---

## 10. Visual Polish

Komponen:

```text
components/VisualPolish.tsx
components/Parallax.tsx
```

Efek yang direncanakan/digunakan:

- subtle grain/noise
- desktop custom cursor
- VIEW cursor di project
- subtle parallax
- reduced motion support

Custom cursor hanya untuk:

```css
(hover: hover) and (pointer: fine)
```

Jangan memaksakan cursor custom pada touchscreen.

Project links dapat memakai:

```tsx
data-cursor="view"
```

---

## 11. Image Rules

Project thumbnails berada di:

```text
public/projects/
```

Contoh:

```text
public/projects/wsb.jpg
```

### Next Image `sizes`

Ada bug yang pernah terjadi dengan Next.js/Turbopack ketika `sizes` ditulis sebagai multiline string dan image memakai preload/priority.

JANGAN tulis:

```tsx
sizes="
  (max-width: 767px) 100vw,
  (max-width: 1023px) 50vw,
  70vw
"
```

Gunakan satu baris:

```tsx
sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 70vw"
```

Error sebelumnya:

```text
Failed to execute 'querySelector' on 'Document'
... imagesizes=...
is not a valid selector
```

Jika muncul lagi, periksa semua `sizes=` terutama pada image yang memakai `priority`.

---

## 12. Video Project

Project menyimpan identitas video di `data/projects.ts`, bukan URL embed penuh. Video saat ini memakai Cloudinary:

```ts
video: {
  provider: "cloudinary",
  cloudName: "pmmcquvo",
  publicId: "WSB",
}
```

Opsi YouTube tetap didukung:

```ts
video: { provider: "youtube", id: "abc123xyz" }
```

`lib/projectVideo.ts` membuat URL iframe untuk kedua penyedia. Jika project video tidak memiliki `video`, tampilkan fallback "Video belum tersedia". Project foto tidak memerlukan `video`.

Thumbnail Cloudinary saat ini berasal dari frame video dan disimpan secara lokal di `public/projects/`.

Format Cloudinary yang dipakai:

```text
https://player.cloudinary.com/embed/?cloud_name={cloudName}&public_id={publicId}
```

---

## 13. SEO

Sudah/dituju menggunakan Metadata API Next.js.

Global:

```text
data/site.ts
app/layout.tsx
```

Per-page SEO content berada di file data masing-masing.

Project metadata dibuat dinamis dari `projects.ts`.

Metadata system mencakup:

- title
- description
- canonical
- Open Graph
- Twitter/X card
- robots
- sitemap
- favicon

Special files:

```text
app/icon.tsx
app/opengraph-image.tsx
app/twitter-image.tsx
app/robots.ts
app/sitemap.ts
```

`html lang` ditargetkan `"id"`.

---

## 14. Deployment Plan

Website aktif di `https://rijalfatkhuroziq.com/` dan `https://www.rijalfatkhuroziq.com/` melalui Cloudflare Pages static export. Alamat `https://rjlftkhrzq.pages.dev/` tetap tersedia. Build dan pratinjau lokal sudah diuji. Proyek Pages `rjlftkhrzq` terhubung ke repository GitHub `Dimmas95/portfolio-rijal`; deploy produksi pertama berasal dari commit `431b1e3` pada branch `main`.

`next.config.ts` memakai `output: "export"` dan `images.unoptimized` untuk Pages. `npm run build` menghasilkan `out/`; `npm run preview` menjalankan `wrangler pages dev out`. `public/_headers` memberi tipe PNG untuk `/icon`, `/opengraph-image`, dan `/twitter-image`.

Pengaturan Pages: nama proyek `rjlftkhrzq`, branch `main`, build command `npm run build`, output directory `out`, dan build variable produksi `NEXT_PUBLIC_SITE_URL=https://rijalfatkhuroziq.com`. Preview tetap memakai `https://rjlftkhrzq.pages.dev`. Domain utama dan `www` sudah aktif di Pages; canonical memakai domain tanpa `www`.

Periksa hasil build dan deployment di Cloudflare setelah setiap perubahan penting.

Rencana:

```text
Local project
    ↓
Git
    ↓
GitHub
    ↓
Cloudflare
    ↓
Custom .com domain
```

Saat production domain tersedia, gunakan:

```text
NEXT_PUBLIC_SITE_URL
```

untuk base URL metadata.

Jangan hardcode production domain sebelum domain final diketahui.

---

## 15. Design Language

Pertahankan arah visual berikut:

- monochrome
- black background
- white/off-white typography
- editorial
- cinematic
- thin borders
- large typography
- generous whitespace
- subtle animation
- tidak terlalu banyak gimmick

Page transition memakai off-white.

Portfolio harus terasa profesional dan premium, bukan seperti template dashboard.

---

## 16. Responsive Targets

Minimal audit pada:

```text
360px
390px
430px
768px
1024px
1366×768
1440px
1920×1080
```

Cek:

- horizontal overflow
- title wrapping
- long project titles
- email / WhatsApp text
- video aspect ratio
- mobile menu
- Previous / Next
- project grid
- page transitions
- custom cursor hanya desktop
- touch interaction

---

## 17. Coding Rules untuk AI Agent

### A. Baca file aktual terlebih dahulu

Sebelum mengubah component besar:

1. baca file saat ini
2. cek import
3. cek type
4. cek data source
5. cek penggunaan component

Jangan hanya berasumsi dari konteks lama.

---

### B. Jangan membuat duplicate source of truth

Contoh salah:

```ts
const experiences = [...]
```

di component jika sudah ada:

```text
data/experience.ts
```

Gunakan data layer yang ada.

---

### C. Untuk perubahan besar, prefer full-file replacement

Pemilik project lebih nyaman dengan **kode file lengkap** daripada instruksi mencari banyak bagian terpisah.

Jika agent menjelaskan perubahan kepada manusia:

- untuk perubahan besar → berikan full replacement file
- untuk perubahan sangat kecil → exact replacement block boleh

---

### D. Gunakan komentar yang jelas

Pola komentar yang disukai:

```ts
// ======================================================
// KONTEN - BOLEH DIEDIT
// ======================================================
```

dan:

```ts
// ======================================================
// LOGIC - JANGAN DIUBAH
// ======================================================
```

Tujuannya agar manusia dapat membedakan konten dari logic.

---

### E. Jangan mengubah desain tanpa kebutuhan

Jika task hanya mengubah data/logic, usahakan visual tetap identik.

Refactor dianggap berhasil jika:

- tampilan tidak berubah
- behavior tidak rusak
- content source menjadi lebih rapi

---

### F. Jangan menghapus animasi global

User menginginkan transisi halaman yang menarik.

Pertahankan Motion dan global transition kecuali sedang memperbaiki bug terkait.

---

### G. TypeScript harus bersih

Jangan meninggalkan:

- implicit any
- duplicate syntax
- missing imports
- stale props
- wrong export/import style

---

## 18. Known Errors / Lessons Learned

### Error 1 — multiline Next Image sizes

Symptom:

```text
Recoverable SyntaxError
Failed to execute 'querySelector'
```

Fix:

- ubah `sizes` menjadi satu baris

---

### Error 2 — reassign const

Symptom:

```text
cannot reassign to a variable declared with `const`
```

Cause:

```ts
const layoutClass = ...
layoutClass = ...
```

Fix:

```ts
let layoutClass = ...
```

---

### Error 3 — wrong helper path/export

Salah:

```ts
import getProjectNumber from "@/lib/getProjectNumber";
```

Benar:

```ts
import { getProjectNumber } from "@/lib/projectNumber";
```

Pastikan file:

```text
lib/projectNumber.ts
```

---

### Error 4 — duplicate function syntax

Pernah terjadi bentuk rusak:

```ts
}: ProjectDetailProps) { ProjectDetailProps) {
```

Harus:

```ts
}: ProjectDetailProps) {
```

Saat melakukan patch, selalu periksa beberapa baris sebelum/sesudah edit agar tidak meninggalkan duplikasi.

---

### Error 5 — synchronous setState in effect

Pattern yang bermasalah:

```ts
useEffect(() => {
  setMenuOpen(false);
}, [pathname]);
```

Tidak diperlukan karena menu link sudah menutup state lewat `onClick`.

---

### Error 6 — missing ContactContent

Jika import:

```ts
import ContactContent from "@/components/ContactContent";
```

merah, periksa file:

```text
components/ContactContent.tsx
```

sebelum mengubah import.

---

## 19. Validation Workflow

Setelah perubahan kecil:

```cmd
npm run dev
```

Periksa halaman terkait.

Setelah refactor / perubahan struktural:

```cmd
npm run build
```

Build terakhir yang pernah berhasil sebelum refactor project-numbering menunjukkan:

```text
Compiled successfully
Finished TypeScript
Generating static pages
Finalizing page optimization
```

Jangan menganggap project selesai setelah dev server terlihat normal; lakukan production build.

---

## 20. Checklist Setelah Perubahan Besar

Agent harus mengecek:

- [ ] imports valid
- [ ] TypeScript valid
- [ ] tidak ada duplicate data
- [ ] tidak ada stale `number` field jika numbering sudah otomatis
- [ ] home berjalan
- [ ] about berjalan
- [ ] experience berjalan
- [ ] projects berjalan
- [ ] contact berjalan
- [ ] detail project berjalan
- [ ] Previous / Next berjalan
- [ ] mobile menu berjalan
- [ ] page transition berjalan
- [ ] no horizontal overflow
- [ ] `npm run build` sukses

---

## 21. Prioritas Pengembangan Berikutnya

Sebelum menambah fitur baru:

1. selesaikan dan stabilkan refactor automatic project numbering
2. pastikan `ContactContent.tsx` ada dan import valid
3. jalankan `npm run build`
4. isi konten asli
5. responsive audit
6. Git/GitHub
7. Cloudflare deployment
8. custom domain

Jangan menambah fitur besar sebelum build kembali bersih.

---

## 22. Aturan Ringkas untuk Agent Baru

Jika hanya mengubah isi portfolio:

> EDIT `data/`

Jika mengubah layout/animation:

> EDIT `components/`

Jika mengubah routing/SEO/platform behavior:

> EDIT `app/`

Jika menambah project:

> EDIT `data/projects.ts` + tambahkan thumbnail ke `public/projects/`

Jika menemukan bug:

> baca file aktual → cari root cause → lakukan perubahan minimal → test dev → run build

---

## 23. Important Human Preference

Saat berkomunikasi dengan pemilik project:

- gunakan Bahasa Indonesia
- berikan langkah yang jelas
- jangan menyuruh mencari banyak potongan kode untuk perubahan besar
- berikan full file replacement jika perubahan cukup besar
- jelaskan file mana yang harus diedit
- jangan menganggap "yang penting jalan"; struktur harus tetap jelas dan mudah dianalisis ke depan

---

**End of AGENTS.md**

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
