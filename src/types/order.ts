export type OrderStatus = 'pending' | 'paid' | 'delivering' | 'completed' | 'closed'

export interface OrderItem {
  id: number
  orderNo: string
  userName: string
  productCount: number
  totalAmount: number
  payAmount: number
  status: OrderStatus
  createdAt: string
  remark: string
  items: Array<{
    skuName: string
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
