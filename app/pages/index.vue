<template>
  <div class="landing-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container hero-container fade-in-el">
        <div class="hero-content">
          <span class="badge badge-primary hero-badge">🚀 Platform Pembelajaran Masa Depan</span>
          <h1 class="hero-title">Kuasai Keahlian Baru Dengan Pengalaman Belajar <span>Interaktif</span></h1>
          <p class="hero-desc">
            Akses materi kursus premium dengan video player otomatis, evaluasi kuis real-time, dan forum diskusi aktif. Terinspirasi dari standar industri global.
          </p>
          <div class="hero-actions">
            <a href="/courses" class="btn btn-primary btn-lg-padding">Mulai Belajar Sekarang</a>
            <a href="#popular-courses" class="btn btn-secondary btn-lg-padding">Jelajahi Kursus</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="visual-card glass-panel">
            <div class="card-header-bar">
              <span class="dot red-dot"></span>
              <span class="dot yellow-dot"></span>
              <span class="dot green-dot"></span>
            </div>
            <div class="visual-body">
              <div class="mock-video-player">
                <div class="play-button-mock">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                </div>
                <div class="mock-video-progress">
                  <span class="curr-time">02:15</span>
                  <div class="progress-bar-mock"><div class="fill" style="width: 60%"></div></div>
                  <span class="total-time">03:45</span>
                </div>
              </div>
              <div class="mock-quiz">
                <div class="quiz-check-item success">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  <span>Progres Otomatis Tersinkron!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section container">
      <div class="stats-grid">
        <div class="stat-card glass-panel fade-in-el">
          <h3>2+</h3>
          <p>Kursus Unggulan</p>
        </div>
        <div class="stat-card glass-panel fade-in-el">
          <h3>10+</h3>
          <p>Materi Video & Kuis</p>
        </div>
        <div class="stat-card glass-panel fade-in-el">
          <h3>100%</h3>
          <p>Sertifikat Digital</p>
        </div>
      </div>
    </section>

    <!-- Popular Courses Section -->
    <section id="popular-courses" class="courses-section container">
      <div class="section-header">
        <h2>Kursus Populer Terlaris</h2>
        <p>Tingkatkan skill Anda secara terarah dengan mentor ahli berpengalaman di bidangnya.</p>
      </div>

      <div class="courses-grid">
        <div class="course-card glass-panel" v-for="course in store.courses.value" :key="course.id">
          <div class="course-image-wrapper">
            <img :src="course.image" :alt="course.title" class="course-img" />
            <div class="course-gradient-overlay" :style="{ background: course.gradient, opacity: 0.15 }"></div>
            <span class="badge course-cat-badge">{{ course.category }}</span>
          </div>
          <div class="course-body">
            <h3 class="course-card-title">{{ course.title }}</h3>
            <div class="course-meta">
              <div class="instructor-info">
                <img :src="course.instructorAvatar" alt="Instructor" class="inst-avatar" />
                <span>{{ course.instructor }}</span>
              </div>
              <div class="rating-info">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="star-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span>{{ course.rating }} ({{ course.reviewCount }})</span>
              </div>
            </div>
            <p class="course-desc-short">{{ course.description }}</p>
            <div class="course-footer">
              <div class="course-duration">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>{{ course.duration }}</span>
              </div>
              
              <!-- Progress Indicator if Enrolled -->
              <div class="progress-box" v-if="store.user.value.enrolledCourses.includes(course.id)">
                <div class="progress-label">Progres: {{ store.getCourseProgress(course.id) }}%</div>
                <div class="progress-bar"><div class="progress-fill" :style="{ width: store.getCourseProgress(course.id) + '%' }"></div></div>
              </div>
            </div>
            
            <div class="course-action-buttons">
              <a :href="`/courses/${course.id}`" class="btn btn-secondary btn-full">Lihat Detail</a>
              <button 
                v-if="!store.user.value.enrolledCourses.includes(course.id)"
                @click="enroll(course.id)" 
                class="btn btn-primary btn-full"
              >
                Ikuti Kursus
              </button>
              <a 
                v-else 
                :href="`/classroom/${course.id}`" 
                class="btn btn-primary btn-full"
              >
                Lanjutkan Belajar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid Section -->
    <section class="features-section">
      <div class="container">
        <div class="section-header text-center">
          <h2>Fitur Unggulan Sistem</h2>
          <p>Meningkatkan efisiensi dan pengalaman belajar interaktif yang terintegrasi secara total.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card glass-panel">
            <div class="feat-icon primary-color">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            </div>
            <h3>Custom Video Player & Progres</h3>
            <p>Mampu mengingat posisi tontonan terakhir siswa dan secara otomatis menyimpan progres ketika materi diselesaikan.</p>
          </div>
          <div class="feature-card glass-panel">
            <div class="feat-icon secondary-color">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3>Kuis Interaktif Evaluasi</h3>
            <p>Evaluasi di akhir modul dengan score langsung serta kalkulasi tingkat kelulusan untuk syarat klaim sertifikat.</p>
          </div>
          <div class="feature-card glass-panel">
            <div class="feat-icon accent-color">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h3>Forum Diskusi Fleksibel</h3>
            <p>Berinteraksi langsung dengan instruktur dan siswa lain per video materi untuk mempermudah tanya-jawab real-time.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Call To Action Section -->
    <section class="cta-section container">
      <div class="cta-banner glass-panel">
        <div class="cta-content">
          <h2>Siap Mengubah Karir Anda?</h2>
          <p>Mulai perjalanan belajar Anda hari ini secara gratis. Dapatkan materi berkualitas dunia dengan sertifikasi digital eksklusif.</p>
          <a href="/courses" class="btn btn-primary btn-lg-padding">Lihat Katalog Kursus</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useStore } from '~/composables/useStore'

const store = useStore()

const enroll = (courseId: string) => {
  if (!store.isLoggedIn.value) {
    store.triggerToast('Harap masuk (login) terlebih dahulu untuk mendaftar kelas.', 'info')
    navigateTo('/auth')
    return
  }
  store.enrollInCourse(courseId)
  store.triggerToast('Berhasil mendaftar di kelas! Selamat belajar!', 'success')
}
</script>

<style scoped>
.landing-page {
  padding-bottom: 40px;
}

/* Hero Section */
.hero-section {
  padding: 80px 0;
  background: radial-gradient(circle at 10% 20%, rgba(var(--primary), 0.08) 0%, rgba(var(--secondary), 0.03) 90%);
  min-height: calc(85vh - 72px);
  display: flex;
  align-items: center;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 40px;
}

@media (max-width: 992px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

.hero-badge {
  margin-bottom: 20px;
  display: inline-flex;
}

.hero-title {
  font-size: 3rem;
  font-weight: 850;
  letter-spacing: -0.03em;
  margin-bottom: 20px;
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2.2rem;
  }
}

.hero-title span {
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-desc {
  font-size: 1.15rem;
  color: var(--text-secondary);
  margin-bottom: 35px;
  max-width: 540px;
}

@media (max-width: 992px) {
  .hero-desc {
    margin-left: auto;
    margin-right: auto;
  }
}

.hero-actions {
  display: flex;
  gap: 16px;
}

@media (max-width: 992px) {
  .hero-actions {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .hero-actions {
    flex-direction: column;
  }
}

.btn-lg-padding {
  padding: 14px 28px;
  font-size: 1rem;
}

.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.visual-card {
  width: 100%;
  max-width: 480px;
  height: 320px;
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  animation: pulse-glow 6s infinite alternate;
}

.card-header-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
}

.red-dot { background-color: #ff5f56; }
.yellow-dot { background-color: #ffbd2e; }
.green-dot { background-color: #27c93f; }

.visual-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mock-video-player {
  flex: 1;
  background: #1e293b;
  border-radius: var(--radius-md);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-button-mock {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-full);
  background-color: rgb(var(--primary));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 3px;
  box-shadow: 0 4px 15px rgba(var(--primary), 0.4);
}

.mock-video-progress {
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #94a3b8;
  font-size: 0.75rem;
}

.progress-bar-mock {
  flex: 1;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-bar-mock .fill {
  height: 100%;
  background-color: rgb(var(--primary));
}

.mock-quiz {
  background: rgba(var(--primary), 0.05);
  border: 1px dashed rgba(var(--primary), 0.2);
  padding: 12px;
  border-radius: var(--radius-md);
  display: flex;
  justify-content: center;
}

.quiz-check-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 0.85rem;
}

.quiz-check-item.success {
  color: rgb(var(--success));
}

/* Stats Section */
.stats-section {
  margin-top: -40px;
  position: relative;
  z-index: 10;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  padding: 30px;
  text-align: center;
  border-radius: var(--radius-lg);
}

.stat-card h3 {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 5px;
}

.stat-card p {
  color: var(--text-secondary);
  font-weight: 500;
}

/* Courses Section */
.courses-section {
  margin-top: 100px;
}

.section-header {
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 2.25rem;
  margin-bottom: 8px;
}

.section-header p {
  color: var(--text-secondary);
  font-size: 1.05rem;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 30px;
}

@media (max-width: 480px) {
  .courses-grid {
    grid-template-columns: 1fr;
  }
}

.course-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-lg);
  transition: transform var(--transition-normal), border-color var(--transition-normal);
}

.course-card:hover {
  transform: translateY(-5px);
  border-color: var(--border-hover);
}

.course-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.course-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.course-card:hover .course-img {
  transform: scale(1.05);
}

.course-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.course-cat-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  font-size: 0.7rem;
  padding: 4px 8px;
}

.course-body {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.course-card-title {
  font-size: 1.15rem;
  line-height: 1.4;
  margin-bottom: 12px;
  height: 52px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.course-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.instructor-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.inst-avatar {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
}

.instructor-info span {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.rating-info {
  display: flex;
  align-items: center;
  gap: 4px;
}

.star-icon {
  color: #fbbf24;
}

.rating-info span {
  font-size: 0.85rem;
  font-weight: 600;
}

.course-desc-short {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 60px;
}

.course-footer {
  margin-top: auto;
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.course-duration {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: 0.85rem;
}

.progress-box {
  width: 50%;
}

.progress-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgb(var(--primary));
  margin-bottom: 4px;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: rgb(var(--primary));
}

.course-action-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.btn-full {
  width: 100%;
}

/* Features Section */
.features-section {
  margin-top: 100px;
  padding: 80px 0;
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  transition: all var(--transition-normal);
}

.text-center {
  text-align: center;
}

.text-center p {
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 50px;
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  padding: 40px 30px;
  text-align: center;
  border-radius: var(--radius-lg);
  transition: transform var(--transition-normal);
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feat-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

.feat-icon.primary-color {
  background-color: var(--primary-light);
  color: rgb(var(--primary));
}

.feat-icon.secondary-color {
  background-color: var(--secondary-light);
  color: rgb(var(--secondary));
}

.feat-icon.accent-color {
  background-color: rgba(236, 72, 153, 0.1);
  color: rgb(var(--accent));
}

.feature-card h3 {
  font-size: 1.25rem;
  margin-bottom: 12px;
}

.feature-card p {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

/* CTA Section */
.cta-section {
  margin-top: 100px;
}

.cta-banner {
  background: linear-gradient(135deg, rgba(var(--primary), 0.9) 0%, rgba(var(--secondary), 0.9) 100%);
  color: white;
  border: none;
  padding: 60px 40px;
  border-radius: var(--radius-lg);
  text-align: center;
}

.cta-content h2 {
  color: white;
  font-size: 2.25rem;
  margin-bottom: 16px;
}

.cta-content p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto 30px;
}

.cta-content .btn-primary {
  background-color: white;
  color: rgb(var(--primary));
}

.cta-content .btn-primary:hover {
  background-color: rgba(255, 255, 255, 0.9);
}
</style>
