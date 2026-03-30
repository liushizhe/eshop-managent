import type { BackendPagedResult, PagedResult, PaginationParams, SelectOption } from '@/types/common'
import type { ProductFormState, ProductItem, ProductQuery, ProductStatus } from '@/types/product'
import { request } from '@/utils/request'

interface BackendProductCategory {
  id: number
  name: string
  status: boolean
}

interface BackendProductItem {
  id: number
  categoryId: number
  name: string
  cover?: string | null
  images?: string[]
  price: number
  stock: number
  sales: number
  status: 'ON_SALE' | 'OFF_SALE'
  description?: string | null
  updatedAt: string
  category?: {
    id: number
    name: string
  }
}

function mapProductStatus(status: ProductStatus): BackendProductItem['status'] {
  return status === 'on_sale' ? 'ON_SALE' : 'OFF_SALE'
}

function mapBackendProductStatus(status: BackendProductItem['status']): ProductStatus {
  return status === 'ON_SALE' ? 'on_sale' : 'off_sale'
}

function mapProductItem(item: BackendProductItem): ProductItem {
  return {
    id: item.id,
    name: item.name,
    categoryId: item.categoryId,
    category: item.category?.name || `分类 #${item.categoryId}`,
    price: Number(item.price),
    stock: item.stock,
    sales: item.sales,
    status: mapBackendProductStatus(item.status),
    cover: item.cover || '',
    description: item.description || '',
    updatedAt: item.updatedAt
  }
}

export async function fetchProductCategories() {
  const list = await request<BackendProductCategory[]>('/product-categories')

  return list
    .filter((item) => item.status)
    .map<SelectOption>((item) => ({
      label: item.name,
      value: item.id
    }))
}

export async function fetchProductList(
  query: ProductQuery,
  pagination: PaginationParams
): Promise<PagedResult<ProductItem>> {
  const result = await request<BackendPagedResult<BackendProductItem>>('/products', {
    query: {
      page: pagination.current,
      pageSize: pagination.pageSize,
      name: query.keyword || undefined,
      categoryId: query.categoryId,
      status: query.status ? mapProductStatus(query.status) : undefined
    }
  })

  return {
    list: result.list.map(mapProductItem),
    total: result.total
  }
}

export async function saveProductApi(payload: ProductFormState) {
  const formData = new FormData()
  formData.append('categoryId', String(payload.categoryId ?? ''))
  formData.append('name', payload.name)
  formData.append('price', String(payload.price))
  formData.append('stock', String(payload.stock))

  if (payload.description) {
    formData.append('description', payload.description)
  }

  if (payload.coverFile) {
    formData.append('cover', payload.coverFile)
  }

  if (payload.id) {
    return request<BackendProductItem>(`/products/${payload.id}`, {
      method: 'PATCH',
      body: formData
    })
  }

  return request<BackendProductItem>('/products', {
    method: 'POST',
    body: formData
  })
}

export async function toggleProductStatusApi(id: number, status: ProductStatus) {
  return request<BackendProductItem>(`/products/${id}/status`, {
    method: 'PATCH',
    body: {
      status: mapProductStatus(status)
    }
  })
}

export async function deleteProductApi(id: number) {
  return request<{ success: boolean }>(`/products/${id}`, {
    method: 'DELETE'
  })
}
