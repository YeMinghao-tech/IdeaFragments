# 灵感碎片 - 项目开发计划

## 项目概述
一个简洁的卡片式日记应用，用于记录每日灵感碎片。前端使用 React + TypeScript + Vite + TailwindCSS + Zustand。

---

## 当前状态

### 已完成 ✅
- [x] 前端界面框架搭建
- [x] 登录/注册页面 (Mock)
- [x] 首页侧边栏 (日期导航) + 主内容区
- [x] 日记编辑器
- [x] 日记详情页
- [x] 标签管理页面
- [x] 设置页面
- [x] TailwindCSS 主题配置

### 待完善 🔄

---

## 第一阶段：后端 API 开发 ✅

### 1.1 技术选型
- **框架**: FastAPI (Python)
- **数据库**: SQLite
- **ORM**: SQLAlchemy 2.0
- **认证**: JWT (python-jose)
- **密码加密**: bcrypt (passlib)
- **数据验证**: Pydantic v2
- **迁移工具**: Alembic

### 1.4 运行状态
- 服务地址: http://localhost:8001
- API 文档: http://localhost:8001/docs
- 数据库: ./server/diary.db (SQLite)

### 1.2 API 设计

#### 用户接口
| Method | Endpoint | 描述 |
|--------|----------|------|
| POST | /api/auth/register | 注册 |
| POST | /api/auth/login | 登录 |
| GET | /api/auth/me | 获取当前用户 |

#### 日记接口
| Method | Endpoint | 描述 |
|--------|----------|------|
| GET | /api/diaries | 获取日记列表 |
| GET | /api/diaries/:id | 获取单条日记 |
| POST | /api/diaries | 创建日记 |
| PUT | /api/diaries/:id | 更新日记 |
| DELETE | /api/diaries/:id | 删除日记 |

#### 标签接口
| Method | Endpoint | 描述 |
|--------|----------|------|
| GET | /api/tags | 获取标签列表 |
| POST | /api/tags | 创建标签 |
| DELETE | /api/tags/:id | 删除标签 |

#### 图片接口
| Method | Endpoint | 描述 |
|--------|----------|------|
| POST | /api/upload | 上传图片 |

### 1.3 数据库模型

```python
# models/user.py
class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    diaries = relationship("Diary", back_populates="user")
    tags = relationship("Tag", back_populates="user")

# models/diary.py
class Diary(Base):
    __tablename__ = "diaries"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    content = Column(Text)
    images = Column(JSON, default=[])  # List of image URLs
    user_id = Column(String, ForeignKey("users.id"))
    user = relationship("User", back_populates="diaries")
    tags = relationship("Tag", secondary=diary_tags, back_populates="diaries")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

# models/tag.py
class Tag(Base):
    __tablename__ = "tags"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String)
    color = Column(String)
    user_id = Column(String, ForeignKey("users.id"))
    user = relationship("User", back_populates="tags")
    diaries = relationship("Diary", secondary=diary_tags, back_populates="tags")

# 中间表
diary_tags = Table("diary_tags", Base.metadata,
    Column("diary_id", String, ForeignKey("diaries.id")),
    Column("tag_id", String, ForeignKey("tags.id"))
)
```

---

## 第二阶段：前端功能完善

### 2.1 API 集成
- [ ] 配置环境变量 (VITE_API_URL)
- [ ] 封装 fetch/axios 请求
- [ ] 添加请求拦截器 (JWT token)
- [ ] 添加响应拦截器 (错误处理)

### 2.2 功能实现
- [ ] 替换 Mock 登录为真实 API
- [ ] 日记 CRUD 操作
- [ ] 标签 CRUD 操作
- [ ] 图片上传组件

### 2.3 状态管理
- [ ] 用户认证状态 (Zustand)
- [ ] 全局错误处理
- [ ] 加载状态管理

---

## 第三阶段：用户体验优化

### 3.1 交互完善
- [ ] 表单验证 (登录/注册/编辑器)
- [ ] 错误提示 (Toast 组件)
- [ ] 成功提示
- [ ] 确认对话框 (删除等危险操作)

### 3.2 加载状态
- [ ] 骨架屏 (Skeleton)
- [ ] 按钮 Loading 状态
- [ ] 分页/无限滚动

### 3.3 空状态
- [ ] 无日记时引导
- [ ] 无标签时引导
- [ ] 搜索无结果

---

## 第四阶段：高级功能

### 4.1 搜索
- [ ] 关键词搜索
- [ ] 按标签筛选
- [ ] 按日期范围筛选

### 4.2 数据导出
- [ ] 导出为 JSON
- [ ] 导出为 Markdown

### 4.3 深色模式
- [ ] 主题切换开关
- [ ] Tailwind 深色模式配置
- [ ] 本地存储主题偏好

---

## 第五阶段：部署上线

### 5.1 前端
- [ ] Vite 构建优化
- [ ] 环境变量配置
- [ ] 部署到 Vercel / Netlify

### 5.2 后端
- [ ] PM2 进程管理
- [ ] Nginx 反向代理
- [ ] SSL 证书
- [ ] 部署到 Railway / Render / 自己的服务器

---

## 文件结构

```
cc-test/
├── PLAN.md                 # 本计划文件
├── web/                    # 前端
│   ├── src/
│   │   ├── api/           # API 请求封装
│   │   ├── components/     # 组件
│   │   ├── hooks/         # 自定义 Hooks
│   │   ├── pages/         # 页面
│   │   ├── store/        # Zustand Store
│   │   └── types/        # TypeScript 类型
│   └── ...
└── server/                 # 后端 (待创建)
    ├── app/
    │   ├── __init__.py
    │   ├── main.py       # FastAPI 入口
    │   ├── database.py    # SQLAlchemy 配置
    │   ├── models/       # 数据模型
    │   ├── schemas/      # Pydantic 验证模型
    │   ├── routers/      # API 路由
    │   ├── services/     # 业务逻辑
    │   └── auth.py       # JWT 认证
    ├── alembic/          # 数据库迁移
    ├── requirements.txt
    └── ...
```

---

## 里程碑

| 阶段 | 目标 | 预计时间 |
|------|------|----------|
| Phase 1 | 后端 API 开发 | 2-3 天 |
| Phase 2 | 前端 API 集成 | 1-2 天 |
| Phase 3 | 交互优化 | 1 天 |
| Phase 4 | 高级功能 | 1-2 天 |
| Phase 5 | 部署上线 | 1 天 |

---

## 如何开始

```bash
# 1. 创建后端项目
mkdir -p server
cd server
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 2. 安装依赖
pip install fastapi uvicorn sqlalchemy python-jose[cryptography] passlib[bcrypt] python-multipart alembic

# 3. 创建项目结构
server/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI 入口
│   ├── database.py      # 数据库配置
│   ├── models/          # SQLAlchemy 模型
│   ├── schemas/         # Pydantic 模型
│   ├── routers/         # API 路由
│   ├── services/        # 业务逻辑
│   └── auth.py          # 认证逻辑
├── alembic/             # 数据库迁移
└── requirements.txt

# 4. 运行
uvicorn app.main:app --reload
# 访问 http://localhost:8000/docs 查看自动生成的 API 文档
```
