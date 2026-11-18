# 项目协作指南

## 项目概况

这是 React 学习项目「未完 · Notes」，目前是以 Markdown 写作、通过 API 读取文章的个人博客。
使用 React 19、TypeScript 6、Vite 8、React Router 7、Zustand 5 和 Tailwind CSS 4；依赖由 npm 管理。

- 默认用中文交流。解释概念时结合项目中的代码和小例子；仅询问原理、语法时，不顺带修改代码。
- 开始修改前检查工作区，保留用户已有的暂存和未暂存改动，不顺带重构或格式化无关文件。
- 本文件是项目指令的唯一维护入口。根目录 `CLAUDE.md` 是指向 `AGENTS.md` 的相对软链接，保持链接关系，不维护两份副本。
- Treat the current source and configuration as authoritative. `docs/README.md` is the project overview; the root `README.md` links to it.

## 常用命令与验证

在项目根目录运行：

| 命令 | 用途 |
| --- | --- |
| `npm ci` | 根据 `package-lock.json` 安装依赖 |
| `npm run dev` | 启动 Vite 开发服务器，默认端口 5173 |
| `npm run build` | 执行 `tsc -b` 类型检查并构建到 `dist/` |
| `npm run lint` | 运行 ESLint |
| `npm run preview` | 预览构建产物，不会启动后端 |

- 修改应用代码后运行 `npm run build` 和 `npm run lint`，按改动范围手测页面。当前没有前端测试脚本或已配置的测试框架。
- 样式和主题改动检查浅色、深色及相关响应式边界；路由和数据改动检查加载、失败重试、空列表及无效 slug。
- 只修改文档或软链接时，检查内容、链接和 diff 即可，无需运行应用构建。
- 更改依赖时同步维护 `package.json` 和 `package-lock.json`，不引入另一套包管理器。

## 代码结构与数据流

- `src/main.tsx`：导入全局样式，在 React `StrictMode` 下渲染 `App`。
- `src/App.tsx`：配置 `BrowserRouter` 并渲染 `Layout`；`basename` 使用 Vite 的 `BASE_URL`。
- `src/components/Layout.tsx`：共享 Header/Footer、文章加载及路由；现有页面为 `/`、`/writing`、`/post/:slug` 以及兜底 404。数据就绪前展示 `DataGate`，就绪后才渲染路由页面。
- `src/components/PageTransition.tsx`：控制显示位置与回顶；仅首页和文章列表之间先淡出 120ms、再淡入 180ms，正文与页脚一起过渡、Header 常驻。保留减少动效、快速导航取消及焦点恢复行为。
- `src/pages/`：页面；`src/components/`：共享组件和 SVG 插画。
- `src/lib/api.ts`：文章请求及响应归一化。默认请求 `/api/v1/posts`，可用 `VITE_API_BASE_URL` 覆盖 API 基址；列表响应为 `{posts: Post[]}`，包含 Markdown 正文。
- `src/store/postStore.ts`：文章及加载状态的 Zustand store；通过 `load()` 请求数据，提供排序后的文章、分类和标签计数，不使用持久化中间件。
- `src/lib/posts.ts`：`Post` 类型和列表纯函数。排序保持「精选置顶 → 日期倒序 → slug 升序」；分类按首次出现顺序，标签按数量倒序再按名称排序。
- `src/store/themeStore.ts`：主题状态、DOM 同步和本地存储。
- `src/lib/styles.ts`：共享的 Tailwind 类名字符串；`src/lib/site.ts`、`nav.ts` 和 `useDocumentTitle.ts` 管理站点信息、导航和页面标题。
- `src/posts/`：Markdown 写作源文件，文件名决定 slug；当前前端通过 API 读取文章，不在构建时直接导入这些文件。
- `public/`: static assets; `docs/README.md`: the current project overview, without course notes or migration histories.

开发服务器在 `vite.config.ts` 中把 `/api` 代理到 `http://127.0.0.1:8000`。

## 样式与主题约定

- 使用 Tailwind v4 的 CSS 配置和 `@tailwindcss/vite` 插件，不额外创建 v3 风格的 `tailwind.config.js` 或 PostCSS 配置。
- 全局入口 `src/index.css` 依次导入 Tailwind、`src/styles/tokens.css` 和 `src/styles/base.css`。
- 组件及页面样式写在 JSX 工具类中；复用类名字符串放在 `src/lib/styles.ts`。正文排版由 `Markdown.tsx` 就近导入的 `Markdown.css` 管理。
- `tokens.css` 的 `:root` 和 `body.dark` 定义实际颜色；保留 `@theme inline` 映射，让生成的工具类直接引用运行时变量。
- 主题钩子目前是 `body.dark`。`themeStore.ts`、`tokens.css`、`index.css` 的 dark 变体和 `index.html` 的首屏防闪烁脚本必须一致。
- 本地存储键为 `unfinished-theme`，值是裸字符串 `light` 或 `dark`；默认浅色，不跟随系统主题。保持存储格式和读取失败时的回退行为。
- 断点采用桌面优先的自定义变体：`wide` 为 ≥1500px、`laptop` 为 ≤1240px、`tablet` 为 ≤900px、`mobile` 为 ≤650px。保持边界包含关系；默认 Tailwind 断点已禁用。
- 不依赖 `className` 中的书写顺序解决冲突，同一条件下避免多个工具类争用同一属性。涉及覆盖顺序时检查生成的 CSS；现有注释中「dark 最后定义赢平级」不符合当前编译结果，dark 规则实际位于 tablet/mobile 之前。
- `@source not` 排除了文档和旧模板等扫描路径。向说明文件添加类名示例时，留意 Tailwind 可能把示例识别为需要生成的类。

## TypeScript 与 React 约定

- 沿用附近文件的格式：业务 TS/TSX 通常使用四空格和双引号，脚手架配置保留原格式，避免整文件格式化。
- 本地模块导入使用现有的 `.ts`/`.tsx` 扩展名；类型导入使用 `import type` 或 `type` 修饰，符合 `verbatimModuleSyntax`。
- 使用联合类型或 `as const` 表达枚举值；配置开启 `erasableSyntaxOnly`，避免需要运行时代码转换的 TypeScript 语法。
- 组件保持函数组件和 Hooks 风格；更新 store 中的数据时保持不可变性，考虑 StrictMode 下重复 effect 的行为。
- 文章内容使用 `react-markdown` 和 `remark-gfm` 渲染，保留原始 HTML 按文本显示的行为。
- Before changing article formats, fields, or import behavior, read the article/data section in `docs/README.md` and verify the current API contract. Keep slugs and existing article links stable.
