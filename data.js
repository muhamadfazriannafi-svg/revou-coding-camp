// data.js — Data materi Software Engineering Revou Coding Camp.
// Semua materi gratis dan dapat diakses tanpa autentikasi (Requirements 2.3).

const LS_KEY = "secc-progress";

const MATERIALS = [
  {
    id: "sdlc",
    title: "Software Development Life Cycle (SDLC)",
    description:
      "Memahami tahapan pengembangan perangkat lunak dari analisis hingga pemeliharaan, serta model-model SDLC yang umum digunakan.",
    content: `
<h2>Apa itu SDLC?</h2>
<p>Software Development Life Cycle (SDLC) adalah proses sistematis yang digunakan tim pengembang untuk merancang, mengembangkan, dan menguji perangkat lunak berkualitas tinggi. SDLC membantu tim bekerja lebih terstruktur, terukur, dan dapat diprediksi.</p>
<h2>Tahapan SDLC</h2>
<p><strong>1. Analisis Kebutuhan (Requirement Analysis)</strong> — Tim mengumpulkan dan mendokumentasikan kebutuhan fungsional maupun non-fungsional dari pengguna dan pemangku kepentingan. Hasil tahap ini biasanya berupa dokumen Software Requirement Specification (SRS).</p>
<p><strong>2. Perancangan (Design)</strong> — Arsitektur, basis data, dan antarmuka dirancang. Desain tingkat tinggi (high-level design) menggambarkan arsitektur sistem, sedangkan desain tingkat rendah (low-level design) merinci komponen dan modul.</p>
<p><strong>3. Implementasi (Implementation)</strong> — Pengembang menulis kode sesuai desain yang telah disepakati, mengikuti standar penulisan kode (clean code) yang berlaku di tim.</p>
<p><strong>4. Pengujian (Testing)</strong> — Kode diuji mulai dari level unit, integrasi, hingga sistem untuk memastikan perangkat lunak sesuai kebutuhan dan bebas cacat kritis.</p>
<p><strong>5. Deployment</strong> — Perangkat lunak dirilis ke lingkungan produksi sehingga dapat digunakan oleh pengguna akhir.</p>
<p><strong>6. Pemeliharaan (Maintenance)</strong> — Perbaikan bug, peningkatan performa, dan pengembangan fitur baru dilakukan secara berkelanjutan setelah rilis.</p>
<h2>Model-Model SDLC</h2>
<p><strong>Waterfall</strong> — Tahapan berjalan berurutan seperti air terjun. Cocok untuk proyek dengan kebutuhan yang stabil dan jelas sejak awal, tetapi kaku terhadap perubahan.</p>
<p><strong>Iteratif dan Inkremental</strong> — Perangkat lunak dibangun sedikit demi sedikit; setiap iterasi menambah fungsionalitas dan umpan balik dari iterasi sebelumnya.</p>
<p><strong>Spiral</strong> — Menggabungkan sifat iteratif dengan analisis risiko pada setiap putaran, cocok untuk proyek besar dan berisiko tinggi.</p>
<p><strong>Agile</strong> — Pendekatan iteratif yang menekankan kolaborasi, umpan balik cepat, dan kemampuan merespons perubahan kebutuhan.</p>
<h2>Mengapa SDLC Penting?</h2>
<p>Dengan SDLC, tim dapat memperkirakan biaya dan waktu, menurunkan risiko kegagalan, memastikan kualitas, serta memberi titik kendali (milestone) yang jelas. Tanpa proses yang terdefinisi, proyek cenderung melebihi anggaran, terlambat, dan menghasilkan perangkat lunak yang sulit dipelihara.</p>
`,
  },
  {
    id: "agile",
    title: "Agile & Scrum",
    description:
      "Pendekatan pengembangan iteratif dan framework Scrum: peran, event, artefak, serta cara tim bekerja dalam sprint.",
    content: `
<h2>Apa itu Agile?</h2>
<p>Agile adalah serangkaian nilai dan prinsip pengembangan perangkat lunak yang menekankan individu dan interaksi, perangkat lunak yang berfungsi, kolaborasi pelanggan, serta respons terhadap perubahan. Nilai-nilai ini dirumuskan dalam <em>Agile Manifesto</em> (2001).</p>
<h2>Framework Scrum</h2>
<p>Scrum adalah framework Agile paling populer. Scrum membagi pekerjaan ke dalam <strong>sprint</strong>, yaitu siklus kerja berdurasi tetap, umumnya 1–4 minggu.</p>
<h3>Peran dalam Scrum</h3>
<p><strong>Product Owner</strong> — Memaksimalkan nilai produk, mengelola dan memprioritaskan Product Backlog, serta menjadi jembatan antara tim dan pemangku kepentingan.</p>
<p><strong>Scrum Master</strong> — Memastikan Scrum dipahami dan dipatuhi, menghilangkan hambatan tim, dan memfasilitasi event Scrum. Scrum Master bukan manajer proyek, melainkan fasilitator.</p>
<p><strong>Development Team</strong> — Tim lintas fungsi yang menghasilkan increment produk setiap sprint, biasanya beranggota 3–9 orang.</p>
<h3>Event Scrum</h3>
<p><strong>Sprint Planning</strong> — Tim merencanakan pekerjaan sprint: apa yang akan dikerjakan (goal) dan bagaimana mengerjakannya.</p>
<p><strong>Daily Stand-up</strong> — Pertemuan singkat (maksimal 15 menit) setiap hari untuk sinkronisasi: apa yang dikerjakan kemarin, rencana hari ini, dan hambatan yang dihadapi.</p>
<p><strong>Sprint Review</strong> — Tim mendemonstrasikan increment ke pemangku kepentingan dan mengumpulkan umpan balik.</p>
<p><strong>Sprint Retrospective</strong> — Tim merefleksikan proses kerja: apa yang berjalan baik, apa yang perlu diperbaiki pada sprint berikutnya.</p>
<h3>Artefak Scrum</h3>
<p><strong>Product Backlog</strong> — Daftar terpriorisasi seluruh kebutuhan produk. <strong>Sprint Backlog</strong> — item backlog yang dipilih untuk sprint beserta rencana kerjanya. <strong>Increment</strong> — versi produk yang berfungsi dan potensial dapat dirilis di akhir sprint.</p>
<h2>Agile vs Waterfall</h2>
<p>Berbeda dengan Waterfall yang menuntut kebutuhan lengkap di awal, Agile menyediakan produk secara bertahap dan mengadaptasi perubahan. Untuk memvalidasi kebutuhan dengan cepat, praktisi sering memakai <em>cerita pengguna</em> (user story) berformat "Sebagai [peran], saya ingin [fitur] sehingga [manfaat]".</p>
`,
  },
  {
    id: "git",
    title: "Version Control / Git",
    description:
      "Dasar sistem kontrol versi: repository, commit, branch, merge, dan alur kerja kolaborasi melalui pull request.",
    content: `
<h2>Apa itu Version Control?</h2>
<p>Version Control System (VCS) mencatat setiap perubahan pada berkas kode dari waktu ke waktu, sehingga pengembang dapat kembali ke versi sebelumnya, bekerja paralel tanpa saling menimpa, dan melihat siapa mengubah apa serta kapan.</p>
<h2>Git dan Repository</h2>
<p>Git adalah VCS terdistribusi yang paling banyak digunakan. Setiap pengembang memiliki salinan penuh proyek (repository) beserta seluruh riwayatnya. Perintah dasar yang wajib dikuasai:</p>
<p><code>git init</code> — membuat repository baru. <code>git clone</code> — menyalin repository dari server. <code>git status</code> — melihat perubahan saat ini. <code>git add</code> — menambahkan perubahan ke staging area. <code>git commit</code> — menyimpan snapshot perubahan ke riwayat. <code>git log</code> — melihat riwayat commit.</p>
<h2>Branch dan Merge</h2>
<p>Branch memungkinkan pengembangan fitur atau perbaikan dilakukan terpisah dari jalur utama (<code>main</code>/<code>master</code>). Perintah <code>git branch</code> membuat cabang, <code>git checkout</code>/<code>git switch</code> berpindah cabang, dan <code>git merge</code> menggabungkan cabang. Ketika dua cabang mengubah baris yang sama, Git melaporkan <em>merge conflict</em> yang harus diselesaikan secara manual.</p>
<h2>Bekerja dengan Remote</h2>
<p>Repository remote (misalnya GitHub, GitLab) menjadi pusat kolaborasi tim. <code>git push</code> mengirim commit lokal ke remote, <code>git pull</code> mengambil dan menggabungkan perubahan terbaru dari remote, dan <code>git fetch</code> hanya mengambil perubahan tanpa menggabungkan.</p>
<h2>Pull Request dan Code Review</h2>
<p>Alur kerja kolaboratif yang umum: buat branch fitur, commit perubahan, push branch, lalu buka <em>pull request</em>. Anggota tim lain meninjau (review) kode, memberi komentar, dan mengusulkan perbaikan sebelum cabang digabungkan. Code review menyalurkan pengetahuan, menangkap bug lebih awal, dan menjaga kualitas kode.</p>
<h2>Praktik Terbaik</h2>
<p>Tulis pesan commit yang jelas dan deskriptif, commit kecil-kecil per unit perubahan logis, sering sinkronisasi dengan remote untuk meminimalkan konflik, dan jangan meng-commit berkas rahasia atau hasil build. Berkas yang tidak perlu masuk riwayat dapat diabaikan lewat <code>.gitignore</code>.</p>
`,
  },
  {
    id: "clean-code",
    title: "Clean Code (Code Quality)",
    description:
      "Prinsip penulisan kode yang mudah dibaca dan dipelihara: penamaan, fungsi kecil, DRY, dan standar gaya.",
    content: `
<h2>Mengapa Clean Code Penting?</h2>
<p>Kode dibaca jauh lebih sering daripada ditulis. Kode yang bersih memudahkan anggota tim (termasuk diri sendiri di masa depan) memahami, memodifikasi, dan men-debug perangkat lunak. Robert C. Martin dalam bukunya <em>Clean Code</em> merangkum praktik-praktik yang menjadi standar industri.</p>
<h2>Penamaan yang Bermakna</h2>
<p>Nama variabel, fungsi, dan kelas harus mengungkapkan maksudnya. <code>elapsedTimeInDays</code> jauh lebih jelas daripada <code>d</code>. Gunakan nama yang dapat diucapkan dan konsisten dengan istilah domain. Nama boolean sebaiknya berbentuk pertanyaan, misalnya <code>isActive</code> atau <code>hasAccess</code>.</p>
<h2>Fungsi Kecil dan Satu Tanggung Jawab</h2>
<p>Satu fungsi idealnya melakukan satu hal dan melakukannya dengan baik. Fungsi yang panjang menandakan ia mencampur banyak tanggung jawab; pecah menjadi fungsi-fungsi kecil bernama jelas. Aturan <em>Single Responsibility Principle</em> juga berlaku untuk kelas dan modul: satu kelas, satu alasan untuk berubah.</p>
<h2>Hindari Duplikasi (DRY)</h2>
<p>Prinsip <em>Don't Repeat Yourself</em> mendorong kita mengabstraksi logika yang berulang ke satu tempat. Duplikasi berlipat memperbesar pelanggaran saat perbaikan hanya diterapkan di sebagian salinan.</p>
<h2>Komentar dan Formatting</h2>
<p>Kode yang ekspresif membutuhkan sedikit komentar. Komentar terbaik menjelaskan <em>mengapa</em> sesuatu dilakukan, bukan <em>apa</em> yang dilakukan. Jaga formatting konsisten: indentasi seragam, spasi di sekitar operator, dan pengelompokan logis antar baris. Gunakan formatter otomatis (misalnya Prettier) agar seluruh tim memakai gaya yang sama.</p>
<h2>Menulis Kode yang Mudah Diuji</h2>
<p>Fungsi kecil dengan parameter eksplisit dan efek samping minimal lebih mudah diuji. Hindari global state yang tersembunyi; suntikkan dependensi (dependency injection) agar komponen dapat diuji secara terisolasi.</p>
<h2>Refactoring Berkelanjutan</h2>
<p>Clean code bukan hasil sekali jadi. Sisihkan waktu untuk merapikan kode saat menambahkan fitur: ganti nama yang membingungkan, ekstrak fungsi, hapus kode mati (dead code), dan perbaiki duplikasi. Uji otomatis menjadi jaring pengaman saat refactoring.</p>
`,
  },
  {
    id: "testing",
    title: "Testing",
    description:
      "Jenis-jenis pengujian perangkat lunak: unit, integration, E2E, dan teknik penulisan test yang efektif.",
    content: `
<h2>Mengapa Perlu Testing?</h2>
<p>Pengujian otomatis memverifikasi bahwa kode berperilaku sesuai harapan. Test yang baik menangkap regresi, mempercepat umpan balik, memberi dokumentasi hidup, dan memberi keberanian saat refactoring. Perbandingan biaya perbaikan bug di tahap produksi bisa puluhan kali lipat dibanding tahap pengembangan.</p>
<h2>Piramida Pengujian</h2>
<p><strong>Unit Test</strong> — Menguji unit terkecil (fungsi/metode) secara terisolasi. Cepat, murah, jumlahnya paling banyak. Contoh: menguji fungsi <code>hitungDiskon</code> dengan berbagai kombinasi harga dan persentase.</p>
<p><strong>Integration Test</strong> — Menguji interaksi antar modul atau dengan basis data dan API eksternal. Contoh: memastikan endpoint <code>/login</code> benar-benar menyimpan sesi ke basis data.</p>
<p><strong>End-to-End (E2E) Test</strong> — Mensimulasikan alur pengguna nyata melalui antarmuka, biasanya dengan browser otomatis (misalnya Playwright atau Cypress). Paling meyakinkan tetapi paling lambat dan rapuh, sehingga jumlahnya paling sedikit.</p>
<h2>Anatomi Test yang Baik</h2>
<p>Gunakan pola <strong>Arrange–Act–Assert</strong>: siapkan data dan kondisi (arrange), jalankan perilaku yang diuji (act), lalu verifikasi hasil (assert). Beri nama test yang deskriptif sehingga kegagalannya langsung menjelaskan apa yang rusak.</p>
<h2>Test-Driven Development (TDD)</h2>
<p>TDD mengikuti siklus <em>Red–Green–Refactor</em>: tulis test yang gagal, tulis kode paling sederhana agar lulus, lalu rapikan. TDD memastikan setiap perilaku penting memiliki test dan mendorong desain yang dapat diuji.</p>
<h2>Coverage dan Batasannya</h2>
<p>Code coverage mengukur persentase kode yang dieksekusi test. Berguna sebagai indikator, tetapi coverage tinggi tidak menjamin bebas bug. Yang lebih penting: test menguji perilaku yang benar, termasuk kasus batas (empty input, nilai ekstrem) dan jalur error.</p>
<h2>Testing dalam Praktik</h2>
<p>Jalankan test di setiap commit lewat CI (Continuous Integration), jangan menulis test yang bergantung pada urutan eksekusi, gunakan data palsu (fixture/mock) hanya untuk dependensi eksternal, dan perlakukan test sebagai kode first-class: rapikan dan refaktor juga.</p>
`,
  },
  {
    id: "debugging",
    title: "Debugging",
    description:
      "Teknik menemukan dan memperbaiki bug secara sistematis: reproduksi, isolasi, breakpoint, dan analisis akar masalah.",
    content: `
<h2>Apa itu Debugging?</h2>
<p>Debugging adalah proses menemukan penyebab cacat perangkat lunak dan memperbaikinya. Bug jarang "hilang sendiri"; ia harus direproduksi, dipahami, dan diperbaiki di akar masalahnya, bukan di gejalanya.</p>
<h2>Langkah Sistematis</h2>
<p><strong>1. Reproduksi</strong> — Temukan langkah minimal dan konsisten untuk memunculkan bug. Bug yang tidak dapat direproduksi hampir tidak dapat diperbaiki. Catat lingkungan: versi browser, data, dan konfigurasi.</p>
<p><strong>2. Isolasi</strong> — Persempit lokasi masalah. Matikan bagian kode, beri komentar, atau gunakan binary search pada riwayat commit (<code>git bisect</code>) untuk menemukan commit yang memperkenalkan bug.</p>
<p><strong>3. Hipotesis</strong> — Rumuskan dugaan penyebab, lalu uji. "Jika penyebabnya X, maka mengubah X seharusnya mengubah gejala." Satu hipotesis diuji pada satu waktu.</p>
<p><strong>4. Perbaikan dan Verifikasi</strong> — Terapkan perbaikan, pastikan test (atau langkah reproduksi) kini lulus, dan pastikan tidak ada fungsionalitas lain yang rusak (regresi).</p>
<h2>Perkakas Debugging</h2>
<p><strong>Breakpoint</strong> — Hentikan eksekusi di baris tertentu dan periksa nilai variabel, call stack, dan state. DevTools browser, VS Code debugger, dan IDE lain menyediakan ini. <strong>Logging</strong> — Tambahkan log sementara untuk mengamati alur data. <strong>Watch/Inspect</strong> — Pantau ekspresi berubah seiring eksekusi. <strong>Console</strong> — REPL cepat untuk menguji dugaan.</p>
<h2>Analisis Akar Masalah</h2>
<p>Bedakan gejala dari penyebab. Ketika perbaikan hanya menyembunyikan gejala (misalnya membungkus dengan <code>try/catch</code> tanpa mengatasi sumber error), bug akan kembali. Tanyakan "mengapa" berlapis sampai menemukan akar: data null? race condition? logika terbalik? kesalahan konversi tipe?</p>
<h2>Mencegah Bug Kembali</h2>
<p>Tulis test yang mereproduksi bug sebelum memperbaikinya. Test tersebut memastikan perbaikan benar dan mencegah regresi di masa depan. Sertakan konteks pada pesan error agar log lebih bermakna, dan gunakan assertion untuk deteksi dini.</p>
`,
  },
  {
    id: "cicd",
    title: "CI/CD",
    description:
      "Continuous Integration dan Continuous Delivery/Deployment: pipeline otomatis, build, test, hingga rilis.",
    content: `
<h2>Dari Manual ke Otomatis</h2>
<p>Membangun, menguji, dan merilis perangkat lunak secara manual lambat dan rentan kesalahan. CI/CD mengotomatiskan proses tersebut melalui <em>pipeline</em>: rangkaian tahap yang berjalan otomatis setiap kali perubahan didorong ke repository.</p>
<h2>Continuous Integration (CI)</h2>
<p>Setiap commit memicu pipeline yang menjalankan kompilasi/build, linter, dan seluruh test otomatis. Jika ada tahap gagal, tim segera tahu dan memperbaiki sebelum perubahan menumpuk. Praktik CI menuntut commit kecil dan sering, serta branch utama selalu dalam kondisi hijau (sehat). Contoh alat: GitHub Actions, GitLab CI, Jenkins, CircleCI.</p>
<h2>Continuous Delivery vs Continuous Deployment</h2>
<p><strong>Continuous Delivery</strong> — Setiap perubahan yang lolos pipeline otomatis disiapkan sebagai kandidat rilis; pelepasan ke produksi tetap memerlukan persetujuan manual satu tombol.</p>
<p><strong>Continuous Deployment</strong> — Langkah lebih jauh: setiap perubahan yang lolos pipeline otomatis langsung dideploy ke produksi tanpa intervensi manual. Menuntut pipeline sangat andal, test coverage tinggi, dan strategi rilis aman.</p>
<h2>Anatomi Pipeline</h2>
<p><strong>Build</strong> — Mengunduh dependensi dan menghasilkan artefak (bundle, container image). <strong>Test</strong> — Menjalankan unit, integration, dan analisis mutu kode. <strong>Deploy Staging</strong> — Merilis ke lingkungan pratinjau untuk verifikasi. <strong>Deploy Production</strong> — Merilis ke pengguna, sering kali dengan strategi gradual (blue-green, canary) untuk membatasi dampak kegagalan.</p>
<h2>Keuntungan</h2>
<p>Risiko rilis menurun karena setiap rilis berisi perubahan kecil. Umpan balik cepat: bug dan konflik terdeteksi dalam hitungan menit setelah push. Tim dapat merilis kapan saja, sehingga fitur sampai ke pengguna lebih cepat dan percaya diri.</p>
<h2>Praktik Terbaik</h2>
<p>Jaga pipeline cepat (feedback < 10 menit idealnya), gagalkan merge saat test gagal, simpan rahasia (API key) di secrets manager alih-alih kode, log setiap tahap agar mudah dianalisis, dan pantau aplikasi setelah deploy untuk mendeteksi masalah produksi.</p>
`,
  },
  {
    id: "design-patterns",
    title: "Design Patterns",
    description:
      "Solusi desain yang teruji untuk masalah berulang: Creational, Structural, dan Behavioral patterns.",
    content: `
<h2>Apa itu Design Pattern?</h2>
<p>Design pattern adalah solusi teruji dan dapat digunakan kembali untuk masalah desain perangkat lunak yang sering muncul. Pattern bukan kode siap tempel, melainkan cetak biru bagaimana kelas dan objek saling berinteraksi. "Gang of Four" (GoF) mengatalogkan 23 pattern klasik dalam tiga kategori.</p>
<h2>Creational Patterns</h2>
<p>Pattern pembuatan objek menyembunyikan logika instansiasi dari kode pemanggil.</p>
<p><strong>Singleton</strong> — Menjamin satu instance kelas dan satu titik akses global. Berguna untuk koneksi basis data atau konfigurasi; gunakan hemat karena memperkenalkan state global. <strong>Factory Method</strong> — Mendelegasikan pembuatan objek ke subclass sehingga kode klien tidak bergantung pada kelas konkret. <strong>Builder</strong> — Merakit objek kompleks langkah demi langkah, berguna saat konstruktor punya banyak parameter opsional.</p>
<h2>Structural Patterns</h2>
<p>Pattern struktur menyusun kelas dan objek menjadi bentuk yang lebih besar namun tetap fleksibel.</p>
<p><strong>Adapter</strong> — Mengubah antarmuka kelas menjadi bentuk yang diharapkan klien; misalnya membungkus API lama agar cocok dengan kontrak baru. <strong>Decorator</strong> — Menambah perilaku pada objek tanpa mengubah kelasnya, dibungkus lapis demi lapis. <strong>Facade</strong> — Menyediakan antarmuka sederhana untuk subsistem yang kompleks.</p>
<h2>Behavioral Patterns</h2>
<p>Pattern perilaku mengatur komunikasi dan pembagian tanggung jawab antar objek.</p>
<p><strong>Observer</strong> — Satu objek (subject) memberi tahu banyak observer saat state berubah; dasar dari event listener dan reactive programming. <strong>Strategy</strong> — Membungkus algoritma yang dapat dipertukarkan; misalnya strategi pembayaran berbeda dengan antarmuka sama. <strong>Command</strong> — Mengenkapsulasi permintaan sebagai objek sehingga dapat diantrekan, dijadwalkan, atau dibatalkan (undo/redo).</p>
<h2>Kapan Menggunakan Pattern?</h2>
<p>Pattern adalah alat, bukan tujuan. Terlalu memaksakan pattern membuat kode justru rumit (over-engineering). Gunakan pattern ketika masalahnya benar-benar cocok dengan pola tersebut, sederhanakan bila solusi langsung sudah cukup, dan utamakan prinsip desain (seperti SOLID) daripada katalog pattern.</p>
<h2>Pattern dalam Dunia Nyata</h2>
<p>Dependency Injection di framework modern adalah penerapan Strategy/DI; middleware Express adalah Chain of Responsibility; dan Promise di JavaScript melibatkan pola Observer. Mengenali pola membantu membaca kode framework dan berkomunikasi dengan tim lewat kosakata desain yang sama.</p>
`,
  },
];
