---
title: ReactUtils
toc: content
group: Utils
---

## Description

Provides runtime information about React itself.

## Import

```tsx | pure
import { ReactUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| getMajorVersion | `getMajorVersion(): number` | Returns the React major version, for example `18` or `19`. |

## Behavior

- Useful for branch logic that depends on React 19 features.

## Example

```tsx | pure
if (ReactUtils.getMajorVersion() >= 19) {
    // React 19 branch
}
```
