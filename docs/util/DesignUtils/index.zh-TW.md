---
title: DesignUtils
toc: content
group: Utils
---

## 說明

在 React context 不可靠時，從 DOM 備援探測表單狀態與版面配置。

## 匯入

```tsx | pure
import { DesignUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| hasFormFeedback | `hasFormFeedback(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | 向上尋找 error / success / warning / feedback 表單項目類別。 |
| hasFormAdditional | `hasFormAdditional(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | 檢查元素自身或後代是否有 additional 節點。 |
| getFormAdditionalHeight | `getFormAdditionalHeight(element?: HTMLElement \| null, prefix: string = "ant"): number` | 回傳 additional 節點的 `offsetHeight`，否則 `0`。 |
| detectFormLayout | `detectFormLayout(element?: HTMLElement \| null, prefix: string = "ant"): "horizontal" \| "vertical" \| "inline" \| null` | 從 DOM 類別探測表單版面配置。 |

## 行為

- 所有方法都依賴 DOM，傳入 `null` 時安全回傳。
- `hasFormFeedback` 與 `detectFormLayout` 向上走訪；`hasFormAdditional` 查詢後代。

## 範例

```tsx | pure
const element = document.activeElement as HTMLElement;
if (DesignUtils.hasFormFeedback(element)) {
    // feedback is visible
}
DesignUtils.detectFormLayout(element); // 'vertical'
```
