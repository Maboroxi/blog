---
title: React 初体验
date: 2026-11-08
excerpt: 从组件和 props 开始，写下第一段可复用的 React 代码。
category: 学习随笔
tags: React, 入门
time: 2
art: leaf
---

## 组件就是函数

React 组件本质上就是返回 JSX 的函数。组件名用大驼峰，HTML 标签用小写，这是编译器区分两者的方式。

```tsx
function Hello({name}: {name: string}) {
  return <p>你好，{name}</p>;
}
```

- 组件名必须大写开头
- props 从外部传入，组件内部只读
- 一个组件只做一件事

> 先跑起来，再理解为什么。
