---
title: React 表单与状态
date: 2026-11-04
excerpt: useState 管理输入框，受控组件让表单状态始终可预测。
category: 工程实践
tags: React, 状态管理
time: 4
art: network
pinned: true
---

## 受控组件

输入框的 value 来自 state，onChange 负责写回 state，形成单向数据流。

```tsx
const [title, setTitle] = useState("");
<input value={title} onChange={(e) => setTitle(e.target.value)} />
```

### 常见状态对照

| 状态 | 放在哪里 |
|---|---|
| 输入框内容 | 组件内部 |
| 文章列表 | 构建期 Markdown 数据 |
| 排序方向 | 使用它的页面 |

任务清单：

- [x] 用 useState 管理输入
- [x] 提交时校验空值
- [ ] 接入真实后端

> 状态放在离使用处最近的地方。
