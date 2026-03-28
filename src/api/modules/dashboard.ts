import type { DashboardStats } from '@/types/dashboard'
import { request } from '@/utils/request'

interface DashboardOverviewResponse {
  productTotal: number
  userTotal: number
  orderTotal: number
  todayOrderTotal: number
  todaySalesAmount: number
  pendingShipmentTotal: number
}

interface DashboardTrendItem {
  date: string
  orderCount: number
  salesAmount: number
}

interface DashboardHotProductItem {
  productId: number
  productName: string
  salesQuantity: number
  price: number
  cover?: string | null
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const [overview, salesTrend, hotProducts] = await Promise.all([
    request<DashboardOverviewResponse>('/dashboard/overview'),
    request<DashboardTrendItem[]>('/dashboard/sales-trend', {
      query: { days: 7 }
    }),
    request<DashboardHotProductItem[]>('/dashboard/hot-products', {
      query: { limit: 5 }
    })
  ])

  return {
    ...overview,
    salesTrend,
    hotProducts
  }
}
