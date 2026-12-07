# Requirements Document

## Introduction

Sebuah single page web application (SPA) untuk Revou Coding Camp yang menyajikan materi pembelajaran Software Engineering secara gratis. Pengguna dapat memilih materi, membacanya, dan menandai materi sebagai lulus (terceklis). Progress disimpan di localStorage browser sehingga pengguna tidak perlu login. Dibangun dengan HTML5, Tailwind CSS, dan vanilla JavaScript tanpa backend.

## Glossary

- **Sistem**: Single page web application Revou Coding Camp.
- **Materi**: Satu unit pembelajaran Software Engineering (misalnya "Version Control", "Testing").
- **Daftar Materi**: Halaman utama yang menampilkan semua materi beserta statusnya.
- **Halaman Materi**: Tampilan isi materi yang dipilih pengguna.
- **Status Lulus (Terceklis)**: Penanda bahwa sebuah materi telah ditandai selesai oleh pengguna, tersimpan di localStorage.
- **Progress Bar**: Indikator visual persentase materi yang telah lulus.
- **Pengguna**: Siapa saja yang membuka aplikasi, tanpa perlu registrasi.

## Requirements

### Requirement 1: Menampilkan Daftar Materi

**User Story:** Sebagai pengguna, saya ingin melihat daftar materi Software Engineering di satu halaman agar bisa memilih materi yang ingin dipelajari.

#### Acceptance Criteria

1.1 WHEN pengguna membuka aplikasi, THE Sistem SHALL menampilkan daftar semua materi Software Engineering dalam satu halaman tanpa reload halaman.

1.2 THE Sistem SHALL menampilkan setiap materi dengan judul, deskripsi singkat, dan status (belum selesai atau terceklis) pada kartu terpisah.

### Requirement 2: Memilih dan Membaca Materi

**User Story:** Sebagai pengguna, saya ingin memilih satu materi dan membaca isinya secara gratis tanpa login.

#### Acceptance Criteria

2.1 WHEN pengguna mengeklik sebuah kartu materi, THE Sistem SHALL menampilkan halaman isi materi tersebut di dalam aplikasi (navigasi SPA, tanpa reload halaman penuh).

2.2 WHILE pengguna membaca halaman materi, THE Sistem SHALL menyediakan tombol untuk kembali ke daftar materi.

2.3 THE Sistem SHALL memungkinkan seluruh materi diakses gratis tanpa autentikasi.

### Requirement 3: Menandai Materi Lulus (Terceklis)

**User Story:** Sebagai pengguna, saya ingin menandai materi yang sudah saya pelajari sebagai lulus agar progress saya tercatat.

#### Acceptance Criteria

3.1 WHEN pengguna mengeklik tombol "Tandai Selesai" pada halaman materi, THE Sistem SHALL menandai materi tersebut sebagai lulus (terceklis) dan menyimpan status tersebut di localStorage.

3.2 WHEN sebuah materi telah lulus, THE Sistem SHALL menampilkan indikator terceklis pada kartu materi dan halaman materi tersebut.

3.3 WHEN pengguna menandai materi yang sudah lulus, THE Sistem SHALL membiarkan status tetap lulus (idempoten, tidak menghapus status).

### Requirement 4: Menyimpan dan Memuat Progress

**User Story:** Sebagai pengguna, saya ingin progress saya tersimpan di browser agar tidak hilang saat halaman ditutup atau di-refresh.

#### Acceptance Criteria

4.1 WHEN pengguna kembali membuka aplikasi setelah menandai materi lulus, THE Sistem SHALL memuat status lulus dari localStorage dan menampilkannya.

4.2 WHEN localStorage tidak berisi data progress (pengguna baru), THE Sistem SHALL menampilkan semua materi sebagai belum selesai tanpa error.

4.3 IF data progress di localStorage rusak atau tidak valid, THEN THE Sistem SHALL mengabaikan data rusak tersebut dan menampilkan semua materi sebagai belum selesai.

### Requirement 5: Menampilkan Progress Keseluruhan

**User Story:** Sebagai pengguna, saya ingin melihat seberapa jauh progress belajar saya.

#### Acceptance Criteria

5.1 THE Sistem SHALL menampilkan progress bar yang menunjukkan persentase materi yang telah lulus dibandingkan total materi.

5.2 WHEN pengguna menandai sebuah materi selesai, THE Sistem SHALL memperbarui progress bar secara langsung (real-time, tanpa reload).

5.3 THE Sistem SHALL menampilkan jumlah materi lulus dan total materi, misalnya "3 dari 8 materi".
