---
title: PropUtils
toc: content
group: Utils
---

## Description

Filters ProComponents-specific props and resolves field width presets.

## Import

```tsx | pure
import { PropUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| omitProProps | `omitProProps(props?: Record<string, any>): Record<string, any>` | Omits ProForm / ProField props before spreading onto native elements. |
| pickForwardProps | `pickForwardProps(props?: Record<string, any>): Record<string, any>` | Keeps only `name`, `id`, and `placeholder`. |
| calculateWidth | `calculateWidth(width?: number \| string): string \| undefined` | Converts numbers to pixels and maps `xs`–`xl` presets. |

## Behavior

- Presets: `xs=104px`, `sm=216px`, `md=328px`, `lg=440px`, `xl=552px`.
- `width=0` and unknown strings return `undefined`.

## Example

```tsx | pure
PropUtils.calculateWidth('md'); // '328px'
const nativeProps = PropUtils.omitProProps(props);
```
