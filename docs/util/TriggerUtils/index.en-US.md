---
title: TriggerUtils
toc: content
group: Utils
---

## Description

Builds built-in placement definitions for rc-trigger based components.

## Import

```tsx | pure
import { TriggerUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| buildPlacements | `buildPlacements(adjustWidth: number = 0, adjustHeight: number = 1): Record<string, any>` | Generates top / bottom placements with overflow adjustment flags. |

## Behavior

- The result is suitable for the `builtinPlacements` prop of rc-trigger.

## Example

```tsx | pure
const builtinPlacements = TriggerUtils.buildPlacements(0, 1);
```
