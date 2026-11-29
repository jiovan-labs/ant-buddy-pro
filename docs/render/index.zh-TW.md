---
nav:
  title: 渲染
  order: 5
title: 渲染總覽
toc: false
---

## 渲染總覽

`ant-buddy-pro` 渲染，是一組不依賴組件狀態的靜態方法類，用於把 `ProTable` / `ProForm` 的 schema 列、`Select` 的選項數據、帶提示的節點統一渲染成對應的 React 節點。

- `SchemaRender`：按 `ProSchema` 渲染表單控件，可直接作為 `renderFormItem` 的返回值。
- `SelectRender`：渲染「值 + 標籤」兩端對齊的選擇器選項。
- `TooltipRender`：在 antd `Tooltip` 與原生 `title` 提示之間統一切換。

三類都從包入口導出，直接按需引入即可：

```tsx | pure
import { SchemaRender, SelectRender, TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```