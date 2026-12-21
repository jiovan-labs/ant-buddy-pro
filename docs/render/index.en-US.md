---
nav:
  title: Render
  order: 5
title: Render Overview
toc: false
---

## Render Overview

Render of `ant-buddy-pro`, is a set of static-method classes with no component state, used to render schema columns of `ProTable` / `ProForm`, option data of `Select`, nodes with tips, and a single item or a group of items as tags, into the corresponding React nodes.

| Render | Description |
|---|---|
| [SchemaRender](/render/schema-render) | renders form controls from a `ProSchema`, and can be returned directly by `renderFormItem` |
| [SelectRender](/render/select-render) | renders select options with the value and the label aligned to both ends |
| [TagRender](/render/tag-render) | renders a single item or a group of items as tags, with configurable tag props, spacing and keys |
| [TooltipRender](/render/tooltip-render) | switches between the antd `Tooltip` and the native `title` tip |

All of them are exported from the package entry:

```tsx | pure
import { SchemaRender, SelectRender, TagRender, TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```