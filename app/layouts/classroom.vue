<template>
  <div class="layout-classroom">
    <!-- Mini Fixed Header for Classroom -->
    <header class="classroom-header glass-panel">
      <div class="header-left">
        <a href="/" class="back-home-btn" title="Kembali ke Dashboard">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </a>
        <div class="course-info-header">
          <span class="badge badge-primary">Kelas Online</span>
          <h2 class="course-title-header">{{ courseTitle || 'Memuat Kelas...' }}</h2>
        </div>
      </div>
      <div class="header-right">
        <!-- Toggle Theme -->
        <button class="theme-toggle" @click="store.toggleDarkMode()" aria-label="Toggle Theme">
          <svg v-if="store.isDarkMode.value" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </button>
        <!-- Profile info -->
        <a href="/profile" class="profile-avatar-link">
          <img :src="store.user.value.avatar" alt="Avatar" class="avatar-img" />
        </a>
      </div>
    </header>

    <div class="classroom-body">
      <!-- Main Content area (slots) -->
      <main class="classroom-main">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '~/composables/useStore'

const store = useStore()
const route = useRoute()
const courseTitle = ref('')

const updateTitle = () => {
  const courseId = route.params.id as string
  if (courseId) {
    const course = store.courses.value.find(c => c.id === courseId || c.slug === courseId)
    if (course) {
      courseTitle.value = course.title
    }
  }
}

watch(() => route.params.id, updateTitle)
onMounted(() => {
  store.loadState()
  updateTitle()
})
</script>

<style scoped>
.layout-classroom {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.classroom-header {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
  z-index: 100;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 70%;
}

.back-home-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-tertiary);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.back-home-btn:hover {
  background-color: var(--border-color);
  color: var(--text-primary);
}

.course-info-header {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.course-info-header .badge {
  align-self: flex-start;
  font-size: 0.65rem;
  padding: 2px 6px;
  margin-bottom: 2px;
}

.course-title-header {
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  transition: background-color var(--transition-fast);
}

.theme-toggle:hover {
  background-color: var(--bg-tertiary);
  color: var(--text-primary);
}

.profile-avatar-link .avatar-img {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  object-fit: cover;
  border: 2px solid rgb(var(--primary));
  transition: transform var(--transition-fast);
}

.profile-avatar-link:hover .avatar-img {
  transform: scale(1.05);
}

.classroom-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.classroom-main {
  flex: 1;
  overflow: hidden;
  height: 100%;
}
</style>
