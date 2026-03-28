<template>
  <a-menu
    theme="dark"
    mode="inline"
    :selected-keys="selectedKeys"
    :items="menuItems"
    class="side-menu"
    @click="({ key }) => router.push(String(key))"
  />
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  DashboardOutlined,
  ProfileOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  TeamOutlined
} from '@ant-design/icons-vue'
import { appRoutes } from '@/router/routes'

const route = useRoute()
const router = useRouter()

const iconMap = {
  dashboard: DashboardOutlined,
  shop: ShopOutlined,
  profile: ProfileOutlined,
  team: TeamOutlined,
  safety: SafetyCertificateOutlined
}

const menuItems = computed(() => {
  const layoutRoute = appRoutes.find((item) => item.path === '/')
  const children = layoutRoute?.children ?? []

  return children.map((item) => ({
    key: `/${item.path}`,
    icon: item.meta?.icon ? h(iconMap[item.meta.icon as keyof typeof iconMap]) : undefined,
    label: item.meta?.title
  }))
})

const selectedKeys = computed(() => [route.path])
</script>

<style scoped>
.side-menu {
  background: transparent;
  border-inline-end: none;
}
</style>
