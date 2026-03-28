import { createRouter, createWebHistory } from 'vue-router'
import { appRoutes } from './routes'
import { useAuthStore } from '@/stores/modules/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: appRoutes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)

  if (to.path === '/login' && authStore.isLoggedIn) {
    return '/dashboard'
  }

  if (requiresAuth && !authStore.isLoggedIn) {
    return {
      path: '/login',
      query: {
        redirect: to.fullPath
      }
    }
  }

  return true
})

export default router
