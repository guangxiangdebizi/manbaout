# 前端应用

React + Vite + TypeScript 打造的前端控制台。当前实现了基础路由、状态管理与 API 客户端骨架，可与 Django 后端独立运行（默认端口 5173）。

## 快速开始

```bash
npm install
cp .env.example .env
npm run dev
```

开发阶段通过 Vite 代理 `/api` 请求到 `http://localhost:8000`，方便与后端联调。后续将接入 Google OAuth、即时通讯 WebSocket、联系人和动态等模块。
