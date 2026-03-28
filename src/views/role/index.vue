<template>
  <PageContainer title="角色权限管理" description="展示角色、成员数量与权限集合，便于后续接入权限树编辑">
    <a-row :gutter="[18, 18]">
      <a-col v-for="role in roles" :key="role.id" :xs="24" :lg="12">
        <a-card class="page-card role-card" :bordered="false">
          <div class="role-head">
            <div>
              <h3>{{ role.name }}</h3>
              <span>{{ role.code }}</span>
            </div>
            <a-tag :color="role.status === 'active' ? 'blue' : 'default'">
              {{ role.status === 'active' ? '启用中' : '已停用' }}
            </a-tag>
          </div>
          <p>{{ role.description }}</p>
          <div class="role-metrics">
            <span>成员数：{{ role.memberCount }}</span>
            <span>权限数：{{ role.permissionCount }}</span>
            <span>创建时间：{{ role.createdAt }}</span>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-card class="page-card" :bordered="false">
      <div class="pagination-wrap">
        <a-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="total"
          show-size-changer
          @change="loadRoles"
        />
      </div>
    </a-card>
  </PageContainer>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import { fetchRoleList } from '@/api/modules/user'
import type { RoleItem } from '@/types/user'

const roles = ref<RoleItem[]>([])
const total = ref(0)
const pagination = reactive({
  current: 1,
  pageSize: 6
})

async function loadRoles() {
  const result = await fetchRoleList(pagination)
  roles.value = result.list
  total.value = result.total
}

onMounted(loadRoles)
</script>

<style scoped>
.role-card h3 {
  margin: 0;
  font-size: 18px;
}

.role-card p,
.role-head span {
  color: #64748b;
}

.role-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.role-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
}
</style>
