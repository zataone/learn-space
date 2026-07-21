<template>
  <nav class="navbar glass-panel">
    <div class="container navbar-container">
      <!-- Logo -->
      <a href="/" class="logo">
        <div class="logo-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 8-4 8 4v10l-8 4-8-4Z"/><path d="M12 2v20"/><path d="M17 22v-4h-2"/></svg>
        </div>
        <h1>Learn<span>Space</span></h1>
      </a>

      <!-- Desktop Nav Menu -->
      <div class="nav-menu">
        <a href="/" class="nav-link" :class="{ active: route.path === '/' }">Beranda</a>
        <a href="/courses" class="nav-link" :class="{ active: route.path.startsWith('/courses') }">Daftar Kursus</a>
        <a href="/profile" class="nav-link" :class="{ active: route.path.startsWith('/profile') }">Profil Saya</a>
      </div>

      <!-- Action Items -->
      <div class="nav-actions">
        <!-- Toggle Dark/Light Mode -->
        <button class="theme-btn" @click="store.toggleDarkMode()" :title="store.isDarkMode.value ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'">
          <svg v-if="store.isDarkMode.value" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </button>

        <!-- User Profile Dropdown or Login -->
        <template v-if="store.isLoggedIn.value">
          <a href="/profile" class="user-profile">
            <img :src="store.user.value.avatar" alt="User Avatar" class="navbar-avatar" />
            <span class="user-name-text">{{ store.user.value.name }}</span>
          </a>
          <button class="logout-btn" @click="handleLogout" title="Keluar dari Akun">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          </button>
        </template>
        <template v-else>
          <a href="/auth" class="btn btn-primary btn-sm login-nav-btn">Masuk / Daftar</a>
        </template>

        <!-- Mobile Menu Trigger -->
        <button class="mobile-menu-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen" aria-label="Toggle Mobile Menu">
          <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Nav Menu -->
    <div class="mobile-menu glass-panel" v-if="isMobileMenuOpen">
      <a href="/" class="mobile-nav-link" :class="{ active: route.path === '/' }" @click="isMobileMenuOpen = false">Beranda</a>
      <a href="/courses" class="mobile-nav-link" :class="{ active: route.path.startsWith('/courses') }" @click="isMobileMenuOpen = false">Daftar Kursus</a>
      <a href="/profile" class="mobile-nav-link" :class="{ active: route.path.startsWith('/profile') }" @click="isMobileMenuOpen = false">Profil Saya</a>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '~/composables/useStore'

const route = useRoute()
const store = useStore()
const isMobileMenuOpen = ref(false)

const handleLogout = () => {
  store.logout()
  navigateTo('/')
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  z-index: 1000;
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
  transition: all var(--transition-normal);
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  color: white;
  border-radius: var(--radius-md);
  box-shadow: 0 4px 12px rgba(var(--primary), 0.2);
}

.logo h1 {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.logo h1 span {
  color: rgb(var(--primary));
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 32px;
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }
}

.nav-link {
  font-weight: 500;
  color: var(--text-secondary);
  font-size: 0.95rem;
  position: relative;
  padding: 6px 0;
  transition: color var(--transition-fast);
}

.nav-link:hover {
  color: rgb(var(--primary));
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: rgb(var(--primary));
  transition: width var(--transition-fast);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-link.active {
  color: rgb(var(--primary));
  font-weight: 600;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.theme-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.theme-btn:hover {
  background-color: var(--bg-tertiary);
  color: var(--text-primary);
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px 4px 6px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-color);
  background-color: var(--bg-tertiary);
  transition: all var(--transition-fast);
}

@media (max-width: 768px) {
  .user-name-text {
    display: none;
  }
  .user-profile {
    padding: 0;
    border: none;
    background: none;
  }
}

.user-profile:hover {
  border-color: var(--border-hover);
  transform: translateY(-1px);
}

.navbar-avatar {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  object-fit: cover;
}

.user-name-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .mobile-menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
  }
}

.mobile-menu {
  position: absolute;
  top: 72px;
  left: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 12px;
  animation: fadeIn 0.2s ease-out;
  border-radius: var(--radius-md);
}

.mobile-nav-link {
  font-weight: 500;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background-color: var(--primary-light);
  color: rgb(var(--primary));
  padding-left: 16px;
}

.logout-btn {
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.logout-btn:hover {
  background-color: var(--danger-light);
  color: rgb(var(--danger));
  border-color: rgba(var(--danger), 0.2);
}

.login-nav-btn {
  padding: 8px 16px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: var(--radius-md);
}
</style>
