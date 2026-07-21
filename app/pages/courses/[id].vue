<template>
  <div class="course-detail-page container fade-in-el" v-if="course">
    <!-- Course Detail Header (Hero style) -->
    <div class="course-detail-hero glass-panel">
      <div class="hero-bg-overlay" :style="{ background: course.gradient, opacity: 0.15 }"></div>
      <div class="hero-left">
        <span class="badge badge-primary">{{ course.category }}</span>
        <h1 class="course-title">{{ course.title }}</h1>
        <p class="course-short-desc">{{ course.description }}</p>
        
        <div class="course-meta-row">
          <div class="meta-item">
            <img :src="course.instructorAvatar" alt="Instructor" class="mentor-avatar" />
            <div>
              <span class="meta-label">Dimentori Oleh</span>
              <span class="meta-val font-semibold">{{ course.instructor }}</span>
            </div>
          </div>
          <div class="meta-item">
            <div class="star-rating">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="star-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span class="meta-val font-semibold">{{ course.rating }}</span>
            </div>
            <span class="meta-label">({{ course.reviewCount }} Ulasan)</span>
          </div>
          <div class="meta-item">
            <div class="meta-val font-semibold">{{ totalLessons }} Materi</div>
            <span class="meta-label">Video & Kuis</span>
          </div>
        </div>
      </div>
      
      <!-- Right Side Card (Sticky layout on desktop) -->
      <div class="course-sticky-card glass-panel">
        <img :src="course.image" :alt="course.title" class="sticky-img" />
        <div class="sticky-body">
          <div class="price-section">
            <span class="price-free">GRATIS</span>
            <span class="price-original">Rp 450.000</span>
          </div>
          
          <div class="benefits-list">
            <div class="benefit-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><path d="M20 6 9 17l-5-5"/></svg>
              <span>{{ course.duration }} konten video</span>
            </div>
            <div class="benefit-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><path d="M20 6 9 17l-5-5"/></svg>
              <span>Akses selamanya (Lifetime)</span>
            </div>
            <div class="benefit-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><path d="M20 6 9 17l-5-5"/></svg>
              <span>Sertifikat penyelesaian</span>
            </div>
          </div>
          
          <button 
            v-if="!store.user.value.enrolledCourses.includes(course.id)"
            @click="enroll()" 
            class="btn btn-primary btn-full btn-large"
          >
            Daftar Kelas Sekarang
          </button>
          <a 
            v-else 
            :href="`/classroom/${course.id}`" 
            class="btn btn-primary btn-full btn-large"
          >
            Lanjutkan Pembelajaran
          </a>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="course-detail-main">
      <div class="main-left">
        <!-- Tab: Deskripsi -->
        <section class="content-section glass-panel">
          <h2>Tentang Kursus Ini</h2>
          <p class="description-text">{{ course.description }}</p>
          <p class="description-text">
            Dalam kelas ini, Anda akan dipandu secara bertahap mulai dari konfigurasi awal, pengenalan arsitektur modular, pembuatan komponen, pemanfaatan State, hingga evaluasi interaktif. Proyek ini didesain agar mudah dipahami secara visual dengan pendekatan modern.
          </p>
        </section>

        <!-- Tab: Kurikulum -->
        <section class="content-section glass-panel">
          <h2>Kurikulum Kelas</h2>
          <p class="curriculum-intro">Kurikulum kelas dirancang terstruktur agar memudahkan siswa berpindah dari materi satu ke materi lainnya secara runtut.</p>
          
          <div class="syllabus-chapters">
            <div class="chapter-item" v-for="(ch, idx) in course.chapters" :key="ch.id">
              <div class="chapter-header" @click="toggleChapter(idx)">
                <div class="chapter-header-left">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="chapter-arrow" :class="{ rotated: openChapters[idx] }"><path d="m9 18 6-6-6-6"/></svg>
                  <h4>{{ ch.name }}</h4>
                </div>
                <span class="chapter-lessons-count">{{ ch.lessons.length }} materi</span>
              </div>
              
              <div class="chapter-lessons" v-show="openChapters[idx]">
                <div class="lesson-row" v-for="les in ch.lessons" :key="les.id">
                  <div class="lesson-row-left">
                    <span class="lesson-type-icon">
                      <svg v-if="les.type === 'video'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                      <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
                    </span>
                    <span class="lesson-row-title">{{ les.title }}</span>
                  </div>
                  <div class="lesson-row-right">
                    <span class="completed-check-icon" v-if="store.completedLessons.value.includes(les.id)">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </span>
                    <span class="lesson-row-duration">{{ les.duration }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Tab: Mentor -->
        <section class="content-section glass-panel">
          <h2>Instruktur Kelas</h2>
          <div class="mentor-profile-box">
            <img :src="course.instructorAvatar" alt="Instructor Profile" class="mentor-profile-avatar" />
            <div class="mentor-profile-info">
              <h3>{{ course.instructor }}</h3>
              <p class="mentor-title">Senior Software Engineer & Tech Educator</p>
              <p class="mentor-bio">
                Berpengalaman lebih dari 8 tahun dalam membangun produk web skala enterprise. Aktif membagikan materi dan menjadi pembicara di berbagai konferensi teknologi berskala nasional maupun internasional.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
  <div class="course-not-found container" v-else>
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
    <h2>Kelas tidak ditemukan</h2>
    <p>Kelas yang Anda cari tidak tersedia atau telah dihapus.</p>
    <a href="/courses" class="btn btn-primary">Kembali ke Katalog</a>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '~/composables/useStore'

const route = useRoute()
const store = useStore()

const course = computed(() => {
  const courseId = route.params.id as string
  return store.courses.value.find(c => c.id === courseId || c.slug === courseId)
})

const totalLessons = computed(() => {
  if (!course.value) return 0
  return course.value.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
})

const openChapters = ref<boolean[]>([])

const toggleChapter = (index: number) => {
  openChapters.value[index] = !openChapters.value[index]
}

const enroll = () => {
  if (course.value) {
    if (!store.isLoggedIn.value) {
      store.triggerToast('Harap masuk (login) terlebih dahulu untuk mendaftar kelas ini.', 'info')
      navigateTo({
        path: '/auth',
        query: { redirect: route.fullPath }
      })
      return
    }
    store.enrollInCourse(course.value.id)
    store.triggerToast('Pendaftaran Berhasil! Membuka ruang kelas Anda...', 'success')
    // Automatically redirect to classroom
    setTimeout(() => {
      navigateTo(`/classroom/${course.value?.id}`)
    }, 1000)
  }
}

onMounted(() => {
  store.loadState()
  if (course.value) {
    openChapters.value = course.value.chapters.map((_, idx) => idx === 0)
  }
})
</script>

<style scoped>
.course-detail-page {
  padding-top: 40px;
  padding-bottom: 80px;
}

.course-detail-hero {
  position: relative;
  display: flex;
  justify-content: space-between;
  padding: 40px;
  margin-bottom: 40px;
  border-radius: var(--radius-lg);
  overflow: visible;
}

@media (max-width: 992px) {
  .course-detail-hero {
    flex-direction: column;
    padding: 24px;
    gap: 30px;
  }
}

.hero-bg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--radius-lg);
  pointer-events: none;
}

.hero-left {
  flex: 1;
  max-width: 60%;
}

@media (max-width: 992px) {
  .hero-left {
    max-width: 100%;
  }
}

.course-title {
  font-size: 2.25rem;
  font-weight: 850;
  letter-spacing: -0.02em;
  margin: 16px 0;
  line-height: 1.25;
}

@media (max-width: 576px) {
  .course-title {
    font-size: 1.75rem;
  }
}

.course-short-desc {
  font-size: 1.05rem;
  color: var(--text-secondary);
  margin-bottom: 30px;
}

.course-meta-row {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mentor-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
}

.meta-label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.meta-val {
  display: block;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.font-semibold {
  font-weight: 600;
}

.star-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #fbbf24;
}

/* Sticky Right side Card */
.course-sticky-card {
  width: 340px;
  background-color: var(--bg-secondary);
  box-shadow: var(--shadow-xl);
  border-radius: var(--radius-lg);
  overflow: hidden;
  align-self: flex-start;
  position: absolute;
  right: 40px;
  top: 40px;
  z-index: 10;
}

@media (max-width: 992px) {
  .course-sticky-card {
    position: static;
    width: 100%;
  }
}

.sticky-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.sticky-body {
  padding: 24px;
}

.price-section {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
}

.price-free {
  font-size: 1.75rem;
  font-weight: 850;
  color: rgb(var(--success));
}

.price-original {
  text-decoration: line-through;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.check-icon {
  color: rgb(var(--primary));
  flex-shrink: 0;
}

.btn-large {
  padding: 12px 24px;
  font-size: 0.95rem;
}

/* Main Content Area */
.course-detail-main {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

@media (max-width: 992px) {
  .course-detail-main {
    grid-template-columns: 1fr;
  }
}

.main-left {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.content-section {
  padding: 30px;
  border-radius: var(--radius-lg);
}

.content-section h2 {
  font-size: 1.35rem;
  margin-bottom: 20px;
  border-left: 4px solid rgb(var(--primary));
  padding-left: 12px;
  line-height: 1;
}

.description-text {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.curriculum-intro {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.syllabus-chapters {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chapter-item {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.chapter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: var(--bg-tertiary);
  cursor: pointer;
  user-select: none;
  transition: background-color var(--transition-fast);
}

.chapter-header:hover {
  background-color: var(--border-color);
}

.chapter-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
}

.chapter-arrow {
  transition: transform var(--transition-normal);
  color: var(--text-secondary);
  flex-shrink: 0;
}

.chapter-arrow.rotated {
  transform: rotate(90deg);
}

.chapter-header h4 {
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chapter-lessons-count {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
  flex-shrink: 0;
}

.chapter-lessons {
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.lesson-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px 12px 48px;
  border-bottom: 1px solid var(--border-color);
  transition: background-color var(--transition-fast);
}

.lesson-row:last-child {
  border-bottom: none;
}

.lesson-row:hover {
  background-color: var(--bg-primary);
}

.lesson-row-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lesson-type-icon {
  color: var(--text-secondary);
  display: flex;
}

.lesson-row-title {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.lesson-row-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.completed-check-icon {
  color: rgb(var(--success));
  display: flex;
}

.lesson-row-duration {
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* Mentor Profile Box */
.mentor-profile-box {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

@media (max-width: 576px) {
  .mentor-profile-box {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

.mentor-profile-avatar {
  width: 90px;
  height: 90px;
  border-radius: var(--radius-full);
  object-fit: cover;
  border: 3px solid var(--border-color);
}

.mentor-profile-info h3 {
  font-size: 1.15rem;
  margin-bottom: 4px;
}

.mentor-title {
  font-size: 0.85rem;
  color: rgb(var(--primary));
  font-weight: 600;
  margin-bottom: 12px;
}

.mentor-bio {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Course Not Found */
.course-not-found {
  text-align: center;
  padding: 120px 0;
  color: var(--text-muted);
}

.course-not-found svg {
  margin-bottom: 20px;
  color: var(--text-secondary);
}

.course-not-found h2 {
  color: var(--text-primary);
  margin-bottom: 8px;
}

.course-not-found p {
  margin-bottom: 24px;
}
</style>
