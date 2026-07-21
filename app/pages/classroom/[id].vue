<template>
  <NuxtLayout name="classroom" v-if="course">
    <!-- CASE A: User is enrolled -->
    <div class="classroom-container" v-if="store.user.value.enrolledCourses.includes(course.id)">
      <!-- Main Content Left (Video / Quiz + Tabs) -->
      <div class="classroom-main-content">
        <!-- Content Display Area -->
        <div class="content-display-window">
          <div v-if="activeLesson.id && activeLesson.type === 'video'" class="video-player-wrapper">
            <VideoPlayer 
              :src="activeLesson.videoUrl || ''"
              :course-id="course.id"
              :lesson-id="activeLesson.id"
              @completed="onLessonCompleted"
            />
          </div>
          <div v-else-if="activeLesson.id && activeLesson.type === 'quiz'" class="quiz-player-wrapper glass-panel">
            <QuizSystem 
              :quiz-id="activeLesson.quizId || ''"
              :course-id="course.id"
              :lesson-id="activeLesson.id"
              @completed="onLessonCompleted"
            />
          </div>
        </div>

        <!-- Details & Discussion Tabs below player -->
        <div class="tabs-area glass-panel">
          <div class="tab-headers">
            <button 
              class="tab-btn" 
              :class="{ active: activeTab === 'about' }"
              @click="activeTab = 'about'"
            >
              Tentang Materi
            </button>
            <button 
              class="tab-btn" 
              :class="{ active: activeTab === 'discuss' }"
              @click="activeTab = 'discuss'"
            >
              Forum Diskusi ({{ lessonDiscussionsCount }})
            </button>
          </div>

          <div class="tab-content">
            <!-- Tab: About Lesson -->
            <div class="tab-about" v-if="activeTab === 'about'">
              <h3 class="lesson-active-title">{{ activeLesson.title }}</h3>
              <div class="lesson-meta-info">
                <span class="badge badge-primary">{{ activeLesson.type }}</span>
                <span class="lesson-dur">Durasi/Info: {{ activeLesson.duration }}</span>
              </div>
              <p class="lesson-active-desc">
                {{ course.description }}
              </p>
              <div class="classroom-instructions-alert">
                <h5>💡 Tips Belajar Interaktif:</h5>
                <p>Nonton video hingga akhir untuk mencatat progres otomatis ke sistem. Untuk materi Kuis, Anda harus menjawab minimal 80% dengan benar untuk menyelesaikan materi.</p>
              </div>
            </div>

            <!-- Tab: Discussion -->
            <div class="tab-discussion" v-else-if="activeTab === 'discuss'">
              <Discussion :lesson-id="activeLesson.id" />
            </div>
          </div>
        </div>
      </div>

      <!-- Syllabus Sidebar Right -->
      <aside class="classroom-sidebar glass-panel">
        <div class="sidebar-header-progress">
          <div class="prog-row">
            <h4>Progres Kursus</h4>
            <span class="prog-percent font-semibold">{{ courseProgress }}%</span>
          </div>
          <div class="prog-bar-track">
            <div class="prog-bar-fill" :style="{ width: courseProgress + '%' }"></div>
          </div>
        </div>

        <div class="sidebar-curriculum-scroll">
          <div class="sidebar-chapter" v-for="ch in course.chapters" :key="ch.id">
            <h5 class="sidebar-chapter-title">{{ ch.name }}</h5>
            
            <div class="sidebar-lessons-list">
              <button 
                v-for="les in ch.lessons" 
                :key="les.id" 
                class="sidebar-lesson-item"
                :class="{ 
                  active: activeLesson.id === les.id,
                  'locked-lesson': isLessonLocked(les.id)
                }"
                :disabled="isLessonLocked(les.id)"
                @click="selectLesson(les)"
              >
                <!-- Lesson Completed Indicator -->
                <span class="lesson-status-indicator" :class="{ 
                  completed: store.completedLessons.value.includes(les.id),
                  'is-locked': isLessonLocked(les.id)
                }">
                  <svg v-if="isLessonLocked(les.id)" xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <svg v-else-if="store.completedLessons.value.includes(les.id)" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  <span class="dot-indicator" v-else></span>
                </span>

                <div class="lesson-btn-details">
                  <span class="lesson-btn-title">{{ les.title }}</span>
                  <div class="lesson-btn-meta">
                    <span class="btn-meta-icon">
                      <svg v-if="les.type === 'video'" xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                      <svg v-else xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </span>
                    <span>{{ les.duration }}</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <!-- CASE B: Access Locked (Not Enrolled) -->
    <div class="classroom-locked-container container fade-in-el" v-else>
      <div class="locked-card glass-panel text-center">
        <div class="lock-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lock-svg"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h2>Akses Ruang Kelas Terkunci</h2>
        <p class="locked-desc">Anda belum terdaftar di kelas <strong>"{{ course.title }}"</strong>. Untuk mengakses materi video pembelajaran, kuis evaluasi, dan forum diskusi aktif, silakan daftarkan diri Anda.</p>
        
        <div class="course-benefits-preview">
          <h5>🔑 Benefit Pembelajaran Kelas:</h5>
          <ul>
            <li>Akses penuh ke {{ totalLessonsCount }} materi video & kuis</li>
            <li>Pelacakan progres otomatis real-time</li>
            <li>Konsultasi aktif di forum diskusi materi</li>
            <li>Sertifikat kompetensi digital eksklusif</li>
          </ul>
        </div>

        <div class="locked-actions">
          <a :href="`/courses/${course.id}`" class="btn btn-secondary">Lihat Detail Kelas</a>
          <button class="btn btn-primary" @click="enrollNow">Daftar & Mulai Belajar</button>
        </div>
      </div>
    </div>

    <!-- Celebration Modal (Course Completed 100%) -->
    <div class="celebration-modal-backdrop" v-if="isCelebrationOpen" @click.self="isCelebrationOpen = false">
      <div class="celebration-modal-content glass-panel text-center fade-in-el">
        <div class="trophy-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="trophy-icon"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a5 5 0 0 0-5 5v3.5a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z"/></svg>
        </div>
        <h2>Selamat! Kelas Selesai 100%</h2>
        <p class="celebrate-text">Luar biasa! Anda telah menyelesaikan seluruh video pembelajaran dan kuis evaluasi pada kelas:</p>
        <h4 class="completed-course-title">"{{ course.title }}"</h4>
        <p class="award-text">Sertifikat kelulusan digital Anda telah diterbitkan secara resmi. Silakan klaim sertifikat Anda sekarang.</p>

        <div class="celebration-actions">
          <button class="btn btn-secondary" @click="isCelebrationOpen = false">Nanti Saja</button>
          <a href="/profile" class="btn btn-primary">Klaim Sertifikat Anda</a>
        </div>
      </div>
    </div>
  </NuxtLayout>
  <div class="classroom-not-found container" v-else>
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
    <h2>Kelas tidak tersedia</h2>
    <p>Kelas yang Anda cari tidak dapat ditemukan.</p>
    <a href="/courses" class="btn btn-primary">Kembali ke Katalog</a>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore, type Course, type Lesson } from '~/composables/useStore'
import VideoPlayer from '~/components/course/VideoPlayer.vue'
import Discussion from '~/components/course/Discussion.vue'
import QuizSystem from '~/components/quiz/QuizSystem.vue'

// Page options
definePageMeta({
  layout: false // Handled manually using NuxtLayout tag for conditional loading
})

const route = useRoute()
const store = useStore()

// State
const activeLesson = ref<Lesson>({ id: '', title: 'Memuat...', type: 'video', duration: '' })
const activeTab = ref<'about' | 'discuss'>('about')
const isCelebrationOpen = ref(false)

const course = computed(() => {
  const courseId = route.params.id as string
  return store.courses.value.find(c => c.id === courseId || c.slug === courseId)
})

const courseProgress = computed(() => {
  if (!course.value) return 0
  return store.getCourseProgress(course.value.id)
})

const totalLessonsCount = computed(() => {
  if (!course.value) return 0
  return course.value.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
})

const lessonDiscussionsCount = computed(() => {
  const discussionsList = store.discussions.value[activeLesson.value.id] || []
  return discussionsList.length
})

const isLessonLocked = (lessonId: string): boolean => {
  if (!course.value) return true
  
  // Flatten all lessons across chapters
  const allLessons: Lesson[] = []
  course.value.chapters.forEach(ch => {
    ch.lessons.forEach(l => {
      allLessons.push(l)
    })
  })
  
  const index = allLessons.findIndex(l => l.id === lessonId)
  if (index <= 0) return false
  
  // Locked if the previous lesson is not completed
  const prevLesson = allLessons[index - 1]
  return !store.completedLessons.value.includes(prevLesson.id)
}

const selectLesson = (lesson: Lesson) => {
  activeLesson.value = lesson
}

const enrollNow = () => {
  if (course.value) {
    store.enrollInCourse(course.value.id)
    // After enrollment, initialize the first active lesson
    if (course.value.chapters.length > 0 && course.value.chapters[0].lessons.length > 0) {
      activeLesson.value = course.value.chapters[0].lessons[0]
    }
  }
}

// Sequential Auto-Advance logic
const autoAdvance = () => {
  if (!course.value) return

  // Flatten lessons into a single list
  const allLessons: Lesson[] = []
  course.value.chapters.forEach(ch => {
    ch.lessons.forEach(l => {
      allLessons.push(l)
    })
  })

  // Find active index
  const activeIndex = allLessons.findIndex(l => l.id === activeLesson.value.id)

  if (activeIndex !== -1 && activeIndex < allLessons.length - 1) {
    const nextLesson = allLessons[activeIndex + 1]
    
    // Auto advance after 1.5 seconds
    setTimeout(() => {
      activeLesson.value = nextLesson
      store.triggerToast(`Maju otomatis ke materi berikutnya: "${nextLesson.title}"`, 'info')
    }, 1500)
  } else {
    // Last lesson completed! If progress is 100%, trigger Celebration modal
    setTimeout(() => {
      if (courseProgress.value === 100) {
        isCelebrationOpen.value = true
      }
    }, 1200)
  }
}

const onLessonCompleted = () => {
  if (course.value) {
    store.completeLesson(course.value.id, activeLesson.value.id)
    autoAdvance()
  }
}

onMounted(() => {
  store.loadState()
  
  if (course.value) {
    // Redirect if not enrolled to prevent unauthorized access
    if (!store.user.value.enrolledCourses.includes(course.value.id)) {
      store.triggerToast('Silakan daftar kelas terlebih dahulu untuk masuk ke ruang belajar.', 'info')
      navigateTo(`/courses/${course.value.id}`)
      return
    }

    // Set first active lesson
    if (course.value.chapters.length > 0 && course.value.chapters[0].lessons.length > 0) {
      activeLesson.value = course.value.chapters[0].lessons[0]
    }
  }
})
</script>

<style scoped>
.classroom-container {
  display: flex;
  height: 100%;
  overflow: hidden;
}

@media (max-width: 992px) {
  .classroom-container {
    flex-direction: column;
    overflow-y: auto;
  }
}

/* Left panel style */
.classroom-main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  gap: 20px;
}

@media (max-width: 992px) {
  .classroom-main-content {
    height: auto;
    overflow-y: visible;
  }
}

.content-display-window {
  width: 100%;
  background-color: var(--bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.quiz-player-wrapper {
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Tab menu */
.tabs-area {
  border-radius: var(--radius-lg);
}

.tab-headers {
  display: flex;
  border-bottom: 1px solid var(--border-color);
  padding: 0 16px;
}

.tab-btn {
  background: none;
  border: none;
  padding: 16px 20px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-secondary);
  cursor: pointer;
  position: relative;
  transition: color var(--transition-fast);
}

.tab-btn:hover {
  color: rgb(var(--primary));
}

.tab-btn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background-color: rgb(var(--primary));
  transition: width var(--transition-fast);
}

.tab-btn.active {
  color: rgb(var(--primary));
}

.tab-btn.active::after {
  width: 100%;
}

.tab-content {
  padding: 24px;
}

.lesson-active-title {
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.lesson-meta-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.lesson-dur {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
}

.lesson-active-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}

.classroom-instructions-alert {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  padding: 16px;
  border-radius: var(--radius-md);
}

.classroom-instructions-alert h5 {
  font-size: 0.9rem;
  margin-bottom: 6px;
  color: rgb(var(--primary));
}

.classroom-instructions-alert p {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

/* Sidebar panel styling */
.classroom-sidebar {
  width: 320px;
  height: 100%;
  border-radius: 0;
  border-top: none;
  border-bottom: none;
  border-right: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  flex-shrink: 0;
}

@media (max-width: 992px) {
  .classroom-sidebar {
    width: 100%;
    height: auto;
    border-left: none;
    border-top: 1px solid var(--border-color);
  }
}

.sidebar-header-progress {
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.prog-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.prog-row h4 {
  font-size: 0.95rem;
}

.prog-percent {
  font-size: 0.9rem;
  color: rgb(var(--primary));
}

.prog-bar-track {
  width: 100%;
  height: 6px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.prog-bar-fill {
  height: 100%;
  background-color: rgb(var(--primary));
  transition: width 0.3s ease-in-out;
}

.sidebar-curriculum-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 12px 0;
}

.sidebar-chapter {
  margin-bottom: 16px;
}

.sidebar-chapter-title {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 8px 20px;
  font-weight: 700;
}

.sidebar-lessons-list {
  display: flex;
  flex-direction: column;
}

.sidebar-lesson-item {
  width: 100%;
  background: none;
  border: none;
  padding: 12px 20px;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  transition: background-color var(--transition-fast);
  border-left: 3px solid transparent;
}

.sidebar-lesson-item:hover {
  background-color: var(--bg-tertiary);
}

.sidebar-lesson-item.active {
  background-color: var(--primary-light);
  border-left-color: rgb(var(--primary));
}

.sidebar-lesson-item.locked-lesson {
  opacity: 0.55;
  cursor: not-allowed !important;
}

.sidebar-lesson-item.locked-lesson:hover {
  background-color: transparent !important;
}

.lesson-status-indicator.is-locked {
  border-color: var(--border-color);
  color: var(--text-muted);
  background-color: var(--bg-tertiary);
}

.lesson-status-indicator {
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.lesson-status-indicator.completed {
  background-color: rgb(var(--success));
  border-color: rgb(var(--success));
  color: white;
}

.dot-indicator {
  width: 4px;
  height: 4px;
  background-color: var(--text-muted);
  border-radius: var(--radius-full);
}

.lesson-btn-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow: hidden;
}

.lesson-btn-title {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
  line-height: 1.3;
}

.sidebar-lesson-item.active .lesson-btn-title {
  color: rgb(var(--primary));
  font-weight: 600;
}

.lesson-btn-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.btn-meta-icon {
  display: flex;
}

/* Locked Classroom View */
.classroom-locked-container {
  padding: 80px 20px;
}

.locked-card {
  max-width: 540px;
  margin: 0 auto;
  padding: 50px 30px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
}

.lock-icon-wrapper {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background-color: var(--danger-light);
  color: rgb(var(--danger));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: 0 4px 15px rgba(var(--danger), 0.1);
  animation: pulse-glow 6s infinite alternate;
}

.locked-card h2 {
  font-size: 1.75rem;
  margin-bottom: 12px;
}

.locked-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.course-benefits-preview {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  padding: 20px;
  border-radius: var(--radius-md);
  text-align: left;
  margin-bottom: 30px;
}

.course-benefits-preview h5 {
  font-size: 0.9rem;
  margin-bottom: 12px;
  color: rgb(var(--primary));
  font-weight: 700;
}

.course-benefits-preview ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.course-benefits-preview li {
  font-size: 0.85rem;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.course-benefits-preview li::before {
  content: '✓';
  color: rgb(var(--success));
  font-weight: 700;
}

.locked-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

@media (max-width: 480px) {
  .locked-actions {
    flex-direction: column;
  }
}

/* Celebration Modal (100% complete) */
.celebration-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(9, 13, 22, 0.75);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.celebration-modal-content {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-xl);
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 480px;
  padding: 40px 30px;
}

.trophy-icon-wrapper {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background-color: var(--warning-light);
  color: rgb(var(--warning));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: 0 4px 20px rgba(var(--warning), 0.2);
}

.celebration-modal-content h2 {
  font-size: 1.75rem;
  font-weight: 850;
  margin-bottom: 12px;
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.celebrate-text {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.completed-course-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
  line-height: 1.4;
}

.award-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 30px;
}

.celebration-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* Classroom Not Found */
.classroom-not-found {
  text-align: center;
  padding: 120px 0;
  color: var(--text-muted);
}

.classroom-not-found svg {
  margin-bottom: 20px;
  color: var(--text-secondary);
}

.classroom-not-found h2 {
  color: var(--text-primary);
  margin-bottom: 8px;
}

.classroom-not-found p {
  margin-bottom: 24px;
}
</style>
