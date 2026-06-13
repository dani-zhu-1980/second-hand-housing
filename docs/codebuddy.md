# CodeBuddy 编码规范与约束

> 最后更新: 2026-06-13
> 版本: MVP 简化版（TS 后续引入）

---

## 一、通用准则

1. **手术式变更**：只改必须改的部分，不"改进"邻近代码
2. **简约至上**：用最少代码解决问题，不添加未要求的"灵活性"
3. **目标驱动**：每步改动可追溯到用户需求
4. **文档同步**：每完成一个 Page 或 Phase 后手动更新 architecture.md / progress.md，PRD 按需检查
   - 不在每次 commit 时自动同步（post-commit hook 已禁用）
   - `scripts/sync-docs.js` 保留但不自动运行，需要时可手动执行

---

## 二、React 规范

- **函数组件 + Hooks**，不使用 Class 组件
- 组件文件命名：`PascalCase.jsx`（如 `HouseCard.jsx`）
- 单文件不超过 200 行，超长则拆分
- Props 使用 JSDoc 注释或 PropTypes 说明类型
- 避免不必要的 `useMemo` / `useCallback`（先 profile 再优化）
- 事件处理函数命名：`handleXxx`（如 `handleSearch`）

---

## 三、Tailwind CSS 规范

- 优先使用 Tailwind 原子类，不写自定义 CSS（除非必要动画/滚动条）
- 颜色只用 Tailwind 内置色板（slate/gray/blue/green/red/yellow）
- 移动端断点：`sm:` (640px)，容器 `max-w-[480px] mx-auto`
- 安全区适配：`pb-[env(safe-area-inset-bottom)]`
- 复杂样式提取为 `@apply` 指令
- 不使用内联 style（动态值除外）

---

## 四、目录与导入规范

- 组件导入路径使用 `@/` 别名（通过 `jsconfig.json` 配置）：
  - `@/components/*` → `src/components/*`
  - `@/hooks/*` → `src/hooks/*`
  - `@/utils/*` → `src/utils/*`
- 相对导入仅用于同级目录内

---

## 五、API 规范

- 所有 API 调用封装在 `src/utils/api.js`
- 请求方法用常量定义：`API_BASE = 'http://localhost:3001'`
- 错误处理统一封装，返回 `{ data, error }` 模式
- 使用 `fetch` 不引入 axios（减少依赖）

---

## 六、命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件 | PascalCase | `HouseCard.jsx` |
| Hook | camelCase + use 前缀 | `useHouses.js` |
| 工具函数 | camelCase | `formatPrice.js` |
| 常量 | UPPER_SNAKE_CASE | `API_BASE` |
| CSS 文件 | 与组件同名 | `HouseCard.module.css` |

---

## 七、Git 规范

- **手动 commit**，不使用 pre-commit / post-commit hook
- Commit message：中文，格式 `类型: 描述`
  - 类型：`feat` / `fix` / `refactor` / `docs` / `style` / `chore`
  - 示例：`feat: 完成首页房源推荐区`

---

## 八、已知待办

- [ ] MVP 完成后引入 TypeScript（参考 progress.md Phase 1 任务）
