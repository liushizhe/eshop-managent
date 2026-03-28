<template>
  <a-drawer
    :open="open"
    width="520"
    title="订单详情"
    destroy-on-close
    @close="emit('update:open', false)"
  >
    <template v-if="detail">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="订单号">{{ detail.orderNo }}</a-descriptions-item>
        <a-descriptions-item label="订单状态">{{ statusTextMap[detail.status] }}</a-descriptions-item>
        <a-descriptions-item label="下单时间">{{ detail.createdAt }}</a-descriptions-item>
        <a-descriptions-item label="会员用户">{{ detail.userName }}</a-descriptions-item>
        <a-descriptions-item label="订单金额">¥ {{ detail.totalAmount.toLocaleString() }}</a-descriptions-item>
        <a-descriptions-item label="实付金额">¥ {{ detail.payAmount.toLocaleString() }}</a-descriptions-item>
        <a-descriptions-item label="备注">{{ detail.remark || '-' }}</a-descriptions-item>
      </a-descriptions>

      <a-divider />

      <a-table
        row-key="skuName"
        :columns="columns"
        :data-source="detail.items"
        :pagination="false"
        size="small"
      />

      <template v-if="detail.logs?.length">
        <a-divider />
        <a-timeline>
          <a-timeline-item v-for="log in detail.logs" :key="log.id">
            <div>{{ log.content }}</div>
            <small>{{ log.createdAt }}</small>
          </a-timeline-item>
        </a-timeline>
      </template>
    </template>
  </a-drawer>
</template>

<script setup lang="ts">
import type { OrderItem } from '@/types/order'

defineProps<{
  open: boolean
  detail: OrderItem | null
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const statusTextMap = {
  pending: '待支付',
  paid: '待发货',
  delivering: '配送中',
  completed: '已完成',
  closed: '已关闭'
}

const columns = [
  { title: '商品 SKU', dataIndex: 'skuName', key: 'skuName' },
  { title: '单价', dataIndex: 'price', key: 'price' },
  { title: '数量', dataIndex: 'quantity', key: 'quantity' }
]
</script>
