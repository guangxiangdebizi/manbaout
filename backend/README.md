# Backend 服务

基于 Django + DRF + Channels 的后端骨架，负责认证、联系人、会话、动态与通知等核心能力。

## 快速开始

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

开发使用 SQLite，后续可切换 PostgreSQL。实时消息通过 Channels/Redis 扩展，WebSocket ASGI 入口已配置，后续只需在各模块内补充 routing 定义。
