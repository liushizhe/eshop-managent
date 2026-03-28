export interface UserItem {
  id: number
  name: string
  nickname: string
  phone: string
  email: string
  orderCount: number
  totalSpend: number
  status: 'active' | 'disabled'
  registerAt: string
}

export interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  memberCount: number
  permissionCount: number
  status: 'active' | 'disabled'
  createdAt: string
}
