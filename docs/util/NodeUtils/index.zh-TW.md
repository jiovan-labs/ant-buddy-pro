---
title: NodeUtils
toc: content
group: Utils
---

## 說明

將 React 節點轉換為純字串，用於提示、標題與顯示文字。

## 匯入

```tsx | pure
import { NodeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| toString | `toString(node?: React.ReactNode \| null \| (() => React.ReactNode \| null \| undefined)): string \| undefined` | 轉換字串、數字與函式；其他節點回傳 `undefined`。 |
| toStringRecursive | `toStringRecursive(node?: React.ReactNode \| (() => React.ReactNode \| undefined) \| null): string \| undefined` | 遞迴收集陣列與元素子節點中的文字。 |

## 行為

- 空元素或空陣列時 `toStringRecursive` 回傳空字串。
- 函式類型會遞迴求值。

## 範例

```tsx | pure
NodeUtils.toString('Hello'); // 'Hello'
NodeUtils.toStringRecursive(<span>Hello <b>world</b></span>); // 'Hello world'
```
