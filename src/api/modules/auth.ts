import { request } from '@/utils/request'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  userInfo: {
    id: number
    username: string
    nickname: string
    avatar?: string | null
    isSuper: boolean
    status: boolean
    lastLoginAt?: string | null
    roles: Array<{
      id: number
      name: string
      code: string
    }>
  }
  permissions: {
    menus: unknown[]
    permissions: string[]
    buttons: string[]
    apis: string[]
  }
}

export function loginApi(params: LoginParams) {
  return request<LoginResult>('/auth/login', {
    method: 'POST',
    body: params
  })
}

export function getProfileApi() {
  return request<LoginResult['userInfo']>('/auth/profile')
}

export function logoutApi() {
  return request<{ success: boolean }>('/auth/logout', {
    method: 'POST'
  })
}
