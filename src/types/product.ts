export type ProductStatus = 'on_sale' | 'off_sale'

export interface ProductItem {
  id: number
  name: string
  categoryId: number
  category: string
  price: number
  stock: number
  sales: number
  status: ProductStatus
  cover: string
  description?: string
  updatedAt: string
}

export interface ProductQuery {
  keyword: string
  categoryId?: number
  status: '' | ProductStatus
}

export interface ProductFormState {
  id?: number
  name: string
  categoryId?: number
  price: number
  stock: number
  cover: string
  coverFile?: File
  description?: string
}
