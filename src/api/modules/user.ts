import type { BackendPagedResult, PagedResult, PaginationParams } from '@/types/common'
import type { RoleItem, UserItem } from '@/types/user'
import { request } from '@/utils/request'

interface BackendMemberItem {
  id: number
  username: string
  nickname?: string | null
  phone?: string | null
  email?: string | null
  status: boolean
  totalSpend: number
  orderCount: number
  createdAt: string
}

interface BackendRoleItem {
  id: number
  name: string
  code: string
  description?: string | null
  status: boolean
  userCount?: number
  permissionCount?: number
  createdAt: string
}

export async function fetchUserList(
  pagination: PaginationParams
): Promise<PagedResult<UserItem>> {
  const result = await request<BackendPagedResult<BackendMemberItem>>('/members', {
    query: {
      page: pagination.current,
      pageSize: pagination.pageSize
    }
  })

  return {
    list: result.list.map((item) => ({
      id: item.id,
      name: item.username,
      nickname: item.nickname || '-',
      phone: item.phone || '-',
      email: item.email || '-',
      orderCount: item.orderCount,
      totalSpend: Number(item.totalSpend),
      status: item.status ? 'active' : 'disabled',
      registerAt: item.createdAt
    })),
    total: result.total
  }
}

export async function fetchRoleList(
  pagination: PaginationParams
): Promise<PagedResult<RoleItem>> {
  const result = await request<BackendPagedResult<BackendRoleItem>>('/roles', {
    query: {
      page: pagination.current,
      pageSize: pagination.pageSize
    }
  })

  return {
    list: result.list.map((item) => ({
      id: item.id,
      name: item.name,
      code: item.code,
      description: item.description || '-',
      memberCount: item.userCount || 0,
      permissionCount: item.permissionCount || 0,
      status: item.status ? 'active' : 'disabled',
      createdAt: item.createdAt
    })),
    total: result.total
  }
}
