<template>
  <PageContainer title="用户管理" description="查看会员信息、等级与账户状态，便于后续扩展用户运营功能">
    <a-card class="page-card" :bordered="false">
      <a-table row-key="id" :columns="columns" :data-source="users" :pagination="false">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-badge
              :status="record.status === 'active' ? 'success' : 'default'"
              :text="record.status === 'active' ? '正常' : '禁用'"
            />
          </template>
          <template v-else-if="column.key === 'totalSpend'">
            ¥ {{ record.totalSpend.toLocaleString() }}
          </template>
        </template>
      </a-table>

      <div class="pagination-wrap">
        <a-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="total"
          show-size-changer
          @change="loadUsers"
        />
      </div>
    </a-card>
  </PageContainer>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import { fetchUserList } from '@/api/modules/user'
import type { UserItem } from '@/types/user'

const users = ref<UserItem[]>([])
const total = ref(0)
const pagination = reactive({
  current: 1,
  pageSize: 10
})

const columns = [
  { title: '用户 ID', dataIndex: 'id', key: 'id' },
  { title: '用户名', dataIndex: 'name', key: 'name' },
  { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
  { title: '手机号', dataIndex: 'phone', key: 'phone' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '订单数', dataIndex: 'orderCount', key: 'orderCount' },
  { title: '累计消费', key: 'totalSpend' },
  { title: '状态', key: 'status' },
  { title: '注册时间', dataIndex: 'registerAt', key: 'registerAt' }
]

async function loadUsers() {
  const result = await fetchUserList(pagination)
  users.value = result.list
  total.value = result.total
}

onMounted(loadUsers)
</script>

<style scoped>
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
