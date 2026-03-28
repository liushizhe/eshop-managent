<template>
  <PageContainer title="首页仪表盘" description="查看店铺经营概览、任务提醒与热销商品数据">
    <div class="stats-grid">
      <a-card v-for="card in statCards" :key="card.label" class="page-card stat-card" :bordered="false">
        <span>{{ card.label }}</span>
        <strong>{{ card.value }}</strong>
        <small>{{ card.tip }}</small>
      </a-card>
    </div>

    <div class="dashboard-grid">
      <a-card class="page-card" :bordered="false" title="近 7 日销售趋势">
        <div class="trend-chart">
          <div v-for="item in stats?.salesTrend" :key="item.date" class="trend-item">
            <div class="bar-wrap">
              <div
                class="bar"
                :style="{ height: `${Math.max((item.salesAmount / maxSalesAmount) * 160, 24)}px` }"
              />
            </div>
            <span>{{ item.date.slice(5) }}</span>
          </div>
        </div>
      </a-card>

      <a-card class="page-card" :bordered="false" title="热销商品">
        <div class="channel-list">
          <div v-for="item in stats?.hotProducts" :key="item.productId" class="hot-row">
            <img v-if="item.cover" :src="item.cover" alt="cover" />
            <div class="hot-copy">
              <strong>{{ item.productName }}</strong>
              <span>销量 {{ item.salesQuantity }} / 单价 ¥ {{ item.price }}</span>
            </div>
          </div>
        </div>
      </a-card>
    </div>

    <div class="dashboard-grid">
      <a-card class="page-card" :bordered="false" title="待办提醒">
        <a-timeline>
          <a-timeline-item v-for="todo in todoItems" :key="todo">
            {{ todo }}
          </a-timeline-item>
        </a-timeline>
      </a-card>

      <a-card class="page-card" :bordered="false" title="运营建议">
        <a-list :data-source="recommendations" :split="false">
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta :description="item.description">
                <template #title>{{ item.title }}</template>
              </a-list-item-meta>
            </a-list-item>
          </template>
        </a-list>
      </a-card>
    </div>
  </PageContainer>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import { fetchDashboardStats } from '@/api/modules/dashboard'
import type { DashboardStats } from '@/types/dashboard'

const stats = ref<DashboardStats>()

const recommendations = [
  { title: '提升复购率', description: '对近 30 天活跃用户发放商品券，提升周内复购。' },
  { title: '关注低库存', description: '优先补充销售较快且库存低于 20 的 SKU。' },
  { title: '优化履约', description: '将待发货订单按区域聚合，降低履约延迟。' }
]

const todoItems = computed(() => [
  `当前共有 ${stats.value?.pendingShipmentTotal ?? 0} 笔待发货订单需要处理`,
  `今日新增 ${stats.value?.todayOrderTotal ?? 0} 笔订单，请关注履约时效`,
  `热销榜已同步展示 ${stats.value?.hotProducts.length ?? 0} 个商品`
])

const maxSalesAmount = computed(() =>
  Math.max(...(stats.value?.salesTrend.map((item) => item.salesAmount) ?? [1]), 1)
)

const statCards = computed(() => [
  {
    label: '商品总数',
    value: stats.value?.productTotal.toLocaleString() ?? '--',
    tip: '当前已接入商品库存池'
  },
  {
    label: '订单总数',
    value: stats.value?.orderTotal.toLocaleString() ?? '--',
    tip: `今日新增 ${stats.value?.todayOrderTotal ?? 0} 单`
  },
  {
    label: '用户总数',
    value: stats.value?.userTotal.toLocaleString() ?? '--',
    tip: '会员规模持续积累'
  },
  {
    label: '今日销售额',
    value: `¥ ${stats.value?.todaySalesAmount.toLocaleString() ?? '--'}`,
    tip: `待发货 ${stats.value?.pendingShipmentTotal ?? 0} 单`
  }
])

onMounted(async () => {
  stats.value = await fetchDashboardStats()
})
</script>

<style scoped>
.stats-grid,
.dashboard-grid {
  display: grid;
  gap: 18px;
}

.stats-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.dashboard-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.stat-card span,
.stat-card small {
  color: #64748b;
}

.stat-card strong {
  display: block;
  margin: 10px 0;
  font-size: 30px;
  color: #0f172a;
}

.trend-chart {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 16px;
  align-items: end;
  min-height: 220px;
}

.trend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.bar-wrap {
  display: flex;
  align-items: flex-end;
  height: 180px;
}

.bar {
  width: 34px;
  border-radius: 16px 16px 8px 8px;
  background: linear-gradient(180deg, #1677ff 0%, #69b1ff 100%);
}

.channel-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.hot-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hot-row img {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  object-fit: cover;
  background: #e2e8f0;
}

.hot-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hot-copy span {
  color: #64748b;
}

@media (max-width: 1200px) {
  .stats-grid,
  .dashboard-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .stats-grid,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
