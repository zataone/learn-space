<template>
  <div class="profile-page container fade-in-el">
    <div class="profile-grid">
      <!-- Left Column: User Profile Card -->
      <aside class="profile-sidebar-card glass-panel">
        <div class="avatar-edit-wrapper">
          <img :src="store.user.value.avatar" alt="Profile avatar" class="profile-large-avatar" />
          <span class="user-level-badge">PRO MEMBER</span>
        </div>
        <div class="user-details-text">
          <h2>{{ store.user.value.name }}</h2>
          <p class="user-email">zain.developer@learnspace.com</p>
          <p class="user-role">Siswa & Frontend Developer</p>
        </div>

        <div class="profile-quick-actions">
          <div class="action-edit-form">
            <label for="edit-name">Ubah Nama Tampilan:</label>
            <div class="edit-input-row">
              <input 
                id="edit-name"
                type="text" 
                v-model="editName" 
                placeholder="Nama Anda"
                class="edit-input"
              />
              <button class="btn btn-primary btn-sm" @click="saveName">Simpan</button>
            </div>
          </div>
        </div>
      </aside>

      <!-- Right Column: Stats and Courses -->
      <main class="profile-main-content">
        <!-- Stats summary row -->
        <section class="stats-overview-grid">
          <div class="stat-box glass-panel">
            <span class="stat-num">{{ store.user.value.enrolledCourses.length }}</span>
            <span class="stat-lbl">Kelas Diikuti</span>
          </div>
          <div class="stat-box glass-panel">
            <span class="stat-num">{{ store.user.value.completedCourses.length }}</span>
            <span class="stat-lbl">Kelas Selesai</span>
          </div>
          <div class="stat-box glass-panel">
            <span class="stat-num">{{ store.user.value.hoursLearned }} Jam</span>
            <span class="stat-lbl">Durasi Belajar</span>
          </div>
        </section>

        <!-- Course Progression & Certificate section -->
        <section class="profile-section glass-panel">
          <h2>Progres Kelas & Sertifikat</h2>
          <p class="section-intro">Kelola progres belajar Anda dan klaim sertifikat kelulusan digital setelah menyelesaikan 100% materi kursus.</p>

          <div class="profile-courses-list" v-if="enrolledCoursesData.length > 0">
            <div class="profile-course-item" v-for="course in enrolledCoursesData" :key="course.id">
              <div class="item-left">
                <img :src="course.image" :alt="course.title" class="course-thumbnail" />
                <div class="item-details">
                  <h4>{{ course.title }}</h4>
                  <p class="item-instructor">Mentor: {{ course.instructor }}</p>
                  
                  <!-- Progress bar -->
                  <div class="item-progress-row">
                    <div class="item-progress-track">
                      <div class="item-progress-fill" :style="{ width: store.getCourseProgress(course.id) + '%' }"></div>
                    </div>
                    <span class="item-progress-text font-semibold">{{ store.getCourseProgress(course.id) }}%</span>
                  </div>
                </div>
              </div>
              
              <!-- Action Button / Certificate State -->
              <div class="item-actions">
                <!-- If progress is 100% -->
                <button 
                  v-if="store.getCourseProgress(course.id) === 100" 
                  class="btn btn-success-style"
                  @click="openCert(course)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/></svg>
                  Klaim Sertifikat
                </button>
                
                <!-- Locked / Learn More -->
                <a 
                  v-else 
                  :href="`/classroom/${course.id}`" 
                  class="btn btn-primary btn-sm"
                >
                  Lanjutkan Belajar
                </a>
              </div>
            </div>
          </div>
          
          <div class="empty-courses" v-else>
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
            <p>Anda belum terdaftar di kelas mana pun.</p>
            <a href="/courses" class="btn btn-primary btn-sm">Jelajahi Katalog</a>
          </div>
        </section>
      </main>
    </div>

    <!-- Certificate View Modal Component -->
    <CertificateView 
      v-if="isCertOpen" 
      :student-name="store.user.value.name"
      :course-title="selectedCourse?.title || ''"
      :course-id="selectedCourse?.id || ''"
      :instructor-name="selectedCourse?.instructor || ''"
      :certificate-id="activeCertificateId"
      @close="isCertOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useStore, type Course } from '~/composables/useStore'
import CertificateView from '~/components/profile/CertificateView.vue'

const store = useStore()

const editName = ref('')
const isCertOpen = ref(false)
const selectedCourse = ref<Course | null>(null)

const enrolledCoursesData = computed(() => {
  return store.courses.value.filter(c => store.user.value.enrolledCourses.includes(c.id))
})

const saveName = () => {
  if (editName.value.trim()) {
    store.user.value.name = editName.value.trim()
    // Sync store changes to local storage
    if (import.meta.client) {
      localStorage.setItem('learn_space_user', JSON.stringify(store.user.value))
    }
    store.triggerToast('Nama berhasil diubah!', 'success')
  }
}

const openCert = (course: Course) => {
  selectedCourse.value = course
  isCertOpen.value = true
}

const activeCertificateId = computed(() => {
  if (!selectedCourse.value) return ''
  const courseId = selectedCourse.value.id
  
  if (!store.user.value.certificates) {
    store.user.value.certificates = {}
  }
  
  if (!store.user.value.certificates[courseId]) {
    const cleanId = courseId.replace('course-', '').toUpperCase()
    const hash = Math.random().toString(36).substr(2, 6).toUpperCase()
    store.user.value.certificates[courseId] = `LS-${cleanId}-${hash}`
    if (import.meta.client) {
      localStorage.setItem('learn_space_user', JSON.stringify(store.user.value))
    }
  }
  
  return store.user.value.certificates[courseId]
})

onMounted(() => {
  store.loadState()
  editName.value = store.user.value.name
})
</script>

<style scoped>
.profile-page {
  padding-top: 40px;
  padding-bottom: 80px;
}

.profile-grid {
  display: grid;
  grid-template-columns: 1fr 2.5fr;
  gap: 30px;
  align-items: flex-start;
}

@media (max-width: 992px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}

/* Left Profile Card */
.profile-sidebar-card {
  padding: 40px 24px;
  border-radius: var(--radius-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-edit-wrapper {
  position: relative;
  margin-bottom: 20px;
}

.profile-large-avatar {
  width: 120px;
  height: 120px;
  border-radius: var(--radius-full);
  object-fit: cover;
  border: 4px solid rgb(var(--primary));
  box-shadow: var(--shadow-md);
}

.user-level-badge {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  color: white;
  font-size: 0.65rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  box-shadow: 0 2px 6px rgba(var(--primary), 0.3);
}

.user-details-text h2 {
  font-size: 1.35rem;
  margin-bottom: 4px;
}

.user-email {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.user-role {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: 30px;
}

.profile-quick-actions {
  border-top: 1px solid var(--border-color);
  padding-top: 24px;
  width: 100%;
}

.action-edit-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
}

.action-edit-form label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.edit-input-row {
  display: flex;
  gap: 8px;
}

.edit-input {
  flex: 1;
  padding: 8px 12px;
  font-size: 0.85rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background-color: var(--bg-tertiary);
  outline: none;
  color: var(--text-primary);
  width: 100%;
}

.edit-input:focus {
  border-color: rgb(var(--primary));
  background-color: var(--bg-secondary);
}

.btn-sm {
  padding: 8px 14px;
  font-size: 0.8rem;
}

/* Stats Overview */
.stats-overview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

@media (max-width: 576px) {
  .stats-overview-grid {
    grid-template-columns: 1fr;
  }
}

.stat-box {
  padding: 24px;
  text-align: center;
  border-radius: var(--radius-lg);
}

.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  color: rgb(var(--primary));
  line-height: 1.2;
}

.stat-lbl {
  display: block;
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
}

/* Course Progress */
.profile-section {
  padding: 30px;
  border-radius: var(--radius-lg);
}

.profile-section h2 {
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.profile-section .section-intro {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 30px;
}

.profile-courses-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-course-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: var(--bg-secondary);
  gap: 20px;
  transition: border-color var(--transition-fast);
}

.profile-course-item:hover {
  border-color: var(--border-hover);
}

@media (max-width: 768px) {
  .profile-course-item {
    flex-direction: column;
    align-items: stretch;
  }
}

.item-left {
  display: flex;
  gap: 16px;
  align-items: center;
  flex: 1;
}

@media (max-width: 576px) {
  .item-left {
    flex-direction: column;
    align-items: flex-start;
  }
}

.course-thumbnail {
  width: 90px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}

.item-details {
  flex: 1;
}

.item-details h4 {
  font-size: 0.95rem;
  margin-bottom: 4px;
}

.item-instructor {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.item-progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 300px;
}

.item-progress-track {
  flex: 1;
  height: 6px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.item-progress-fill {
  height: 100%;
  background-color: rgb(var(--primary));
}

.item-progress-text {
  font-size: 0.8rem;
  color: rgb(var(--primary));
}

.item-actions {
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .item-actions {
    display: flex;
    justify-content: flex-end;
  }
}

.btn-success-style {
  background-color: var(--success-light);
  color: rgb(var(--success));
  border: 1px solid rgba(var(--success), 0.2);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-weight: 600;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-size: 0.8rem;
  transition: all var(--transition-fast);
}

.btn-success-style:hover {
  background-color: rgb(var(--success));
  color: white;
}

.empty-courses {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-courses svg {
  color: var(--text-secondary);
}

.font-semibold {
  font-weight: 600;
}
</style>
