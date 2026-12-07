# Design Document

## Overview

Single page application statis (tanpa build step) untuk Revou Coding Camp. Satu file `index.html` memuat Tailwind CSS via CDN dan vanilla JavaScript. Navigasi antar "halaman" (daftar materi ↔ isi materi) ditangani dengan penggantian tampilan section via class Tailwind `hidden`, bukan pergantian URL halaman penuh.

### Keputusan Utama

1. **Tanpa build step**: Tailwind via CDN (`https://cdn.tailwindcss.com`) agar sederhana dan bisa di-hosting statis (GitHub Pages, Netlify, dsb.).
2. **Data materi dalam array JavaScript** (`MATERIALS` di `data.js`), bukan fetch JSON, agar tidak ada isu CORS dan mudah diedit.
3. **Progress di localStorage** dengan key `secc-progress`, berupa JSON array of materi ID yang lulus.
4. **Materi Software Engineering**: 8 topik (SDLC, Agile & Scrum, Version Control/Git, Code Quality & Clean Code, Testing, Debugging, CI/CD, Design Patterns dasar).
5. **Icon set**: SVG inline (checklist hijau untuk lulus) tanpa dependensi icon library.

## Architecture

```mermaid
flowchart LR
    A[index.html] --> B[tailwind CDN]
    A --> C[data.js - MATERIALS]
    A --> D[app.js - logic]
    D --> E[View: Daftar Materi]
    D --> F[View: Isi Materi]
    D --> G[ProgressStore localStorage]
    E <--> D
    F <--> D
    G <--> D
```

Komponen:
- **`data.js`**: array `MATERIALS` (id, title, description, content HTML string) dan konstanta `LS_KEY`.
- **`app.js`**: modul utama — `ProgressStore` (load/save/parse-safe), `renderList()`, `renderDetail(id)`, `handleComplete(id)`, `updateProgressUI()`.
- **`index.html`**: kerangka, header, progress bar, dua section view (`#view-list`, `#view-detail`), footer.

## Components and Interfaces

### ProgressStore (app.js)

```js
const ProgressStore = {
  load(): Set<string>        // parse JSON dari localStorage; return Set kosong jika rusak/tidak ada
  save(completed: Set): void // JSON.stringify([...completed]) ke localStorage
  markComplete(id: string): Set<string>  // tambah id jika belum ada (idempoten), simpan, return set baru
  isCompleted(id: string): boolean
}
```

- Requirement 4.3: `load()` dibungkus try/catch; jika `JSON.parse` gagal atau hasil bukan array, kembalikan `Set` kosong.

### renderList()

- Loop `MATERIALS`, buat kartu (judul, deskripsi, badge status).
- Kartu lulus: badge hijau dengan ikon check; kartu belum: badge abu-abu "Belum Selesai".
- `onclick` kartu memanggil `openDetail(id)`.

### renderDetail(id)

- Isi `#view-detail` dengan judul, konten HTML materi, tombol "Tandai Selesai" (atau tanda sudah lulus jika sudah), dan tombol "Kembali ke Daftar Materi".
- Toggle `hidden` antara `#view-list` dan `#view-detail`.

### handleComplete(id)

- `ProgressStore.markComplete(id)` → `updateProgressUI()` → re-render badge dan tombol menjadi "Sudah Lulus ✓".

### updateProgressUI()

- Hitung `completed.size / MATERIALS.length * 100`, set width progress bar, set teks "X dari Y materi".

## Data Models

```js
// data.js
const LS_KEY = "secc-progress";

const MATERIALS = [
  {
    id: "sdlc",
    title: "Software Development Life Cycle",
    description: "Pengenalan fase SDLC: planning, analysis, design, implementation, testing, deployment, maintenance.",
    content: `<p>...isi materi...</p>` // HTML string
  },
  // ... 7 materi lainnya
];
```

Progress (localStorage):

```json
["sdlc", "git", "testing"]
```

## Error Handling

| Kondisi | Penanganan |
|---|---|
| localStorage kosong (user baru) | `load()` return `Set` kosong; semua kartu tampil belum selesai (Req 4.2) |
| JSON korup / bukan array | try/catch → `Set` kosong, aplikasi tetap jalan (Req 4.3) |
| ID materi tidak ditemukan saat klik | kembali ke daftar materi, tampilkan notifikasi inline "Materi tidak ditemukan" |
| localStorage penuh/disabled (private mode) | try/catch pada `save()`; progress hanya tersimpan di memori sesi, tampilkan pesan kecil "Progress tidak dapat disimpan" |

## Testing Strategy

Karena aplikasi ini UI-rendering + side-effect (localStorage) tanpa framework, property-based testing tidak dipakai. Strategi:

1. **Unit test manual di browser console** untuk `ProgressStore`:
   - Idempotensi: panggil `markComplete("git")` dua kali → set berisi "git" sekali (Req 3.3).
   - Round-trip: save lalu load menghasilkan set yang sama (Req 4.1).
   - Data korup: set `localStorage[LS_KEY] = "{bad"` → `load()` return `Set` kosong (Req 4.3).
2. **Manual UI test checklist** (dilakukan via live server):
   - Buka app → semua kartu belum selesai, progress 0%.
   - Klik kartu → detail muncul tanpa reload.
   - Klik "Tandai Selesai" → badge kartu terceklis, progress bar naik, teks "1 dari 8 materi".
   - Refresh → status dan progress bertahan.
   - Klik kartu lulus lagi → status tetap lulus, tombol berubah jadi "Sudah Lulus ✓".

## Correctness Properties

Aplikasi ini adalah UI rendering + side-effect (localStorage) tanpa framework, sehingga property-based testing tidak sesuai. Perilaku yang bersifat logika murni (`ProgressStore`) diuji dengan contoh eksplisit yang mencakup properti berikut (lihat Testing Strategy):

### Property 1: Idempotensi markComplete

Memanggil `markComplete(id)` berulang kali tidak mengubah hasil akhir set.

**Validates: Requirements 3.3**

### Property 2: Round-trip save/load

Set yang disimpan ke localStorage, ketika dimuat kembali, identik dengan set sebelumnya.

**Validates: Requirements 4.1, 4.2**

### Property 3: Toleransi data korup

Data progress apapun isinya (kosong, korup, bukan array) selalu menghasilkan kondisi awal yang aman tanpa error.

**Validates: Requirements 4.3**

Sisanya (rendering, navigasi SPA, progress bar) diuji dengan manual UI test checklist.

## Traceability

| Requirement | Desain |
|---|---|
| 1.1, 1.2 | `renderList()`, section `#view-list` |
| 2.1, 2.2, 2.3 | `openDetail()`/`renderDetail()`, toggle `hidden`, tanpa auth |
| 3.1–3.3 | `handleComplete()`, `ProgressStore.markComplete()` idempoten |
| 4.1–4.3 | `ProgressStore.load()` try/catch, key `secc-progress` |
| 5.1–5.3 | `updateProgressUI()` |
