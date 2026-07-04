# Learning Management System (LMS) - Platform Kursus Online

Platform Kursus Online modern yang interaktif, scalable, dan berkinerja tinggi, terinspirasi dari Udemy dan Coursera. Dibangun menggunakan kombinasi **TypeScript** dan **Nuxt.js (Vue 3)** untuk menghadirkan pengalaman belajar yang *seamless* bagi pengguna serta struktur kode yang sangat terorganisir bagi pengembang.

---

## 🚀 Fitur Utama

* **Custom Video Player dengan Progres Otomatis**: Pemutar video kustom yang melacak waktu tonton pengguna secara real-time dan menyimpan progres belajar otomatis ke database saat video dijeda atau selesai.
* **Sistem Kuis Interaktif**: Fitur evaluasi di akhir materi atau modul untuk menguji pemahaman siswa dengan *scoring* langsung.
* **Forum Diskusi Per Materi**: Ruang tanya jawab interaktif yang disematkan langsung di bawah setiap video materi untuk mempermudah interaksi antara siswa dan mentor.
* **Halaman Profil & Sertifikat**: Halaman personal yang menampilkan pencapaian, kursus yang diikuti, serta klaim sertifikat digital setelah menyelesaikan seluruh materi kursus.

---

## 🛠️ Tech Stack & Keunggulan Sistem

* **Framework**: Nuxt.js (Vue 3) – Memanfaatkan *Directory-based Routing* dan *Auto-imports* untuk efisiensi performa dan kecepatan pengembangan.
* **Bahasa Pemrograman**: TypeScript – Menjamin keamanan tipe data (*type-safety*) dan meminimalkan *runtime error* pada fitur-fitur kompleks.
* **State Management**: Pinia / Nuxt Store – Mengelola state progres belajar, data user, dan konfigurasi aplikasi secara reaktif.

### 📁 Arsitektur Direktori Nuxt

Proyek ini memanfaatkan keunggulan struktur folder bawaan Nuxt yang rapi dan modular untuk memisahkan logika bisnis, komponen UI, dan halaman fitur:

```text
├── .nuxt/
├── assets/               # File statis seperti global CSS/SCSS dan gambar
├── components/           # Komponen UI yang reusable (Auto-imported)
│   ├── course/           # Komponen terkait materi (VideoPlayer.vue, Discussion.vue)
│   ├── quiz/             # Komponen kuis interaktif
│   └── shared/           # Komponen global (Navbar, Footer, Button)
├── composables/          # Reusable logic/hooks (useAuth, useVideoTracker)
├── layouts/              # Template layout halaman (default.vue, auth.vue, classroom.vue)
├── middleware/           # Route guards (auth.ts, checkEnrollment.ts)
├── pages/                # File-based routing
│   ├── index.vue         # Landing page
│   ├── courses/          # Halaman daftar kursus dan detail kursus
│   ├── classroom/        # Ruang belajar (Video + Kuis + Diskusi)
│   └── profile/          # Halaman profil dan sertifikat
├── server/               # Nuxt Server Routes / API endpoints
├── types/                # Definisi TypeScript interface & types
├── app.vue               # Root component
├── nuxt.config.ts        # Konfigurasi utama Nuxt.js
└── tsconfig.json         # Konfigurasi TypeScript
