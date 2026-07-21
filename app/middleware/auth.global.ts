import { useStore } from '../composables/useStore'

export default defineNuxtRouteMiddleware((to, from) => {
  // Only execute on client-side because authentication database is inside LocalStorage
  if (import.meta.server) return

  const store = useStore()
  
  // Ensure authentication state is loaded from localStorage
  store.loadState()

  // Protect /profile and /classroom
  const protectedRoutes = ['/profile', '/classroom']
  const isProtected = protectedRoutes.some(route => to.path.startsWith(route))

  if (isProtected && !store.isLoggedIn.value) {
    return navigateTo({
      path: '/auth',
      query: { redirect: to.fullPath }
    })
  }

  // Prevent logged-in users from accessing /auth
  if (to.path === '/auth' && store.isLoggedIn.value) {
    return navigateTo('/profile')
  }
})
