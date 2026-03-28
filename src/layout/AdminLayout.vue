<template>
  <a-layout class="layout-shell">
    <a-layout-sider
      v-model:collapsed="appStore.collapsed"
      :trigger="null"
      collapsible
      class="layout-sider"
      width="240"
      breakpoint="lg"
    >
      <div class="brand">
        <div class="brand-mark">E</div>
        <div v-if="!appStore.collapsed" class="brand-copy">
          <strong>E-Shop Admin</strong>
          <span>电商运营中台</span>
        </div>
      </div>
      <SideMenu />
    </a-layout-sider>

    <a-layout>
      <a-layout-header class="layout-header">
        <HeaderBar />
      </a-layout-header>

      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import HeaderBar from './components/HeaderBar.vue'
import SideMenu from './components/SideMenu.vue'
import { useAppStore } from '@/stores/modules/app'

const appStore = useAppStore()
</script>

<style scoped>
.layout-shell {
  min-height: 100vh;
}

.layout-sider {
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(11, 32, 62, 0.96) 0%, rgba(18, 52, 86, 0.98) 100%),
    #10243a;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 24px 18px 16px;
  color: #fff;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  font-size: 22px;
  font-weight: 800;
  background: linear-gradient(135deg, #4ade80, #22c55e);
  color: #082f1e;
}

.brand-copy {
  display: flex;
  flex-direction: column;
}

.brand-copy span {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.65);
}

.layout-header {
  padding: 0;
  background: transparent;
  height: 84px;
  line-height: normal;
}

.layout-content {
  padding: 28px 24px 24px;
}
</style>
