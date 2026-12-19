---
title: NodeUtils
toc: content
group: Utils
---

## 说明

把 React 节点转换为纯字符串，用于提示、标题和展示文本。

## 导入

```tsx | pure
import { NodeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| toString | `toString(node?: React.ReactNode \| null \| (() => React.ReactNode \| null \| undefined)): string \| undefined` | 转换字符串、数字和函数；其他节点返回 `undefined`。 |
| toStringRecursive | `toStringRecursive(node?: React.ReactNode \| (() => React.ReactNode \| undefined) \| null): string \| undefined` | 递归收集数组和元素子节点中的文本。 |

## 行为

- 空元素或空数组时 `toStringRecursive` 返回空字符串。
- 函数类型会递归求值。

## 示例

```tsx | pure
NodeUtils.toString('Hello'); // 'Hello'
NodeUtils.toStringRecursive(<span>Hello <b>world</b></span>); // 'Hello world'
```
