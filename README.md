# Manba 社交即时通讯平台

前后端分离架构：后端使用 Django + DRF + Channels，前端使用 React + Vite + TypeScript。当前搭建了基础目录结构、依赖清单、环境配置与第一批占位模块，方便后续快速扩展。

## 目录结构

- `backend/`：Django 服务，包含认证、联系人、会话、动态、通知等应用骨架。
- `frontend/`：React 前端，内置路由、状态管理、API 客户端以及基础界面框架。

## 本地开发

### 后端

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### 前端

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

默认前端运行在 `5173` 端口，并通过 Vite 代理把 `/api` 请求转发到后端 `8000` 端口。

## 后续规划

- 接入 Google OAuth 完成真实登录流程
- 完成联系人、会话、动态、通知等 API 与数据模型
- 构建 WebSocket 消息通道与 Redis 集成
- 设计前端模块化页面与实时更新体验
