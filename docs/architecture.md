# 架构文档 — 贝壳找房式二手房 App

> 最后更新: 2026-06-14
> 版本: v1.0-MVP（完成）

---

## 一、技术栈

| 层 | 技术 | 版本 |
|---|------|------|
| 框架 | React | 18.x |
| 构建 | Vite | 5.x |
| 语言 | JavaScript | ES2020+ |
| 样式 | Tailwind CSS | 4.x |
| 路由 | React Router | 6.x |
| 图标 | lucide-react | latest |
| API 模拟 | json-server | 0.17.x |
| 数据生成 | @faker-js/faker | 8.x |
| Git Hook | husky | 9.x |

---

## 二、项目目录结构

```
二手房开发/
├── docs/
│   ├── PRD.md               # 产品需求文档
│   ├── architecture.md       # 架构文档（本文件）
│   ├── codebuddy.md          # 编码规范与约束
│   └── progress.md           # 开发进度追踪
├── public/
│   └── images/
│       └── houses/           # 房源图片静态资源（12 张 AI 生成图）
├── scripts/
│   └── sync-docs.js          # 文档同步脚本（手动执行）
├── src/
│   ├── components/           # 可复用 UI 组件
│   │   ├── layout/           # 布局组件 (TabBar)
│   │   ├── house/            # 房源相关 (HouseCard)
│   │   ├── home/             # 首页 (CitySelector, IconGrid, PriceDropList, RecommendTabs)
│   │   ├── search/           # 搜索 (FilterBar, FilterSheet, SortBar, SearchHistory)
│   │   ├── detail/           # 详情 (ImageSwiper, AgentBar, CommunityInfo, Highlights, Nearby, PriceAnalysis)
│   │   └── common/           # 通用组件 (Skeleton)
│   ├── pages/
│   │   ├── HomePage.jsx      # 首页
│   │   ├── SearchPage.jsx    # 搜索页
│   │   ├── HouseDetailPage.jsx # 房源详情页
│   │   ├── FavoritesPage.jsx # 收藏页
│   │   ├── MessagesPage.jsx  # 消息页（占位）
│   │   ├── MyHomePage.jsx    # 我家（占位）
│   │   └── ProfilePage.jsx   # 我的（占位）
│   ├── hooks/                # 自定义 Hooks
│   │   ├── useHouses.js      # 房源数据获取
│   │   ├── useFavorites.js   # 收藏逻辑
│   │   └── useScrollTop.js   # 滚动监听
│   ├── context/              # React Context
│   │   └── AppContext.jsx    # 全局状态（收藏、用户）
│   ├── utils/
│   │   └── api.js            # API 请求封装
│   ├── App.jsx               # 根组件 + 路由
│   ├── main.jsx              # 入口
│   └── index.css             # Tailwind + 全局样式
├── db.json                   # json-server 数据库
├── server.js                 # json-server 启动 + 中间件
├── package.json
├── jsconfig.json             # 路径别名配置
├── vite.config.js
└── .husky/
    └── post-commit           # Git post-commit hook（已禁用）
```

---

## 三、API 设计

### 3.1 json-server 路由

| 方法 | 路由 | 说明 |
|------|------|------|
| GET | `/houses` | 房源列表，支持 `q`, `district`, `bizCircle`, `price_gte`, `price_lte`, `rooms`, `area_gte`, `area_lte`, `_sort`, `_order`, `_page`, `_limit` |
| GET | `/houses/:id` | 房源详情 |
| GET | `/favorites` | 收藏列表，支持 `userId` 过滤 |
| GET | `/favorites?_expand=house` | 收藏列表 + 房源详情联表 |
| POST | `/favorites` | 添加收藏 `{ userId, houseId }` |
| DELETE | `/favorites/:id` | 取消收藏 |

### 3.2 中间件自定义路由

| 方法 | 路由 | 说明 |
|------|------|------|
| GET | `/api/stats/districts` | 区域房源数量分布 |
| GET | `/api/stats/price-range` | 价格区间统计 |

### 3.3 响应格式

```json
{
  "data": [...],
  "total": 128    // X-Total-Count 响应头
}
```

---

## 四、组件树

```
App
├── TabBarLayout
│   ├── TabBar (首页/收藏/消息/我家/我的)
│   └── <Outlet>
│       ├── HomePage
│       │   ├── CitySelector
│       │   ├── SearchBar
│       │   ├── IconGrid (金刚区)
│       │   ├── RecommendTabs + RecommendCards
│       │   └── PriceDropList (降价好房)
│       ├── SearchPage
│       │   ├── SearchInput
│       │   ├── SearchHistory
│       │   ├── SearchSuggestions
│       │   ├── FilterBar + FilterSheet
│       │   └── HouseList
│       ├── HouseDetailPage
│       │   ├── ImageSwiper + VRBadge
│       │   ├── PriceSection
│       │   ├── Highlights
│       │   ├── CommunityInfo
│       │   ├── PriceAnalysis
│       │   ├── Nearby
│       │   └── AgentBar
│       ├── FavoritesPage
│       ├── MessagesPage
│       ├── MyHomePage
│       └── ProfilePage
```

---

## 五、数据流

```
User Action → Page Component → Custom Hook → api.js (fetch)
                                                ↓
                                         json-server (port 3001)
                                                ↓
                                         db.json + 中间件
                                                ↓
                                         Response → Hook → Context → UI
```

- **收藏状态**：通过 `AppContext` 全局管理，`localStorage` 持久化 userId
- **搜索参数**：通过 URL query string 同步，支持分享
- **列表状态**：各页面独立管理分页、筛选参数
