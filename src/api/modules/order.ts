import type { BackendPagedResult, PagedResult, PaginationParams } from '@/types/common'
import type { OrderItem, OrderStatus } from '@/types/order'
import { request } from '@/utils/request'

interface BackendOrderItem {
  id: number
  orderNo: string
  status: 'PENDING_PAYMENT' | 'PENDING_SHIPMENT' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED'
  totalAmount: number
  payAmount: number
  remark?: string | null
  createdAt: string
  memberUser?: {
    username: string
  }
  items: Array<{
    id: number
    productName: string
    price: number
    quantity: number
  }>
  logs?: Array<{
    id: number
    action: string
    content: string
    createdAt: string
  }>
}

function mapOrderStatus(status: OrderStatus) {
  const map = {
    pending: 'PENDING_PAYMENT',
    paid: 'PENDING_SHIPMENT',
    delivering: 'SHIPPED',
    completed: 'COMPLETED',
    closed: 'CANCELLED'
  } as const

  return map[status]
}

function mapBackendOrderStatus(status: BackendOrderItem['status']): OrderStatus {
  const map: Record<BackendOrderItem['status'], OrderStatus> = {
    PENDING_PAYMENT: 'pending',
    PENDING_SHIPMENT: 'paid',
    SHIPPED: 'delivering',
    COMPLETED: 'completed',
    CANCELLED: 'closed'
  }

  return map[status]
}

function mapOrderItem(item: BackendOrderItem): OrderItem {
  return {
    id: item.id,
    orderNo: item.orderNo,
    userName: item.memberUser?.username || '-',
    productCount: item.items.length,
    totalAmount: Number(item.totalAmount),
    payAmount: Number(item.payAmount),
    status: mapBackendOrderStatus(item.status),
    createdAt: item.createdAt,
    remark: item.remark || '',
    items: item.items.map((product) => ({
      skuName: product.productName,
      price: Number(product.price),
      quantity: product.quantity
    })),
    logs: item.logs?.map((log) => ({
      id: log.id,
      action: log.action,
      content: log.content,
      createdAt: log.createdAt
    }))
  }
}

export async function fetchOrderList(
  status: '' | OrderStatus,
  pagination: PaginationParams
): Promise<PagedResult<OrderItem>> {
  const result = await request<BackendPagedResult<BackendOrderItem>>('/orders', {
    query: {
      page: pagination.current,
      pageSize: pagination.pageSize,
      status: status ? mapOrderStatus(status) : undefined
    }
  })

  return {
    list: result.list.map(mapOrderItem),
    total: result.total
  }
}

export async function fetchOrderDetail(id: number) {
  const detail = await request<BackendOrderItem>(`/orders/${id}`)
  return mapOrderItem(detail)
}
