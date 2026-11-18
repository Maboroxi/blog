# 未完 · Notes

「未完 · Notes」是一个用于记录代码、论文与日常思考的个人博客。本仓库是博客前端，以 React 构建阅读界面，通过 API 获取文章，支持 Markdown 正文、分类与标签筛选，以及浅色、深色主题。

## 页面与功能

| 页面 | 路由 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 站点介绍、植物插画、关注的方向和当前状态 |
| 文章列表 | `/writing` | 文章卡片、分类筛选、标签筛选与文章数量 |
| 文章详情 | `/post/:slug` | 标题、摘要、日期、阅读时长、Markdown 正文及上一篇／下一篇 |
| 未找到页面 | 其他路径或不存在的文章 slug | 未找到提示与返回文章列表的入口 |

分类和标签筛选互斥，分类与标签数量由文章数据自动计算。首页与文章列表之间有淡出、淡入过渡，支持系统的减少动效偏好；顶部导航保持常驻。

当前前端面向阅读，不包含登录、在线编辑、评论或搜索界面。

## 技术栈

| 技术 | 用途 |
| --- | --- |
| React 19 | 函数组件与界面渲染 |
| TypeScript 6 | 数据类型与静态检查 |
| Vite 8 | 开发服务器与生产构建 |
| React Router 7 | 页面路由 |
| Zustand 5 | 文章加载状态与主题状态 |
| Tailwind CSS 4 | 组件及页面样式 |
| react-markdown、remark-gfm | Markdown 与 GFM 正文渲染 |
| npm | 依赖与脚本管理 |

## 项目结构

```text
.
├── docs/README.md           项目介绍
├── public/                  静态资源
├── src/
│   ├── main.tsx             应用入口与全局样式导入
│   ├── App.tsx              浏览器路由配置
│   ├── components/          导航、页脚、文章卡片、正文渲染、页面过渡等
│   ├── pages/               首页、文章列表、文章详情与 404
│   ├── lib/                 API 请求、文章类型与纯函数、站点信息、共享样式
│   ├── store/               文章与主题的 Zustand store
│   ├── styles/              设计令牌与基础样式
│   ├── posts/               Markdown 写作源文件
│   └── index.css            Tailwind 与全局样式入口
├── index.html               HTML 入口与主题防闪烁脚本
├── package.json             依赖与 npm 脚本
└── vite.config.ts           React、Tailwind 插件及开发 API 代理
```

[Layout](../src/components/Layout.tsx) 负责共享外壳、触发文章加载并渲染路由；[PageTransition](../src/components/PageTransition.tsx) 协调显示页面、过渡、回顶与焦点恢复。

## 文章与数据

### 数据来源

文章在前端运行时通过 `GET /api/v1/posts` 获取，响应结构为 `{ posts: Post[] }`，包含 Markdown 正文。

[src/posts/](../src/posts/) 保存 Markdown 写作源文件，文件名对应文章 slug，但前端不会在构建时直接导入这些文件。仅修改本地 Markdown 文件不会直接更新接口返回的数据；内容发布由独立后端负责，后端不在当前仓库内。

### 数据流

1. [api.ts](../src/lib/api.ts) 发起请求、检查响应并归一化字段，处理超时、网络和数据格式错误。
2. [postStore.ts](../src/store/postStore.ts) 保存文章与加载状态，完成排序、分类计数和标签计数，并提供失败重试。
3. 页面从 store 读取文章；[posts.ts](../src/lib/posts.ts) 提供文章查找、相邻文章及日期显示等纯函数。

列表按「精选置顶 → 日期倒序 → slug 升序」排列。分类按排序后文章中首次出现的顺序展示；标签按文章数量倒序，同数量按名称排序。

当前路由内容统一等待文章数据就绪，加载期间显示占位，失败时显示错误和重试入口。因此，API 不可用时首页和其他路由也会显示数据加载错误；文章不存在的判断在数据就绪后进行。

### 文章模型

前端的 `Post` 类型定义在 [posts.ts](../src/lib/posts.ts)。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `slug` | `string` | 文章标识，决定详情页地址 |
| `title` | `string` | 文章标题 |
| `date` | `string` | 日期，约定为 `YYYY-MM-DD` |
| `excerpt` | `string` | 列表与详情页摘要 |
| `content` | `string` | Markdown 正文 |
| `category` | `string` | 分类 |
| `tags` | `string[]` | 标签 |
| `minutes` | `number` | 阅读时长，单位为分钟 |
| `pinned` | `boolean` | 是否精选置顶 |
| `art` | 插画类型联合 | `network`、`graph`、`code`、`leaf` 或 `stack` |

正文支持表格、任务列表、删除线等 GFM 语法；原始 HTML 按文本显示，不作为 HTML 执行。

## 样式与主题

- 页面与组件使用 Tailwind 工具类，共享类名字符串集中在 [styles.ts](../src/lib/styles.ts)。
- [tokens.css](../src/styles/tokens.css) 定义浅色与深色设计令牌，[base.css](../src/styles/base.css) 管理全局基础样式和页面容器。
- [Markdown.css](../src/components/Markdown.css) 单独管理正文排版，作用范围为正文容器。
- 主题由 [themeStore.ts](../src/store/themeStore.ts) 管理，通过 `body.dark` 切换。默认浅色，不自动跟随系统主题。
- 主题偏好以裸字符串 `light` 或 `dark` 保存在本地存储键 `unfinished-theme` 中；HTML 入口提前读取偏好，减少首屏主题闪烁。

响应式布局采用自定义断点：

| 变体 | 生效范围 |
| --- | --- |
| `wide` | 宽度 ≥ 1500px |
| `laptop` | 宽度 ≤ 1240px |
| `tablet` | 宽度 ≤ 900px |
| `mobile` | 宽度 ≤ 650px |

## 运行与配置

建议使用 Node.js 22.12 或更新版本，依赖统一使用 npm 管理。

| 命令 | 用途 |
| --- | --- |
| `npm ci` | 按锁文件安装依赖 |
| `npm run dev` | 启动开发服务器，默认端口 5173 |
| `npm run build` | 执行 TypeScript 检查并构建到 `dist/` |
| `npm run lint` | 运行 ESLint |
| `npm run preview` | 本地预览已有构建产物，不启动后端 |

当前没有配置前端测试脚本。

### API 配置

| 配置 | 当前行为 |
| --- | --- |
| `VITE_API_BASE_URL` | API 基址，默认 `/api/v1`；请求时追加 `/posts` |
| 开发代理 | Vite 将 `/api` 请求转发到 `http://127.0.0.1:8000` |
| 路由基址 | `BrowserRouter` 使用 Vite 的 `BASE_URL`，与构建的 `base` 对齐 |

`VITE_API_BASE_URL` 是构建期环境变量。完整阅读功能需要可用的文章 API；前端开发、构建和预览命令都不会启动后端服务。

### 部署边界

生产构建产物位于 `dist/`。部署环境需要提供文章 API 的访问路径；生产托管不会自动继承 Vite 开发服务器的代理配置。

站点使用浏览器历史路由。托管环境应将非静态资源、非 API 的前端页面请求回退到 `index.html`，使文章详情等深链接可以直接访问和刷新。部署到子路径时，需要同时核对 Vite `base`、API 基址和文章资源路径。
