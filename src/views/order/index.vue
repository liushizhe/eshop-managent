<template>
  <PageContainer title="订单管理" description="按订单状态筛选列表，并支持查看订单详情抽屉">
    <a-card class="page-card" :bordered="false">
      <div class="filter-row">
        <span class="filter-label">订单状态</span>
        <a-radio-group v-model:value="status" button-style="solid" @change="handleStatusChange">
          <a-radio-button value="">全部</a-radio-button>
          <a-radio-button value="pending">待支付</a-radio-button>
          <a-radio-button value="paid">待发货</a-radio-button>
          <a-radio-button value="delivering">配送中</a-radio-button>
          <a-radio-button value="completed">已完成</a-radio-button>
          <a-radio-button value="closed">已关闭</a-radio-button>
        </a-radio-group>
      </div>
    </a-card>

    <a-card class="page-card" :bordered="false">
      <a-table
        row-key="id"
        :loading="loading"
        :columns="columns"
        :data-source="orders"
        :pagination="false"
        :scroll="{ x: 1000 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="statusColorMap[record.status]">{{ statusTextMap[record.status] }}</a-tag>
          </template>

          <template v-else-if="column.key === 'amount'">
            ¥ {{ record.totalAmount.toLocaleString() }}
          </template>

          <template v-else-if="column.key === 'action'">
            <a-button type="link" @click="openDetail(record.id)">查看详情</a-button>
          </template>
        </template>
      </a-table>

      <div class="pagination-wrap">
        <a-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="total"
          show-size-changer
          @change="loadOrders"
        />
      </div>
    </a-card>

    <OrderDetailDrawer v-model:open="drawerOpen" :detail="currentOrder" />
  </PageContainer>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import OrderDetailDrawer from './components/OrderDetailDrawer.vue'
import { fetchOrderDetail, fetchOrderList } from '@/api/modules/order'
import type { OrderItem, OrderStatus } from '@/types/order'

const status = ref<'' | OrderStatus>('')
const loading = ref(false)
const orders = ref<OrderItem[]>([])
const total = ref(0)
const drawerOpen = ref(false)
const currentOrder = ref<OrderItem | null>(null)
const pagination = reactive({
  current: 1,
  pageSize: 10
})

const statusTextMap = {
  pending: '待支付',
  paid: '待发货',
  delivering: '配送中',
  completed: '已完成',
  closed: '已关闭'
}

const statusColorMap = {
  pending: 'orange',
  paid: 'blue',
  delivering: 'cyan',
  completed: 'green',
  closed: 'default'
}

const columns = [
  { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 180 },
  { title: '用户', dataIndex: 'userName', key: 'userName' },
  { title: '商品数量', dataIndex: 'productCount', key: 'productCount' },
  { title: '订单金额', key: 'amount' },
  { title: '订单状态', key: 'status' },
  { title: '下单时间', dataIndex: 'createdAt', key: 'createdAt' },
  { title: '操作', key: 'action', fixed: 'right', width: 120 }
]

async function loadOrders() {
  loading.value = true
  try {
    const result = await fetchOrderList(status.value, pagination)
    orders.value = result.list
    total.value = result.total
  } finally {
    loading.value = false
  }
}

async function openDetail(id: number) {
  currentOrder.value = await fetchOrderDetail(id)
  drawerOpen.value = true
}

function handleStatusChange() {
  pagination.current = 1
  loadOrders()
}

onMounted(loadOrders)
</script>

<style scoped>
.filter-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-label {
  font-weight: 600;
  color: #334155;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
