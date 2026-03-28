export interface PaginationParams {
  current: number
  pageSize: number
}

export interface PagedResult<T> {
  list: T[]
  total: number
}

export interface BackendPagedResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface SelectOption {
  label: string
  value: string | number
}
