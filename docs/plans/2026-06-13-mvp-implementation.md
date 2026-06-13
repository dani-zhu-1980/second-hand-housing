# 二手房 App MVP 实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建贝壳找房式二手房手机端 Web App MVP，含首页、搜索、详情三个核心页面 + 广州 Mock 数据

**Architecture:** Vite + React 18 + Tailwind CSS + React Router v6 + json-server（含中间件），50 条广州房源模拟数据

**Tech Stack:** React 18, Vite 5, Tailwind CSS 3, React Router 6, json-server, lucide-react, @faker-js/faker

---

## Phase 1: 项目初始化

### Task 1: 初始化 Vite + React 项目

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/`

**Step 1: 创建项目**

```bash
npm create vite@latest . -- --template react
```

**Step 2: 安装依赖**

```bash
npm install
npm install react-router-dom tailwindcss @tailwindcss/vite json-server @faker-js/faker lucide-react
```

**Step 3: 配置 Vite**

`vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve('./src') }
  }
})
```

**Step 4: 配置 jsconfig.json 路径别名**

`jsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  }
}
```

**Step 5: 引入 Tailwind**

`src/index.css`:
```css
@import "tailwindcss";
```

**Step 6: Commit**

```bash
git init
git add -A
git commit -m "chore: 初始化 Vite + React + Tailwind 项目"
```

---

### Task 2: 生成 Mock 数据

**Files:**
- Create: `scripts/generate-mock.js`
- Create: `db.json`
- Create: `public/images/`

**Step 1: 编写数据生成脚本**

`scripts/generate-mock.js` — 使用 faker 生成 50 条广州房源数据，包含房产亮点、经纪人、周边配套、小区信息等完整字段。

**Step 2: 生成房源图片占位符**

为每套房源生成 `public/images/house-1.jpg` ~ `public/images/house-50.jpg` 占位图（或用 picsum.photos 作为 URL）。

**Step 3: 运行生成脚本**

```bash
node scripts/generate-mock.js
```

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: 生成 50 条广州二手房 Mock 数据"
```

---

### Task 3: 配置 json-server + 中间件

**Files:**
- Create: `server.js`
- Modify: `package.json` （添加启动脚本）

**Step 1: 编写 server.js**

`server.js` — 启动 json-server，注册 `/api/stats/districts` 和 `/api/stats/price-range` 中间件路由。

**Step 2: 配置 npm scripts**

```json
"scripts": {
  "dev": "vite",
  "server": "node server.js",
  "start": "concurrently \"npm run dev\" \"npm run server\""
}
```

安装 `concurrently`:
```bash
npm install -D concurrently
```

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: 配置 json-server + 统计中间件"
```

---

### Task 4: 搭建路由 + App 框架

**Files:**
- Create: `src/App.jsx`
- Create: `src/main.jsx`
- Create: `src/pages/HomePage.jsx`（占位）
- Create: `src/pages/SearchPage.jsx`（占位）
- Create: `src/pages/HouseDetailPage.jsx`（占位）
- Create: `src/pages/FavoritesPage.jsx`（占位）
- Create: `src/pages/MessagesPage.jsx`（占位）
- Create: `src/pages/MyHomePage.jsx`（占位）
- Create: `src/pages/ProfilePage.jsx`（占位）
- Create: `src/utils/api.js`
- Create: `src/context/AppContext.jsx`

**Step 1: 编写 API 工具**

`src/utils/api.js`:
```js
const API_BASE = 'http://localhost:3001'

export async function fetchAPI(path) {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  const data = await res.json()
  const total = res.headers.get('X-Total-Count')
  return { data, total: total ? parseInt(total) : null }
}
```

**Step 2: 编写 AppContext**

`src/context/AppContext.jsx` — 全局状态管理：
- `favorites`：收藏列表（从 json-server 加载）
- `userId`：模拟用户 ID（localStorage 持久化）
- `toggleFavorite(houseId)`：添加/取消收藏
- `isFavorited(houseId)`：判断是否已收藏

**Step 3: 编写 App 路由**

`src/App.jsx` — React Router 路由配置 + Layout 包裹：
- `/` → HomePage
- `/search` → SearchPage
- `/house/:id` → HouseDetailPage
- `/favorites` → FavoritesPage
- `/messages` → MessagesPage
- `/my-home` → MyHomePage
- `/profile` → ProfilePage

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: 搭建路由框架 + API 封装 + 全局状态"
```

---

## Phase 2: 共享组件

### Task 5: 底部导航栏 TabBar

**Files:**
- Create: `src/components/layout/TabBar.jsx`
- Modify: `src/App.jsx`（引入 TabBar）

**Step 1: 实现 TabBar 组件**

5 个 Tab 图标使用 lucide-react，当前页高亮。

**Step 2: 集成到 Layout**

**Step 3: Commit**

---

### Task 6: 通用房源卡片 HouseCard

**Files:**
- Create: `src/components/house/HouseCard.jsx`

**Step 1: 实现 HouseCard**

展示封面图、标题、总价（大字）、单价、核心标签、收藏按钮。

**Step 2: Commit**

---

### Task 7: 骨架屏组件

**Files:**
- Create: `src/components/common/Skeleton.jsx`

**Step 1: 实现通用骨架屏**

脉冲动画占位，支持 card/list 两种布局。

**Step 2: Commit**

---

## Phase 3: 首页

### Task 8: 首页完整实现

**Files:**
- Modify: `src/pages/HomePage.jsx`
- Create: `src/hooks/useHouses.js`
- Create: `src/components/home/CitySelector.jsx`
- Create: `src/components/home/IconGrid.jsx`
- Create: `src/components/home/RecommendTabs.jsx`
- Create: `src/components/home/PriceDropList.jsx`

**Step 1: 实现 useHouses hook**

封装房源列表获取逻辑（分页、筛选）。

**Step 2: 实现 CitySelector**

当前仅 "广州 ▼"，点击弹底部 Sheet（单选项）。

**Step 3: 实现 IconGrid**

7 个金刚区图标（买二手房、新房、租房、装修、房贷计算、必看好房、卖房）。

**Step 4: 实现 RecommendTabs**

5 个 Tab（为你推荐、二手房、新房、租房、装修）+ 横向滑动卡片。

**Step 5: 实现 PriceDropList**

降价好房纵向列表 + 滚动触底加载更多。

**Step 6: 组装 HomePage + 骨架屏加载态**

**Step 7: Commit**

---

## Phase 4: 搜索页

### Task 9: 搜索页完整实现

**Files:**
- Modify: `src/pages/SearchPage.jsx`
- Create: `src/components/search/SearchHistory.jsx`
- Create: `src/components/search/FilterBar.jsx`
- Create: `src/components/search/FilterSheet.jsx`
- Create: `src/components/search/SortBar.jsx`

**Step 1: 实现搜索框 + 防抖 + 联想建议**

**Step 2: 实现搜索历史（localStorage）**

**Step 3: 实现 FilterBar + FilterSheet**

底部半屏弹出筛选面板。

**Step 4: 实现 SortBar 排序切换**

**Step 5: 实现搜索结果列表 + 分页**

**Step 6: 组装 SearchPage + 骨架屏**

**Step 7: Commit**

---

## Phase 5: 房源详情页

### Task 10: 房源详情页完整实现

**Files:**
- Modify: `src/pages/HouseDetailPage.jsx`
- Create: `src/components/detail/ImageSwiper.jsx`
- Create: `src/components/detail/Highlights.jsx`
- Create: `src/components/detail/CommunityInfo.jsx`
- Create: `src/components/detail/PriceAnalysis.jsx`
- Create: `src/components/detail/Nearby.jsx`
- Create: `src/components/detail/AgentBar.jsx`
- Create: `src/hooks/useScrollTop.js`

**Step 1: 实现 ImageSwiper（含 VR 标签）**

图片轮播 + 圆点指示器 + VR 蓝色气泡入口。

**Step 2: 实现顶部导航栏（透明→白色渐变）**

滚动监听 `useScrollTop`。

**Step 3: 实现价格信息区**

**Step 4: 实现房源亮点（大字标签）**

**Step 5: 实现小区信息**

**Step 6: 实现房价分析（进度条对比）**

**Step 7: 实现周边配套**

**Step 8: 实现底部经纪人操作栏**

左侧头像+名字+职称（可点击→聊天），右侧在线聊+电话咨询。

**Step 9: 组装 HouseDetailPage + 骨架屏**

**Step 10: Commit**

---

## Phase 6: 底部导航占位页

### Task 11: 收藏页 + 其余占位页

**Files:**
- Modify: `src/pages/FavoritesPage.jsx`（完整实现）
- Modify: `src/pages/MessagesPage.jsx`（占位）
- Modify: `src/pages/MyHomePage.jsx`（占位）
- Modify: `src/pages/ProfilePage.jsx`（占位）
- Create: `src/hooks/useFavorites.js`

**Step 1: 实现 FavoritesPage**

收藏列表 + 空态提示。

**Step 2: 实现 useFavorites hook**

收藏增删查逻辑。

**Step 3: 其余 3 个页面写占位 UI**

**Step 4: Commit**

---

## 每 Phase 完成后

1. 手动运行 `node scripts/sync-docs.js` 更新架构/进度文档
2. 检查 PRD.md 是否需要手动同步
3. 在 `progress.md` 标记完成状态
