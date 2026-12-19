---
title: ChildUtils
toc: content
group: Utils
---

## Description

Provides helpers for counting React children, including children that render to non-empty markup.

## Import

```tsx | pure
import { ChildUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| countChildren | `countChildren(children: any): number` | Returns `React.Children.count(children)`; returns `0` for falsy children. |
| countNonnullChildren | `countNonnullChildren(children: any): number` | Counts children whose static markup is non-empty after rendering. |

## Behavior

- `countNonnullChildren` uses `react-dom/server` and silently ignores render errors.
- Falsy children such as `0`, `""`, `false`, and `null` are skipped.

## Example

```tsx | pure
ChildUtils.countChildren(null); // 0
ChildUtils.countNonnullChildren([<span key='a' />, null, false]); // 1
```
