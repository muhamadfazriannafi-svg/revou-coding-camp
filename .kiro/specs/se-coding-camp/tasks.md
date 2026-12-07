# Implementation Plan: se-coding-camp

## Overview

Implementasi single page application Revou Coding Camp (Software Engineering) dengan HTML5 + Tailwind CDN + vanilla JS. Tiga file: `index.html`, `data.js` (8 materi SE), `app.js` (ProgressStore localStorage, render daftar/detail, progress bar). Tanpa build step, dapat di-hosting statis.

## Tasks

## 1. Struktur Proyek dan Data Materi

- [x] 1.1 Buat `index.html` dengan Tailwind CDN, header (judul "Revou Coding Camp — Software Engineering"), progress bar section, dua section view (`#view-list`, `#view-detail`), dan footer _Requirements: 1.1, 5.1_
- [x] 1.2 Buat `data.js` dengan konstanta `LS_KEY = "secc-progress"` dan array `MATERIALS` berisi 8 materi SE (SDLC, Agile & Scrum, Version Control/Git, Clean Code, Testing, Debugging, CI/CD, Design Patterns) masing-masing dengan id, title, description, dan content HTML _Requirements: 1.1, 1.2, 2.3_

## 2. Logika Progress (ProgressStore)

- [x] 2.1 Implement `ProgressStore.load()` — baca dan parse JSON dari localStorage, return `Set` kosong jika kosong/korup/bukan array (try/catch) _Requirements: 4.1, 4.2, 4.3_
- [-] 2.2 Implement `ProgressStore.save()` dan `ProgressStore.markComplete(id)` (idempoten) dengan try/catch penanganan localStorage penuh/disabled _Requirements: 3.1, 3.3, 4.1_
- [-] 2.3 Implement `ProgressStore.isCompleted(id)` _Requirements: 3.2_
- [~] 2.4 Verifikasi manual di browser console: idempotensi markComplete (Property 1), round-trip save/load (Property 2), dan toleransi data korup dengan `localStorage[LS_KEY] = "{bad"` (Property 3) _Requirements: 3.3, 4.1, 4.2, 4.3_

## 3. View Daftar Materi

- [~] 3.1 Implement `renderList()` — loop `MATERIALS`, render kartu (judul, deskripsi, badge status: hijau check "Lulus" / abu-abu "Belum Selesai") dengan klik membuka detail _Requirements: 1.1, 1.2, 3.2_

## 4. View Isi Materi (SPA Navigation)

- [~] 4.1 Implement `openDetail(id)` dan `renderDetail(id)` — toggle `hidden` antara `#view-list` dan `#view-detail` tanpa reload, isi judul dan content materi, tombol "Kembali ke Daftar Materi" _Requirements: 2.1, 2.2, 2.3_
- [~] 4.2 Tangani ID tidak ditemukan: kembali ke daftar dan tampilkan notifikasi inline "Materi tidak ditemukan" _Requirements: 2.1_

## 5. Tandai Selesai dan Progress Bar

- [~] 5.1 Implement `handleComplete(id)` — panggil `markComplete`, re-render tombol jadi "Sudah Lulus ✓", perbarui badge kartu _Requirements: 3.1, 3.2_
- [~] 5.2 Implement `updateProgressUI()` — set width progress bar persentase dan teks "X dari Y materi", dipanggil saat init dan setiap perubahan _Requirements: 5.1, 5.2, 5.3_

## 6. Testing dan Finalisasi

- [~] 6.1 Jalankan manual UI test checklist: buka app (semua belum selesai, 0%), klik kartu tanpa reload, tandai selesai (badge + progress naik + "1 dari 8 materi"), refresh (status bertahan), buka kartu lulus (status tetap, tombol "Sudah Lulus ✓") _Requirements: 1.1, 2.1, 3.1, 3.3, 4.1, 5.2, 5.3_

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3"] },
    { "id": 2, "tasks": ["2.4", "3.1"] },
    { "id": 3, "tasks": ["4.1", "4.2"] },
    { "id": 4, "tasks": ["5.1", "5.2"] },
    { "id": 5, "tasks": ["6.1"] }
  ]
}
```

## Notes

- Jangan menjalankan dev server; cukup buka `index.html` via live server statis atau langsung di browser.
- Tes Property 1–3 dilakukan di browser console; sisanya mengikuti manual UI test checklist (task 6.1).
- Semua materi gratis dan tanpa autentikasi; pastikan tidak ada gating apa pun (Requirements 2.3).
