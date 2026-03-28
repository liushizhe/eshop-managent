<template>
  <div class="header-bar page-card">
    <div class="header-left">
      <a-button type="text" class="icon-btn" @click="appStore.toggleCollapsed">
        <MenuUnfoldOutlined v-if="appStore.collapsed" />
        <MenuFoldOutlined v-else />
      </a-button>
      <div>
        <div class="header-title">{{ currentTitle }}</div>
        <div class="header-breadcrumb">欢迎回来，今天继续推进店铺经营数据</div>
      </div>
    </div>

    <div class="header-right">
      <a-space size="middle">
        <a-badge dot>
          <a-button type="text" class="icon-btn">
            <BellOutlined />
          </a-button>
        </a-badge>
        <a-dropdown>
          <a-space class="user-info">
            <a-avatar style="background-color: #1677ff">{{ authStore.userName.slice(0, 1) }}</a-avatar>
            <span>{{ authStore.userName }}</span>
          </a-space>
          <template #overlay>
            <a-menu>
              <a-menu-item key="logout" @click="handleLogout">退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </a-space>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BellOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons-vue'
import { useAppStore } from '@/stores/modules/app'
import { useAuthStore } from '@/stores/modules/auth'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const authStore = useAuthStore()

const currentTitle = computed(() => String(route.meta.title ?? '电商后台'))

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 84px;
  padding: 0 28px;
  border-radius: 0;
  box-shadow: none;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
}

.header-left,
.header-right,
.user-info {
  display: flex;
  align-items: center;
}

.header-left {
  gap: 14px;
}

.header-title {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
}

.header-breadcrumb {
  color: #64748b;
  font-size: 13px;
}

.icon-btn {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #f8fafc;
}
</style>
