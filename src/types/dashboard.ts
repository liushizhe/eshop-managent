export interface DashboardStats {
  productTotal: number
  orderTotal: number
  userTotal: number
  todayOrderTotal: number
  todaySalesAmount: number
  pendingShipmentTotal: number
  salesTrend: Array<{
    date: string
    orderCount: number
    salesAmount: number
  }>
  hotProducts: Array<{
    productId: number
    productName: string
    salesQuantity: number
    price: number
    cover?: string | null
  }>
}
