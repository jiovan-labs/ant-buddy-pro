---
nav:
  title: 渲染
  order: 6
title: 渲染總覽
toc: false
---

## 渲染總覽

`ant-buddy-pro` 渲染，是一組不依賴組件狀態的靜態方法類，用於把 `ProTable` / `ProForm` 的 schema 列、`Select` 的選項數據、帶提示的節點，以及單筆或一組資料統一渲染成對應的 React 節點。

| 渲染 | 說明 |
|---|---|
| [SchemaRender](/render/schema-render-tw) | 按 `ProSchema` 渲染表單控件，可直接作為 `renderFormItem` 的返回值 |
| [SelectRender](/render/select-render-tw) | 渲染「值 + 標籤」兩端對齊的選擇器選項 |
| [TagRender](/render/tag-render-tw) | 將單筆或一組資料渲染為 Tag，支援自訂 Tag 屬性、間距與 key |
| [TooltipRender](/render/tooltip-render-tw) | 在 antd `Tooltip` 與原生 `title` 提示之間統一切換 |

四類都從套件入口匯出，直接按需引入即可：

```tsx | pure
import { SchemaRender, SelectRender, TagRender, TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```