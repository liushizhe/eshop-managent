import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { loginApi, logoutApi, type LoginParams } from '@/api/modules/auth'

const TOKEN_KEY = 'eshop_admin_token'
const USER_KEY = 'eshop_admin_user'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) ?? '')
  const userName = ref(localStorage.getItem(USER_KEY) ?? '管理员')

  const isLoggedIn = computed(() => Boolean(token.value))

  async function login(payload: LoginParams) {
    const result = await loginApi(payload)
    token.value = result.token
    userName.value = result.userInfo.nickname || result.userInfo.username
    localStorage.setItem(TOKEN_KEY, result.token)
    localStorage.setItem(USER_KEY, userName.value)
  }

  async function logout() {
    if (token.value) {
      try {
        await logoutApi()
      } catch {
        // ignore logout failure and clear local state anyway
      }
    }

    token.value = ''
    userName.value = '管理员'
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  return {
    token,
    userName,
    isLoggedIn,
    login,
    logout
  }
})
