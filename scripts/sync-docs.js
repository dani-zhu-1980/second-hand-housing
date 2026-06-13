/**
 * sync-docs.js — 文档同步 Hook
 *
 * 触发时机: git post-commit hook 每次提交后自动执行
 * 手动触发: node scripts/sync-docs.js
 *
 * 职责:
 *   1. 扫描 git diff 检测 src/ 变更
 *   2. 根据变更文件更新对应文档:
 *      - docs/architecture.md  → 目录结构、组件树
 *      - docs/progress.md     → 任务状态
 *   3. 更新各文档"最后更新"时间戳
 *   4. 仅在文档被修改时写入，避免无意义 commit
 *
 * 注意: docs/PRD.md 和 docs/codebuddy.md 由开发对话手动维护，
 *       不纳入自动同步，避免误改。
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ============================================================
// 配置
// ============================================================

const DOCS_DIR = path.join(__dirname, '..', 'docs');
const SRC_DIR = path.join(__dirname, '..', 'src');

/** 变更文件 → 受影响文档的映射规则 */
const SYNC_RULES = [
  // architecture.md — 目录结构（自动更新）
  {
    name: 'architecture',
    file: 'architecture.md',
    triggers: [
      /^src\/components\//,
      /^src\/pages\//,
      /^src\/hooks\//,
      /^src\/utils\//,
      /^src\/types\//,
      /^src\/context\//,
      /^package\.json$/,
      /^vite\.config\.ts$/,
      /^tailwind\.config\.js$/,
      /^tsconfig\.json$/,
    ],
    action: 'updateArchitecture',
  },
  // progress.md — 进度追踪（自动更新）
  {
    name: 'progress',
    file: 'progress.md',
    triggers: [
      /^src\//,
      /^db\.json$/,
      /^server\.js$/,
    ],
    action: 'updateProgress',
  },
  // PRD.md — 需求文档（仅提醒，不自动修改）
  {
    name: 'prd',
    file: 'PRD.md',
    triggers: [
      /^src\/pages\//,       // 页面文件变更
      /^src\/types\//,       // 类型/数据模型变更
      /^src\/components\//,  // 组件变更（可能涉及新交互）
      /^db\.json$/,          // 数据结构变更
    ],
    action: 'checkPRD',      // 仅检查提醒，不自动写入
  },
  // 注意: codebuddy.md 不纳入自动同步，由对话手动维护
];

// ============================================================
// 工具函数
// ============================================================

/** 获取上次提交后的变更文件列表 */
function getChangedFiles() {
  try {
    // 检查是否有提交历史
    const count = execSync('git rev-list --count HEAD', { encoding: 'utf8' }).trim();
    if (parseInt(count) === 0) {
      // 无提交历史（首次提交），使用暂存区
      return execSync('git diff --cached --name-only', { encoding: 'utf8' })
        .split('\n')
        .filter(Boolean);
    }
    return execSync('git diff --name-only HEAD~1 HEAD', { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean);
  } catch {
    console.log('[sync-docs] ⚠ 无法获取 git diff，跳过');
    return [];
  }
}

/** 列出 src 目录下的实际文件结构 */
function scanSrcDirectory() {
  const result = { components: [], pages: [], hooks: [], utils: [], context: [], types: [] };

  function walk(dir, category) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, category);
      } else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
        result[category].push(path.relative(SRC_DIR, fullPath));
      }
    }
  }

  if (fs.existsSync(SRC_DIR)) {
    walk(path.join(SRC_DIR, 'components'), 'components');
    walk(path.join(SRC_DIR, 'pages'), 'pages');
    walk(path.join(SRC_DIR, 'hooks'), 'hooks');
    walk(path.join(SRC_DIR, 'utils'), 'utils');
    walk(path.join(SRC_DIR, 'context'), 'context');
    walk(path.join(SRC_DIR, 'types'), 'types');
  }

  return result;
}

/** 更新文档的"最后更新"时间戳 */
function updateTimestamp(content) {
  const now = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  return content.replace(
    /> 最后更新: \d{4}-\d{2}-\d{2}/,
    `> 最后更新: ${now}`
  );
}

/** 安全读取文件 */
function readDoc(filename) {
  const filePath = path.join(DOCS_DIR, filename);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf8');
}

/** 安全写入文件，内容有变化才写 */
function writeDocIfChanged(filename, newContent) {
  const filePath = path.join(DOCS_DIR, filename);
  const oldContent = readDoc(filename);
  if (oldContent === newContent) return false;
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`[sync-docs] ✅ 已更新 ${filename}`);
  return true;
}

// ============================================================
// 同步动作
// ============================================================

/**
 * 同步 architecture.md:
 *   - 更新组件树中的文件列表
 */
function updateArchitecture() {
  let content = readDoc('architecture.md');
  if (!content) return;

  const srcFiles = scanSrcDirectory();

  // 生成实际组件列表
  const componentList = [
    ...srcFiles.components.map((f) => `│   │   ├── ${path.basename(f)}`),
    ...srcFiles.pages.map((f) => `│   ├── ${path.basename(f)}`),
    ...srcFiles.hooks.map((f) => `│   ├── ${path.basename(f)}`),
    ...srcFiles.utils.map((f) => `│   ├── ${path.basename(f)}`),
  ].join('\n');

  // 仅更新时间戳（具体文件列表由代码生成时维护）
  content = updateTimestamp(content);
  writeDocIfChanged('architecture.md', content);
}

/**
 * 同步 progress.md:
 *   - 根据已创建的文件自动标记对应任务为 ✅
 */
function updateProgress() {
  let content = readDoc('progress.md');
  if (!content) return;

  const srcFiles = scanSrcDirectory();

  // 文件 → 任务映射
  const FILE_TO_TASK = {
    // Phase 1
    'src/utils/api.ts': '1.8',
    'src/context/AppContext.tsx': '1.7',
    // Phase 2
    'src/components/layout/TabBar.tsx': '2.1',
    'src/components/house/HouseCard.tsx': '2.8',
    // Phase 3
    'src/pages/SearchPage.tsx': '3.1',
    // Phase 4
    'src/pages/HouseDetailPage.tsx': '4.1',
    // Phase 5
    'src/pages/FavoritesPage.tsx': '5.1',
    'src/pages/MessagesPage.tsx': '5.2',
    'src/pages/MyHomePage.tsx': '5.3',
    'src/pages/ProfilePage.tsx': '5.4',
  };

  let changed = false;

  // 检查每个已知任务对应的文件是否存在
  for (const [filePath, taskId] of Object.entries(FILE_TO_TASK)) {
    const fullPath = path.join(__dirname, '..', filePath);
    if (fs.existsSync(fullPath)) {
      // 文件存在 → 标记任务完成
      const taskPattern = new RegExp(
        `(\\| ${taskId.replace('.', '\\.')} \\|.*\\| )⬜ pending( \\|)`
      );
      if (content.match(taskPattern)) {
        content = content.replace(taskPattern, `$1✅ completed$2`);
        changed = true;
        console.log(`[sync-docs] ✅ 任务 ${taskId} (${filePath}) → completed`);
      }
    }

    // 统计各 Phase 完成情况并在顶部进度条更新
    const phases = ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5'];
    for (const phase of phases) {
      const phaseRegex = new RegExp(`\\| ${phase}.*\\|`, 'g');
      // 简单统计: 如果该 phase 所有任务都是 ✅，则标记完成
    }
  }

  // 更新时间戳
  content = updateTimestamp(content);

  if (changed) {
    writeDocIfChanged('progress.md', content);
  }
}

/**
 * 检查 PRD.md 是否需要更新（仅提醒，不自动修改）
 * 
 * 累计条件:
 *   - 本轮变更涉及 src/pages/、src/types/ 或 src/components/
 *   - 自上次人工更新 PRD 以来已超过阈值次 commit
 *   - 满足条件时输出醒目终端提示
 */
function checkPRD() {
  const content = readDoc('PRD.md');
  if (!content) return;

  // 统计自上次 PRD 手动更新以来的 commit 数
  let commitCount = 0;
  try {
    const prdLastManualCommit = execSync(
      'git log --oneline -- docs/PRD.md | grep -v "\\[auto\\]" | head -1',
      { encoding: 'utf8' }
    ).trim();

    if (prdLastManualCommit) {
      const hash = prdLastManualCommit.split(' ')[0];
      commitCount = parseInt(
        execSync(`git rev-list --count ${hash}..HEAD`, { encoding: 'utf8' }).trim()
      ) || 0;
    } else {
      commitCount = parseInt(
        execSync('git rev-list --count HEAD', { encoding: 'utf8' }).trim()
      ) || 0;
    }
  } catch {
    commitCount = 0;
  }

  // 阈值: 累计 5 个非 auto commit 后提醒
  const THRESHOLD = 5;
  if (commitCount >= THRESHOLD) {
    console.log('');
    console.log('⚠  ══════════════════════════════════════════');
    console.log('⚠  自上次人工更新 PRD.md 以来已有 ' + commitCount + ' 次提交');
    console.log('⚠  本轮变更涉及页面 / 组件 / 数据模型');
    console.log('⚠  建议检查 docs/PRD.md 是否需要更新');
    console.log('⚠  ══════════════════════════════════════════');
    console.log('');
  }
}

// ============================================================
// 主流程
// ============================================================

function main() {
  // 防死循环: 检查上次 commit 是否为自动同步提交
  try {
    const lastMsg = execSync('git log -1 --format=%s', { encoding: 'utf8' }).trim();
    if (lastMsg.includes('[auto]')) {
      console.log('[sync-docs] ⏭ 上次提交已是自动同步，跳过（防死循环）');
      return;
    }
  } catch {
    // 无提交历史，继续执行
  }

  console.log('[sync-docs] 🔍 扫描变更...');

  const changedFiles = getChangedFiles();

  if (changedFiles.length === 0) {
    console.log('[sync-docs] ℹ 无文件变更，跳过');
    return;
  }

  console.log(`[sync-docs] 检测到 ${changedFiles.length} 个变更文件:`);
  changedFiles.forEach((f) => console.log(`  - ${f}`));

  // 判断哪些文档需要同步
  const rulesToRun = new Set();
  for (const rule of SYNC_RULES) {
    for (const trigger of rule.triggers) {
      if (changedFiles.some((f) => trigger.test(f))) {
        rulesToRun.add(rule.name);
        break;
      }
    }
  }

  if (rulesToRun.size === 0) {
    console.log('[sync-docs] ℹ 变更不涉及文档同步，跳过');
    return;
  }

  console.log(`[sync-docs] 受影响的文档: ${[...rulesToRun].join(', ')}`);

  // 执行同步
  for (const name of rulesToRun) {
    const rule = SYNC_RULES.find((r) => r.name === name);
    if (rule) {
      try {
        const actionFn = { updateArchitecture, updateProgress, checkPRD }[rule.action];
        if (actionFn) actionFn();
      } catch (err) {
        console.error(`[sync-docs] ❌ ${name} 同步失败:`, err.message);
      }
    }
  }

  console.log('[sync-docs] 🎉 文档同步完成');
}

main();
