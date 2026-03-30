export interface RequestConfig extends RequestInit {
  baseURL?: string
  query?: Record<string, string | number | boolean | undefined>
}

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
const TOKEN_KEY = 'eshop_admin_token'
const USER_KEY = 'eshop_admin_user'
let isRedirectingToLogin = false

function buildUrl(url: string, query?: RequestConfig['query']) {
  const search = new URLSearchParams()

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        search.append(key, String(value))
      }
    })
  }

  return `${API_BASE_URL}${url}${search.toString() ? `?${search.toString()}` : ''}`
}

function normalizeBody(body: RequestConfig['body']) {
  if (!body || typeof body === 'string' || body instanceof FormData || body instanceof URLSearchParams) {
    return body
  }

  return JSON.stringify(body)
}

function redirectToLogin() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)

  if (isRedirectingToLogin || typeof window === 'undefined') {
    return
  }

  const currentPath = `${window.location.pathname}${window.location.search}`
  const loginPath = `/login?redirect=${encodeURIComponent(currentPath)}`

  if (window.location.pathname === '/login') {
    return
  }

  isRedirectingToLogin = true
  window.location.assign(loginPath)
}

export async function request<T>(url: string, config: RequestConfig = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY)
  const response = await fetch(buildUrl(url, config.query), {
    ...config,
    credentials: 'include',
    headers: {
      ...(config.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(config.headers ?? {})
    },
    body: normalizeBody(config.body)
  })

  const payload = (await response.json()) as ApiResponse<T>

  if (!response.ok || payload.code !== 0) {
    if (response.status === 401 || payload.code === 401) {
      redirectToLogin()
    }

    throw new Error(payload.message || `Request failed with status ${response.status}`)
  }

  return payload.data
}

export type { ApiResponse }
