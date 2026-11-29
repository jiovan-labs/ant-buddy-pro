---
nav:
  title: 渲染
  order: 5
title: 渲染总览
toc: false
---

## 渲染总览

`ant-buddy-pro` 渲染，是一组不依赖组件状态的静态方法类，用于把 `ProTable` / `ProForm` 的 schema 列、`Select` 的选项数据、带提示的节点统一渲染成对应的 React 节点。

- `SchemaRender`：按 `ProSchema` 渲染表单控件，可直接作为 `renderFormItem` 的返回值。
- `SelectRender`：渲染「值 + 标签」两端对齐的选择器选项。
- `TooltipRender`：在 antd `Tooltip` 与原生 `title` 提示之间统一切换。

三类都从包入口导出，直接按需引入即可：

```tsx | pure
import { SchemaRender, SelectRender, TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```