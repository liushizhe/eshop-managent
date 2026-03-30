<template>
  <PageContainer title="商品管理" description="支持按条件检索、分页查看、新增编辑与上下架操作">
    <template #extra>
      <a-popconfirm
        title="确认批量删除选中的商品？"
        :disabled="selectedRowKeys.length === 0"
        @confirm="handleBatchDelete"
      >
        <a-button danger :disabled="selectedRowKeys.length === 0">
          批量删除
        </a-button>
      </a-popconfirm>
      <a-button type="primary" @click="openCreateModal">新增商品</a-button>
    </template>

    <a-card class="page-card" :bordered="false">
      <a-form layout="inline" class="search-form">
        <a-form-item label="商品关键词">
          <a-input v-model:value="query.keyword" allow-clear placeholder="搜索商品名称" />
        </a-form-item>
        <a-form-item label="分类">
          <a-select
            v-model:value="query.categoryId"
            allow-clear
            placeholder="全部分类"
            style="width: 140px"
            :options="categoryOptions"
          />
        </a-form-item>
        <a-form-item label="状态">
          <a-select
            v-model:value="query.status"
            allow-clear
            placeholder="全部状态"
            style="width: 140px"
            :options="statusOptions"
          />
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button type="primary" @click="handleSearch">查询</a-button>
            <a-button @click="handleReset">重置</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-card>

    <a-card class="page-card" :bordered="false">
      <a-table
        row-key="id"
        :columns="columns"
        :data-source="tableData"
        :loading="loading"
        :pagination="false"
        :row-selection="rowSelection"
        :scroll="{ x: 980 }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'productInfo'">
            <div class="product-info">
              <img :src="record.cover" alt="cover" />
              <div>
                <strong>{{ record.name }}</strong>
                <div class="product-meta">分类：{{ record.category }}</div>
              </div>
            </div>
          </template>

          <template v-else-if="column.key === 'status'">
            <span
              class="status-tag"
              :class="record.status === 'on_sale' ? 'status-on' : 'status-off'"
            >
              {{ record.status === 'on_sale' ? '上架中' : '已下架' }}
            </span>
          </template>

          <template v-else-if="column.key === 'action'">
            <a-space>
              <a-button type="link" @click="openEditModal(record)">编辑</a-button>
              <a-popconfirm
                :title="record.status === 'on_sale' ? '确认下架该商品？' : '确认上架该商品？'"
                @confirm="handleToggleStatus(record)"
              >
                <a-button type="link">
                  {{ record.status === 'on_sale' ? '下架' : '上架' }}
                </a-button>
              </a-popconfirm>
              <a-popconfirm title="确认删除该商品？" @confirm="handleDelete(record.id)">
                <a-button type="link" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>

      <div class="pagination-wrap">
        <a-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="total"
          show-size-changer
          show-quick-jumper
          @change="loadProducts"
        />
      </div>
    </a-card>

    <ProductFormModal
      v-model:open="modalOpen"
      :current="currentProduct"
      :category-options="categoryOptions"
      @submit="handleSubmit"
    />
  </PageContainer>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import PageContainer from '@/components/PageContainer.vue'
import ProductFormModal from './components/ProductFormModal.vue'
import {
  deleteProductApi,
  fetchProductCategories,
  fetchProductList,
  saveProductApi,
  toggleProductStatusApi
} from '@/api/modules/product'
import type { SelectOption } from '@/types/common'
import type { ProductFormState, ProductItem, ProductQuery } from '@/types/product'

const loading = ref(false)
const tableData = ref<ProductItem[]>([])
const total = ref(0)
const modalOpen = ref(false)
const currentProduct = ref<ProductItem | null>(null)
const categoryOptions = ref<SelectOption[]>([])
const selectedRowKeys = ref<number[]>([])

const query = reactive<ProductQuery>({
  keyword: '',
  categoryId: undefined,
  status: ''
})

const pagination = reactive({
  current: 1,
  pageSize: 5
})

const statusOptions = [
  { label: '上架中', value: 'on_sale' },
  { label: '已下架', value: 'off_sale' }
]

const columns = [
  { title: '商品信息', key: 'productInfo', width: 280 },
  { title: '价格', dataIndex: 'price', key: 'price' },
  { title: '库存', dataIndex: 'stock', key: 'stock' },
  { title: '销量', dataIndex: 'sales', key: 'sales' },
  { title: '状态', key: 'status' },
  { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt' },
  { title: '操作', key: 'action', fixed: 'right', width: 210 }
]

const rowSelection = computed(() => ({
  selectedRowKeys: selectedRowKeys.value,
  onChange: (keys: Array<string | number>) => {
    selectedRowKeys.value = keys.map((key) => Number(key))
  }
}))

async function loadProducts() {
  loading.value = true
  try {
    const result = await fetchProductList(query, pagination)
    tableData.value = result.list
    total.value = result.total
    selectedRowKeys.value = selectedRowKeys.value.filter((key) =>
      tableData.value.some((item) => item.id === key)
    )
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pagination.current = 1
  loadProducts()
}

function handleReset() {
  query.keyword = ''
  query.categoryId = undefined
  query.status = ''
  handleSearch()
}

function openCreateModal() {
  currentProduct.value = null
  modalOpen.value = true
}

function openEditModal(record: ProductItem) {
  currentProduct.value = record
  modalOpen.value = true
}

async function handleSubmit(payload: ProductFormState) {
  await saveProductApi(payload)
  message.success(payload.id ? '商品已更新' : '商品已创建')
  modalOpen.value = false
  loadProducts()
}

async function handleToggleStatus(record: ProductItem) {
  await toggleProductStatusApi(record.id, record.status === 'on_sale' ? 'off_sale' : 'on_sale')
  message.success('商品状态已更新')
  loadProducts()
}

async function handleDelete(id: number) {
  await deleteProductApi(id)
  if (tableData.value.length === 1 && pagination.current > 1) {
    pagination.current -= 1
  }
  selectedRowKeys.value = selectedRowKeys.value.filter((key) => key !== id)
  message.success('商品已删除')
  loadProducts()
}

async function handleBatchDelete() {
  if (selectedRowKeys.value.length === 0) {
    return
  }

  const deleteCount = selectedRowKeys.value.length
  await Promise.all(selectedRowKeys.value.map((id) => deleteProductApi(id)))

  if (deleteCount >= tableData.value.length && pagination.current > 1) {
    pagination.current -= 1
  }

  selectedRowKeys.value = []
  message.success(`已批量删除 ${deleteCount} 个商品`)
  loadProducts()
}

onMounted(async () => {
  categoryOptions.value = await fetchProductCategories()
  await loadProducts()
})
</script>

<style scoped>
.search-form {
  row-gap: 12px;
}

.product-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.product-info img {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  object-fit: cover;
}

.product-meta {
  margin-top: 6px;
  color: #64748b;
  font-size: 12px;
}

.status-on {
  color: #166534;
  background: #dcfce7;
}

.status-off {
  color: #9a3412;
  background: #ffedd5;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
