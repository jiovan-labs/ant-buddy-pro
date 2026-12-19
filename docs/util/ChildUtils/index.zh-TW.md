---
title: ChildUtils
toc: content
group: Utils
---

## 說明

提供 React children 計數工具，包括按渲染結果計數。

## 匯入

```tsx | pure
import { ChildUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| countChildren | `countChildren(children: any): number` | 回傳 `React.Children.count(children)`；假值回傳 `0`。 |
| countNonnullChildren | `countNonnullChildren(children: any): number` | 統計渲染後靜態標記非空的 child 數量。 |

## 行為

- `countNonnullChildren` 依賴 `react-dom/server`，並靜默忽略渲染異常。
- `0`、`""`、`false`、`null` 等假值會被跳過。

## 範例

```tsx | pure
ChildUtils.countChildren(null); // 0
ChildUtils.countNonnullChildren([<span key='a' />, null, false]); // 1
```
