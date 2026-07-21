<template>
  <div class="courses-page container fade-in-el">
    <!-- Header -->
    <header class="courses-header">
      <h1>Katalog Kursus Premium</h1>
      <p class="subtitle">Pilih kelas yang paling sesuai dengan kebutuhan karir Anda dan mulailah belajar secara instan.</p>
    </header>

    <!-- Filters Section -->
    <section class="filters-section glass-panel">
      <!-- Search Input -->
      <div class="search-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="search-icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Cari kursus atau mentor..." 
          class="search-input"
        />
      </div>

      <!-- Categories Filter -->
      <div class="categories-tabs">
        <button 
          v-for="cat in categories" 
          :key="cat" 
          class="cat-tab-btn" 
          :class="{ active: selectedCategory === cat }"
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Courses Grid -->
    <section class="courses-list-section">
      <div class="no-results" v-if="filteredCourses.length === 0">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="12" y2="12"/></svg>
        <h3>Tidak ada kursus ditemukan</h3>
        <p>Silakan gunakan kata kunci lain atau pilih kategori berbeda.</p>
      </div>

      <div class="courses-grid" v-else>
        <div class="course-card glass-panel" v-for="course in filteredCourses" :key="course.id">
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
                <span>{{ course.rating }}</span>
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '~/composables/useStore'

const store = useStore()
const route = useRoute()

const searchQuery = ref('')
const selectedCategory = ref('Semua')

const categories = ['Semua', 'Web Development', 'Design']

const selectCategory = (category: string) => {
  selectedCategory.value = category
}

const filteredCourses = computed(() => {
  return store.courses.value.filter(course => {
    const matchesCategory = selectedCategory.value === 'Semua' || course.category === selectedCategory.value
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})

const enroll = (courseId: string) => {
  if (!store.isLoggedIn.value) {
    store.triggerToast('Harap masuk (login) terlebih dahulu untuk mendaftar kelas.', 'info')
    navigateTo('/auth')
    return
  }
  store.enrollInCourse(courseId)
  store.triggerToast('Berhasil mendaftar di kelas! Selamat belajar!', 'success')
}

onMounted(() => {
  store.loadState()
  if (route.query.category) {
    selectedCategory.value = route.query.category as string
  }
})
</script>

<style scoped>
.courses-page {
  padding-top: 40px;
  padding-bottom: 80px;
}

.courses-header {
  margin-bottom: 40px;
  text-align: center;
}

.courses-header h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 12px;
}

.courses-header .subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

.filters-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  gap: 20px;
  margin-bottom: 40px;
}

@media (max-width: 768px) {
  .filters-section {
    flex-direction: column;
    align-items: stretch;
  }
}

.search-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  padding: 10px 16px;
  border-radius: var(--radius-md);
  flex: 1;
  max-width: 400px;
  transition: all var(--transition-fast);
}

.search-box:focus-within {
  border-color: rgb(var(--primary));
  box-shadow: 0 0 0 2px rgba(var(--primary), 0.1);
  background-color: var(--bg-secondary);
}

.search-icon {
  color: var(--text-muted);
}

.search-input {
  border: none;
  background: none;
  outline: none;
  width: 100%;
  color: var(--text-primary);
}

.categories-tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 2px;
}

.cat-tab-btn {
  background-color: var(--bg-tertiary);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  padding: 8px 16px;
  font-weight: 600;
  font-size: 0.85rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.cat-tab-btn:hover {
  background-color: var(--border-color);
  color: var(--text-primary);
}

.cat-tab-btn.active {
  background-color: rgb(var(--primary));
  color: white;
  border-color: rgb(var(--primary));
}

.no-results {
  text-align: center;
  padding: 80px 0;
  color: var(--text-muted);
}

.no-results svg {
  margin-bottom: 20px;
}

.no-results h3 {
  color: var(--text-primary);
  margin-bottom: 8px;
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
</style>
