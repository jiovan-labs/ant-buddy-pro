---
title: ReactUtils
toc: content
group: Utils
---

## 說明

提供 React 本身的執行階段資訊。

## 匯入

```tsx | pure
import { ReactUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| getMajorVersion | `getMajorVersion(): number` | 回傳 React 主版本號，例如 `18` 或 `19`。 |

## 行為

- 適合用於依賴 React 19 特性的分支邏輯。

## 範例

```tsx | pure
if (ReactUtils.getMajorVersion() >= 19) {
    // React 19 branch
}
```
