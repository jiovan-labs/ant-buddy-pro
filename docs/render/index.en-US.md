---
nav:
  title: Render
  order: 5
title: Render Overview
toc: false
---

## Render Overview

Render of `ant-buddy-pro`, is a set of static-method classes with no component state, used to render schema columns of `ProTable` / `ProForm`, option data of `Select`, and nodes with tips, into the corresponding React nodes.

- `SchemaRender`: renders form controls from a `ProSchema`, and can be returned directly by `renderFormItem`.
- `SelectRender`: renders select options with the value and the label aligned to both ends.
- `TooltipRender`: switches between the antd `Tooltip` and the native `title` tip.

All of them are exported from the package entry:

```tsx | pure
import { SchemaRender, SelectRender, TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```