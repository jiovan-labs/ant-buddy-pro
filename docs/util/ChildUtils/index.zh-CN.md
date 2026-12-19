---
title: ChildUtils
toc: content
group: Utils
---

## 说明

提供 React children 计数工具，包括按渲染结果计数。

## 导入

```tsx | pure
import { ChildUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| countChildren | `countChildren(children: any): number` | 返回 `React.Children.count(children)`；假值返回 `0`。 |
| countNonnullChildren | `countNonnullChildren(children: any): number` | 统计渲染后静态标记非空的 child 数量。 |

## 行为

- `countNonnullChildren` 依赖 `react-dom/server`，并静默忽略渲染异常。
- `0`、`""`、`false`、`null` 等假值会被跳过。

## 示例

```tsx | pure
ChildUtils.countChildren(null); // 0
ChildUtils.countNonnullChildren([<span key='a' />, null, false]); // 1
```
