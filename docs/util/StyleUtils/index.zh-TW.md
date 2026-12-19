---
title: StyleUtils
toc: content
group: Utils
---

## 說明

用於操作類別名稱、內聯樣式以及探測暗色模式。

## 匯入

```tsx | pure
import { StyleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| addClazz | `addClazz(element?: HTMLElement \| null, className?: string \| string[] \| null): void` | 加入一或多個類別名稱。 |
| removeClazz | `removeClazz(element?: HTMLElement \| null, className?: string \| null): void` | 移除一或多個類別名稱；執行階段支援陣列。 |
| addStyle | `addStyle(element?: HTMLElement \| null, key?: string \| null, value?: string \| null): void` | 設定單一 CSS 屬性。 |
| addStyles | `addStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | 從樣式物件設定多個 CSS 屬性。 |
| removeStyle | `removeStyle(element?: HTMLElement \| null, key?: string \| null): void` | 清除單一 CSS 屬性。 |
| removeStyles | `removeStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | 清除多個 CSS 屬性。 |
| isDarkness | `isDarkness(doc: Document = document): boolean` | 透過 `data-prefers-color` 或 `color-scheme` 探測暗色模式。 |
| stringToStyles | `stringToStyles(styles?: string \| null): Record<string, any> \| undefined` | 將內聯樣式字串解析為物件。 |
| stylesToString | `stylesToString(styles?: Record<string, any>): string \| undefined` | 將真值鍵拼接為精簡字串。 |

## 行為

- `isDarkness` 預設參照全域 `document`；SSR 情境請明確傳入 `Document`。
- `stylesToString` 回傳的是鍵名字串，不是標準 CSS 文字。

## 範例

```tsx | pure
StyleUtils.addClazz(element, 'active');
StyleUtils.addStyle(element, 'display', 'none');
StyleUtils.isDarkness();
```
