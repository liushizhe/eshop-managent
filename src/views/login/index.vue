<template>
  <div class="login-page">
    <div class="login-hero">
      <span class="hero-badge">Vue3 Admin Suite</span>
      <h1>让商品、订单与权限管理保持同一个节奏。</h1>
      <p>
        这是一套按模块拆分的电商后台骨架，路由、状态、布局与 API 层已预留好扩展位，方便直接接入后端服务。
      </p>
      <div class="hero-metrics">
        <div>
          <strong>7+</strong>
          <span>核心模块</span>
        </div>
        <div>
          <strong>Mock Ready</strong>
          <span>可快速替换真实接口</span>
        </div>
      </div>
    </div>

    <a-card class="login-card page-card" :bordered="false">
      <div class="login-card-header">
        <h2>欢迎登录</h2>
        <p>输入管理员账号进入后台</p>
      </div>

      <a-form layout="vertical" :model="formState" @finish="handleSubmit">
        <a-form-item
          label="用户名"
          name="username"
          :rules="[{ required: true, message: '请输入用户名' }]"
        >
          <a-input v-model:value="formState.username" placeholder="admin" size="large" />
        </a-form-item>

        <a-form-item
          label="密码"
          name="password"
          :rules="[{ required: true, message: '请输入密码' }]"
        >
          <a-input-password
            v-model:value="formState.password"
            placeholder="123456"
            size="large"
          />
        </a-form-item>

        <a-form-item>
          <a-button type="primary" html-type="submit" block size="large" :loading="submitting">
            登录系统
          </a-button>
        </a-form-item>
      </a-form>

      <a-alert
        message="演示账号：admin / 123456"
        type="info"
        show-icon
        :closable="false"
      />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '@/stores/modules/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const submitting = ref(false)

const formState = reactive({
  username: 'admin',
  password: '123456'
})

async function handleSubmit() {
  try {
    submitting.value = true
    await authStore.login(formState)
    message.success('登录成功')
    router.push(String(route.query.redirect ?? '/dashboard'))
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) 420px;
  align-items: center;
  gap: 48px;
  min-height: 100vh;
  padding: 48px min(6vw, 88px);
}

.login-hero h1 {
  max-width: 560px;
  margin: 18px 0 14px;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.1;
  color: #0f172a;
}

.login-hero p {
  max-width: 580px;
  font-size: 16px;
  line-height: 1.75;
  color: #475569;
}

.hero-badge {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(22, 119, 255, 0.12);
  color: #0f5fd6;
  font-weight: 700;
}

.hero-metrics {
  display: flex;
  gap: 18px;
  margin-top: 28px;
}

.hero-metrics div {
  min-width: 160px;
  padding: 18px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.68);
  box-shadow: 0 20px 30px rgba(15, 23, 42, 0.05);
}

.hero-metrics strong {
  display: block;
  font-size: 24px;
  color: #0f172a;
}

.hero-metrics span {
  color: #64748b;
}

.login-card {
  padding: 18px;
  background: rgba(255, 255, 255, 0.9);
}

.login-card-header h2 {
  margin: 0;
  font-size: 28px;
  color: #0f172a;
}

.login-card-header p {
  margin: 10px 0 24px;
  color: #64748b;
}

@media (max-width: 980px) {
  .login-page {
    grid-template-columns: 1fr;
  }
}
</style>
