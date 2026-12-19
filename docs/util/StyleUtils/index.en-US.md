---
title: StyleUtils
toc: content
group: Utils
---

## Description

Helpers for manipulating classes, inline styles, and dark-mode detection.

## Import

```tsx | pure
import { StyleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| addClazz | `addClazz(element?: HTMLElement \| null, className?: string \| string[] \| null): void` | Adds one or more class names. |
| removeClazz | `removeClazz(element?: HTMLElement \| null, className?: string \| null): void` | Removes one or more class names; arrays are supported at runtime. |
| addStyle | `addStyle(element?: HTMLElement \| null, key?: string \| null, value?: string \| null): void` | Sets a single CSS property. |
| addStyles | `addStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | Sets multiple CSS properties from a style object. |
| removeStyle | `removeStyle(element?: HTMLElement \| null, key?: string \| null): void` | Clears a single CSS property. |
| removeStyles | `removeStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | Clears multiple CSS properties. |
| isDarkness | `isDarkness(doc: Document = document): boolean` | Detects dark mode from `data-prefers-color` or `color-scheme`. |
| stringToStyles | `stringToStyles(styles?: string \| null): Record<string, any> \| undefined` | Parses an inline style string into an object. |
| stylesToString | `stylesToString(styles?: Record<string, any>): string \| undefined` | Joins truthy keys into a compact string. |

## Behavior

- `isDarkness` references the global `document` by default; pass a `Document` explicitly in SSR-safe code.
- `stylesToString` returns a key-name string, not standard CSS text.

## Example

```tsx | pure
StyleUtils.addClazz(element, 'active');
StyleUtils.addStyle(element, 'display', 'none');
StyleUtils.isDarkness();
```
