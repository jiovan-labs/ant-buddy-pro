---
title: SizeUtils
toc: content
group: Utils
---

## Description

Resolves responsive size definitions into a single numeric value.

## Import

```tsx | pure
import { SizeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| resolveResponsiveSize | `resolveResponsiveSize(size?: number \| string \| Record<string, number \| undefined>, screens?: Record<string, boolean \| undefined>, options?: { breakpoints?: string[]; semantic?: Record<string, number \| undefined>; fallback?: number; }): number` | Resolves numbers, semantic strings, or breakpoint maps; returns `fallback` when unresolved. |

## Behavior

- Breakpoints are checked from largest to smallest; the smallest value is used when screen data is unavailable.
- `screens` usually comes from antd `Grid.useBreakpoint()`.

## Example

```tsx | pure
const size = SizeUtils.resolveResponsiveSize(
    { xs: 8, lg: 24 },
    screens,
    { fallback: 16 }
);
```
