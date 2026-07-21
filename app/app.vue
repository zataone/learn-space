<template>
  <div class="app-root">
    <!-- 21st.dev Premium Ambient Glowing Background Balls -->
    <div class="glow-bg-ball ball-1"></div>
    <div class="glow-bg-ball ball-2"></div>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { useStore } from './composables/useStore'
import Toast from './components/shared/Toast.vue'

// Initialize store logic on root
const store = useStore()
</script>

<style>
/* Basic layout wrapper styles */
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* Decorative Background Glows */
.glow-bg-ball {
  position: fixed;
  width: 450px;
  height: 450px;
  border-radius: 9999px;
  pointer-events: none;
  z-index: -2;
  filter: blur(140px);
  opacity: 0.06;
  transition: opacity var(--transition-normal);
}

.ball-1 {
  background: radial-gradient(circle, rgba(var(--primary), 1) 0%, rgba(var(--secondary), 0.3) 100%);
  top: -100px;
  left: -150px;
}

.ball-2 {
  background: radial-gradient(circle, rgba(var(--secondary), 1) 0%, rgba(var(--accent), 0.3) 100%);
  bottom: -150px;
  right: -150px;
}

.dark-mode .glow-bg-ball {
  opacity: 0.16; /* Higher opacity in dark mode for premium neon look */
}
</style>
