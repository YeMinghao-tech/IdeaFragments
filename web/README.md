# 灵感碎片 - 前端

一个简洁的卡片式日记应用前端，用于记录每日灵感碎片。

## 技术栈

- **框架**: React 18
- **构建工具**: Vite 5
- **语言**: TypeScript
- **样式**: TailwindCSS 3
- **状态管理**: Zustand
- **路由**: React Router DOM 6
- **Markdown**: react-markdown

## 项目结构

```
web/
├── src/
│   ├── api/           # API 请求封装
│   │   └── index.ts  # API 客户端
│   ├── components/   # 组件
│   │   └── DiaryCard.tsx
│   ├── pages/        # 页面
│   │   ├── HomePage.tsx      # 首页（侧边栏 + 日记列表）
│   │   ├── LoginPage.tsx     # 登录
│   │   ├── RegisterPage.tsx  # 注册
│   │   ├── EditorPage.tsx    # 编辑器
│   │   ├── DetailPage.tsx    # 日记详情
│   │   ├── TagsPage.tsx      # 标签管理
│   │   └── SettingsPage.tsx  # 设置
│   ├── store/        # Zustand 状态管理
│   │   └── diaryStore.ts
│   ├── types/       # 类型定义
│   │   └── index.ts
│   ├── App.tsx      # 根组件
│   ├── main.tsx    # 入口文件
│   └── index.css   # 全局样式
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 功能特性

- [x] 用户注册/登录（JWT 认证）
- [x] 日记列表（按日期分组，侧边栏导航）
- [x] 创建/编辑/删除日记
- [x] 标签管理
- [x] Markdown 内容支持
- [ ] 图片上传
- [ ] 深色模式
- [ ] 数据导出

## 界面预览

### 首页
- 左侧：日期侧边栏（7天内按天、7-30天按周、30天以上按月）
- 右侧：选中日期的日记列表
- 右下角：新建日记按钮

### 日记卡片
- 纯文字设计，无需图片封面
- 日期 + 内容预览 + 标签
- 悬停上浮动效

## 启动开发服务器

```bash
cd web
npm install
npm run dev
```

访问 http://localhost:5173

## 构建生产版本

```bash
npm run build
npm run preview
```

## API 配置

前端默认连接 `http://localhost:8001` 的后端 API。

如需修改，编辑 `src/api/index.ts`:

```typescript
const API_BASE_URL = 'http://localhost:8001';  // 修改这里
```

## 页面说明

### 首页 `/`
显示所有日记，按日期分组。需要登录。

### 登录 `/login`
用户邮箱 + 密码登录。

### 注册 `/register`
新用户注册。

### 编辑器 `/editor` 或 `/editor/:id`
- 新建日记：直接访问 `/editor`
- 编辑日记：访问 `/editor/{diary_id}`

### 日记详情 `/diary/:id`
查看完整日记内容和图片。

### 标签管理 `/tags`
创建/删除标签。

### 设置 `/settings`
用户信息和退出登录。

## 状态管理

使用 Zustand 管理全局状态：

```typescript
const {
  diaries,          // 日记列表
  tags,            // 标签列表
  isAuthenticated, // 是否登录
  currentUser,     // 当前用户
  login,           // 登录
  logout,          // 登出
  createDiary,     // 创建日记
  // ...
} = useDiaryStore();
```

## 样式规范

### 颜色
```css
primary: #6366F1      /* 主色 - 靛蓝紫 */
bg-warm: #F8F6F3      /* 背景 - 温暖米白 */
text-primary: #1F2937 /* 主文字 */
text-secondary: #6B7280 /* 次要文字 */
```

### 组件样式
- 卡片圆角: `rounded-2xl` (16px)
- 阴影: `shadow-card`
- 悬停: `hover:shadow-card-hover hover:-translate-y-0.5`
