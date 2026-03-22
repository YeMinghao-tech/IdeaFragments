# 灵感碎片 - API 文档

## 概述

后端 API 服务，用于日记应用的数据存储和认证。

**基础 URL**: `http://localhost:8001`

**API 文档**: `http://localhost:8001/docs` (Swagger UI，可交互测试)

---

## 认证

除 `/api/auth/*` 外的所有接口都需要 JWT Token 认证。

### 请求头格式

```
Authorization: Bearer <access_token>
```

---

## 接口列表

### 认证接口 `/api/auth`

#### 注册
```
POST /api/auth/register
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (201):
{
  "id": "uuid",
  "email": "user@example.com",
  "created_at": "2026-03-22T04:20:53.377958"
}

Errors:
- 400: 该邮箱已被注册
```

#### 登录
```
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer"
}

Errors:
- 401: 邮箱或密码错误
```

#### 获取当前用户
```
GET /api/auth/me
Authorization: Bearer <token>

Response (200):
{
  "id": "uuid",
  "email": "user@example.com",
  "created_at": "2026-03-22T04:20:53.377958"
}

Errors:
- 401: 无效的认证凭据
```

---

### 日记接口 `/api/diaries`

#### 获取日记列表
```
GET /api/diaries
Authorization: Bearer <token>

Query Parameters:
- skip: int (default: 0) - 跳过数量
- limit: int (default: 50, max: 100) - 返回数量
- tag_id: string (optional) - 按标签筛选
- start_date: string (optional) - 开始日期 YYYY-MM-DD
- end_date: string (optional) - 结束日期 YYYY-MM-DD
- search: string (optional) - 搜索内容关键词

Response (200):
[
  {
    "id": "uuid",
    "content": "日记内容",
    "images": ["url1", "url2"],
    "user_id": "uuid",
    "tags": [
      {
        "id": "uuid",
        "name": "工作",
        "color": "#5B8DEF",
        "created_at": "2026-03-22T04:20:53.377958"
      }
    ],
    "created_at": "2026-03-22T04:21:44.754897",
    "updated_at": "2026-03-22T04:21:44.754902"
  }
]
```

#### 获取单条日记
```
GET /api/diaries/{diary_id}
Authorization: Bearer <token>

Response (200): 同上单条格式

Errors:
- 404: 日记不存在
```

#### 创建日记
```
POST /api/diaries
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "content": "今天学到了很多新东西！",
  "images": [],
  "tag_ids": []
}

Response (201):
{
  "id": "uuid",
  "content": "今天学到了很多新东西！",
  "images": [],
  "user_id": "uuid",
  "tags": [],
  "created_at": "2026-03-22T04:21:44.754897",
  "updated_at": "2026-03-22T04:21:44.754902"
}
```

#### 更新日记
```
PUT /api/diaries/{diary_id}
Authorization: Bearer <token>
Content-Type: application/json

Request (所有字段可选):
{
  "content": "更新后的内容",
  "images": ["new_url"],
  "tag_ids": ["tag_uuid"]
}

Response (200): 更新后的日记对象

Errors:
- 404: 日记不存在
```

#### 删除日记
```
DELETE /api/diaries/{diary_id}
Authorization: Bearer <token>

Response (204): No Content

Errors:
- 404: 日记不存在
```

---

### 标签接口 `/api/tags`

#### 获取标签列表
```
GET /api/tags
Authorization: Bearer <token>

Response (200):
[
  {
    "id": "uuid",
    "name": "工作",
    "color": "#5B8DEF",
    "created_at": "2026-03-22T04:20:53.377958"
  }
]
```

#### 创建标签
```
POST /api/tags
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "name": "工作",
  "color": "#5B8DEF"
}

Response (201):
{
  "id": "uuid",
  "name": "工作",
  "color": "#5B8DEF",
  "created_at": "2026-03-22T04:20:53.377958"
}

Errors:
- 400: 该标签已存在
```

#### 删除标签
```
DELETE /api/tags/{tag_id}
Authorization: Bearer <token>

Response (204): No Content

Errors:
- 404: 标签不存在
```

---

## 数据模型

### User
| 字段 | 类型 | 说明 |
|------|------|------|
| id | string (UUID) | 主键 |
| email | string | 邮箱，唯一索引 |
| hashed_password | string | 加密后的密码 |
| created_at | datetime | 创建时间 |

### Diary
| 字段 | 类型 | 说明 |
|------|------|------|
| id | string (UUID) | 主键 |
| content | text | 日记内容 |
| images | JSON array | 图片 URL 列表 |
| user_id | string | 所属用户 ID |
| created_at | datetime | 创建时间 |
| updated_at | datetime | 更新时间 |

### Tag
| 字段 | 类型 | 说明 |
|------|------|------|
| id | string (UUID) | 主键 |
| name | string | 标签名称 |
| color | string | 标签颜色 |
| user_id | string | 所属用户 ID |
| created_at | datetime | 创建时间 |

---

## 启动服务

```bash
cd server

# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装依赖
pip install -r requirements.txt

# 启动服务
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# 或指定端口
uvicorn app.main:app --reload --port 8001
```

---

## 环境要求

- Python 3.9+
- SQLite (内置，无需安装)

---

## 项目结构

```
server/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI 入口
│   ├── database.py      # SQLite 配置
│   ├── auth.py          # JWT 认证逻辑
│   ├── models/
│   │   ├── __init__.py
│   │   └── models.py    # SQLAlchemy 模型
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── schemas.py   # Pydantic 模型
│   └── routers/
│       ├── __init__.py
│       ├── auth.py      # 认证路由
│       ├── diaries.py   # 日记路由
│       └── tags.py      # 标签路由
├── requirements.txt
├── diary.db             # SQLite 数据库文件
└── README.md            # 本文档
```
