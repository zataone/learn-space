<template>
  <div class="auth-page-container">
    <div class="auth-card glass-panel fade-in-el">
      <header class="auth-header">
        <a href="/" class="auth-logo">
          <div class="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 8-4 8 4v10l-8 4-8-4Z"/><path d="M12 2v20"/><path d="M17 22v-4h-2"/></svg>
          </div>
          <h2>Learn<span>Space</span></h2>
        </a>
        <p class="auth-subtitle">Platform Belajar Online Interaktif Premium</p>
      </header>

      <!-- Tab Toggle buttons -->
      <div class="auth-tabs">
        <button 
          class="auth-tab-btn" 
          :class="{ active: activeTab === 'login' }"
          @click="activeTab = 'login'"
        >
          Masuk
        </button>
        <button 
          class="auth-tab-btn" 
          :class="{ active: activeTab === 'register' }"
          @click="activeTab = 'register'"
        >
          Daftar Baru
        </button>
      </div>

      <!-- Alert Box -->
      <div class="alert-box" :class="alertType" v-if="alertMessage">
        <svg v-if="alertType === 'error'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        <span>{{ alertMessage }}</span>
      </div>

      <!-- Login Form -->
      <form v-if="activeTab === 'login'" @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label for="login-email">Alamat Email</label>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <input 
              id="login-email"
              type="email" 
              v-model="loginEmail" 
              placeholder="nama@email.com" 
              required
              class="input-control"
            />
          </div>
        </div>

        <div class="form-group">
          <div class="label-row">
            <label for="login-password">Kata Sandi</label>
          </div>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input 
              id="login-password"
              type="password" 
              v-model="loginPassword" 
              placeholder="••••••••" 
              required
              class="input-control"
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-full btn-auth">Masuk ke Akun</button>

        <div class="demo-credentials-helper">
          <p>💡 <strong>Demo Akun Akses Cepat:</strong></p>
          <p>Email: <code>zain.developer@learnspace.com</code></p>
          <p>Password: <code>password123</code></p>
        </div>
      </form>

      <!-- Register Form -->
      <form v-else @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="reg-name">Nama Lengkap</label>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <input 
              id="reg-name"
              type="text" 
              v-model="regName" 
              placeholder="Nama Lengkap Anda" 
              required
              class="input-control"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="reg-email">Alamat Email</label>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <input 
              id="reg-email"
              type="email" 
              v-model="regEmail" 
              placeholder="nama@email.com" 
              required
              class="input-control"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="reg-password">Kata Sandi Baru</label>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input 
              id="reg-password"
              type="password" 
              v-model="regPassword" 
              placeholder="Minimal 6 karakter" 
              required
              class="input-control"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="reg-confirm">Konfirmasi Kata Sandi</label>
          <div class="input-with-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="input-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input 
              id="reg-confirm"
              type="password" 
              v-model="regConfirmPassword" 
              placeholder="Ulangi kata sandi" 
              required
              class="input-control"
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-full btn-auth">Buat Akun Sekarang</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from '~/composables/useStore'

const route = useRoute()
const router = useRouter()
const store = useStore()

// State variables
const activeTab = ref<'login' | 'register'>('login')
const alertMessage = ref('')
const alertType = ref<'success' | 'error'>('error')

// Form inputs
const loginEmail = ref('')
const loginPassword = ref('')

const regName = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regConfirmPassword = ref('')

const triggerAlert = (msg: string, type: 'success' | 'error' = 'error') => {
  alertMessage.value = msg
  alertType.value = type
  // Automatically clear alert after 5s
  setTimeout(() => {
    if (alertMessage.value === msg) alertMessage.value = ''
  }, 5000)
}

const handleLogin = () => {
  alertMessage.value = ''
  
  const success = store.login(loginEmail.value, loginPassword.value)
  if (success) {
    triggerAlert('Login Berhasil! Mengalihkan...', 'success')
    const dest = (route.query.redirect as string) || '/'
    setTimeout(() => {
      router.push(dest)
    }, 1200)
  } else {
    triggerAlert('Email atau kata sandi salah. Silakan coba lagi.', 'error')
  }
}

const handleRegister = () => {
  alertMessage.value = ''
  
  // Validation
  if (regPassword.value.length < 6) {
    triggerAlert('Kata sandi harus minimal 6 karakter.', 'error')
    return
  }
  if (regPassword.value !== regConfirmPassword.value) {
    triggerAlert('Konfirmasi kata sandi tidak cocok.', 'error')
    return
  }
  
  const success = store.register(regName.value, regEmail.value, regPassword.value)
  if (success) {
    triggerAlert('Registrasi Berhasil! Selamat Datang.', 'success')
    const dest = (route.query.redirect as string) || '/'
    setTimeout(() => {
      router.push(dest)
    }, 1200)
  } else {
    triggerAlert('Alamat email sudah terdaftar. Gunakan email lain.', 'error')
  }
}
</script>

<style scoped>
.auth-page-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 150px);
  padding: 40px 20px;
  background: radial-gradient(circle at 50% 50%, rgba(var(--primary), 0.05) 0%, rgba(var(--secondary), 0.02) 80%);
}

.auth-card {
  width: 100%;
  max-width: 440px;
  padding: 40px 30px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  color: white;
  border-radius: var(--radius-md);
}

.auth-logo h2 {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.auth-logo h2 span {
  color: rgb(var(--primary));
}

.auth-subtitle {
  font-size: 0.8rem;
  color: var(--text-secondary);
  font-weight: 500;
}

/* Tabs */
.auth-tabs {
  display: flex;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 24px;
}

.auth-tab-btn {
  flex: 1;
  background: none;
  border: none;
  padding: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  position: relative;
  transition: color var(--transition-fast);
}

.auth-tab-btn:hover {
  color: rgb(var(--primary));
}

.auth-tab-btn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background-color: rgb(var(--primary));
  transition: width var(--transition-fast);
}

.auth-tab-btn.active {
  color: rgb(var(--primary));
}

.auth-tab-btn.active::after {
  width: 100%;
}

/* Alert Box */
.alert-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 20px;
  animation: fadeIn 0.2s ease-out;
}

.alert-box.error {
  background-color: var(--danger-light);
  color: rgb(var(--danger));
  border: 1px solid rgba(var(--danger), 0.2);
}

.alert-box.success {
  background-color: var(--success-light);
  color: rgb(var(--success));
  border: 1px solid rgba(var(--success), 0.2);
}

/* Form Styles */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
  pointer-events: none;
}

.input-control {
  width: 100%;
  padding: 10px 14px 10px 42px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background-color: var(--bg-tertiary);
  outline: none;
  font-size: 0.9rem;
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.input-control:focus {
  border-color: rgb(var(--primary));
  box-shadow: 0 0 0 2px rgba(var(--primary), 0.1);
  background-color: var(--bg-secondary);
}

.btn-auth {
  margin-top: 10px;
  padding: 12px;
}

.demo-credentials-helper {
  background-color: var(--bg-tertiary);
  border: 1px dashed var(--border-color);
  padding: 12px;
  border-radius: var(--radius-md);
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-top: 15px;
}

.demo-credentials-helper code {
  background-color: var(--bg-secondary);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
  font-family: monospace;
}
</style>
