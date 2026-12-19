---
title: NodeUtils
toc: content
group: Utils
---

## Description

Converts React nodes into plain strings for tooltips, titles, and display text.

## Import

```tsx | pure
import { NodeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| toString | `toString(node?: React.ReactNode \| null \| (() => React.ReactNode \| null \| undefined)): string \| undefined` | Converts strings, numbers, and functions; other node types return `undefined`. |
| toStringRecursive | `toStringRecursive(node?: React.ReactNode \| (() => React.ReactNode \| undefined) \| null): string \| undefined` | Recursively collects text from arrays and element children. |

## Behavior

- `toStringRecursive` returns an empty string for empty elements or arrays.
- Functions are evaluated recursively.

## Example

```tsx | pure
NodeUtils.toString('Hello'); // 'Hello'
NodeUtils.toStringRecursive(<span>Hello <b>world</b></span>); // 'Hello world'
```
