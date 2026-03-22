# 灵感碎片

一个简洁的卡片式日记应用，用于记录每日灵感碎片。

![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?logo=fastapi)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite)

## 功能特点

- 📝 快速记录灵感碎片
- 🏷️ 标签分类管理
- 📅 按日期侧边栏导航（7天内按天、7-30天按周、30天+按月）
- 😊 表情支持
- 📱 响应式设计
- 🔐 用户认证系统
- 💾 数据持久化存储

## 技术栈

### 前端
- React 18 + TypeScript
- Vite 5
- TailwindCSS 3
- Zustand (状态管理)
- React Router DOM 6
- react-markdown

### 后端
- FastAPI (Python)
- SQLAlchemy 2.0
- SQLite
- JWT 认证

## 项目结构

```
cc-test/
├── web/                    # 前端项目
│   ├── src/
│   │   ├── api/           # API 请求封装
│   │   ├── components/     # 组件
│   │   ├── pages/         # 页面
│   │   ├── store/         # Zustand 状态管理
│   │   └── types/         # 类型定义
│   └── README.md
│
├── server/                 # 后端项目
│   ├── app/
│   │   ├── models/       # 数据模型
│   │   ├── schemas/      # Pydantic 验证
│   │   ├── routers/      # API 路由
│   │   └── main.py       # 入口文件
│   └── README.md
│
├── PLAN.md               # 开发计划
└── README.md            # 项目说明
```

## 快速开始

### 环境要求

- Node.js 18+
- Python 3.9+
- npm 或 yarn

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd cc-test
```

### 2. 启动后端

```bash
cd server

# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate    # Windows

# 安装依赖
pip install -r requirements.txt

# 启动服务
uvicorn app.main:app --reload --port 8000
```

后端运行在 http://localhost:8000
API 文档：http://localhost:8000/docs

### 3. 启动前端

```bash
cd web

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端运行在 http://localhost:5173

### 4. 使用应用

1. 打开 http://localhost:5173
2. 注册新账号
3. 开始记录灵感碎片

## API 文档

后端 API 文档使用 Swagger UI 提供交互式测试：

- http://localhost:8000/docs (Swagger)
- http://localhost:8000/redoc (ReDoc)

### 主要接口

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/auth/register` | POST | 用户注册 |
| `/api/auth/login` | POST | 用户登录 |
| `/api/auth/me` | GET | 获取当前用户 |
| `/api/diaries` | GET/POST | 获取/创建日记 |
| `/api/diaries/{id}` | GET/PUT/DELETE | 单条日记 CRUD |
| `/api/tags` | GET/POST | 获取/创建标签 |
| `/api/tags/{id}` | DELETE | 删除标签 |

## 配置说明

### 前端 API 地址

前端默认连接 `http://localhost:8000`。如需修改，编辑：

```
web/src/api/index.ts
```

### JWT 密钥

生产环境请修改后端密钥：

```
server/app/auth.py
```

```python
SECRET_KEY = "your-secret-key-change-in-production"
```

## 开发计划

参见 [PLAN.md](./PLAN.md)

## 许可证

MIT License
