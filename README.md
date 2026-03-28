# E-Shop Admin

基于 `Vue 3 + TypeScript + Ant Design Vue + Pinia + Vue Router` 的电商后台管理系统骨架。

## 功能模块

- 登录页
- 后台主布局
- 首页仪表盘
- 商品管理
- 订单管理
- 用户管理
- 角色权限管理

## 启动方式

```bash
npm install
npm run dev
```

> 当前环境未检测到 `node` / `npm`，因此本次未实际执行安装与构建。

## 后端对接

- 前端默认通过 `/api` 访问后端接口。
- Vite 开发代理默认转发到 `http://localhost:3000`。
- 如果你的后端不是这个地址，可以在启动前设置环境变量 `VITE_PROXY_TARGET`。

示例：

```bash
VITE_PROXY_TARGET=http://localhost:3001 npm run dev
```

## 目录结构

```text
src
├─ api
│  ├─ mock.ts
│  └─ modules
├─ components
├─ layout
├─ router
├─ stores
├─ styles
├─ types
├─ utils
└─ views
```

## API 扩展

当前项目已经对接 `eshop-backend` 的 NestJS Swagger 接口，主要接入点包括：

1. `src/utils/request.ts`：统一处理 `code/message/data` 响应结构与 Bearer Token。
2. `src/api/modules/*`：按模块封装登录、商品、订单、会员、角色、仪表盘请求。
3. `vite.config.ts`：本地开发代理到后端服务。
