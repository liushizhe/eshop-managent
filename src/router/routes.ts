import type { RouteRecordRaw } from 'vue-router'

export interface AppRouteMeta {
  title: string
  icon?: string
  requiresAuth?: boolean
  hidden?: boolean
}

export const appRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      hidden: true
    } as AppRouteMeta
  },
  {
    path: '/',
    component: () => import('@/layout/AdminLayout.vue'),
    redirect: '/dashboard',
    meta: {
      title: '后台首页',
      requiresAuth: true,
      hidden: true
    } as AppRouteMeta,
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: {
          title: '首页仪表盘',
          icon: 'dashboard',
          requiresAuth: true
        } as AppRouteMeta
      },
      {
        path: 'product',
        name: 'Product',
        component: () => import('@/views/product/index.vue'),
        meta: {
          title: '商品管理',
          icon: 'shop',
          requiresAuth: true
        } as AppRouteMeta
      },
      {
        path: 'order',
        name: 'Order',
        component: () => import('@/views/order/index.vue'),
        meta: {
          title: '订单管理',
          icon: 'profile',
          requiresAuth: true
        } as AppRouteMeta
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/user/index.vue'),
        meta: {
          title: '用户管理',
          icon: 'team',
          requiresAuth: true
        } as AppRouteMeta
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/views/role/index.vue'),
        meta: {
          title: '角色权限',
          icon: 'safety',
          requiresAuth: true
        } as AppRouteMeta
      }
    ]
  }
]
