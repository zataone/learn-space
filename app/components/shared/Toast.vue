<template>
  <transition name="toast-slide">
    <div v-if="toastState.show" class="toast-card glass-panel" :class="toastState.type">
      <!-- Icon based on type -->
      <span class="toast-icon">
        <svg v-if="toastState.type === 'success'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        <svg v-else-if="toastState.type === 'error'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
      </span>
      
      <!-- Content -->
      <span class="toast-message">{{ toastState.message }}</span>

      <!-- Close -->
      <button class="toast-close-btn" @click="closeToast" aria-label="Tutup Notifikasi">&times;</button>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from '~/composables/useStore'

const store = useStore()

const toastState = computed(() => {
  // Safe default to prevent errors
  return store.toast ? store.toast.value : { show: false, message: '', type: 'info' }
})

const closeToast = () => {
  if (store.toast) {
    store.toast.value.show = false
  }
}
</script>

<style scoped>
.toast-card {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 99999;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-width: 380px;
  min-width: 280px;
  animation: slideIn 0.3s ease-out;
}

.toast-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.toast-message {
  font-size: 0.85rem;
  font-weight: 600;
  flex: 1;
  line-height: 1.4;
}

.toast-close-btn {
  background: none;
  border: none;
  font-size: 1.25rem;
  font-weight: 400;
  cursor: pointer;
  opacity: 0.6;
  color: inherit;
  transition: opacity var(--transition-fast);
  padding: 0 4px;
  line-height: 1;
}

.toast-close-btn:hover {
  opacity: 1;
}

/* Colors styling based on type */
.toast-card.success {
  background-color: var(--success-light);
  border-color: rgba(var(--success), 0.2);
  color: rgb(var(--success));
}
.toast-card.error {
  background-color: var(--danger-light);
  border-color: rgba(var(--danger), 0.2);
  color: rgb(var(--danger));
}
.toast-card.info {
  background-color: var(--primary-light);
  border-color: rgba(var(--primary), 0.2);
  color: rgb(var(--primary));
}

/* Transition Animations */
.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.toast-slide-enter-from {
  opacity: 0;
  transform: translateX(100px) scale(0.9);
}

.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.9);
}
</style>
