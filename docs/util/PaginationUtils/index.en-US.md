---
title: PaginationUtils
toc: content
group: Utils
---

## Description

Helpers for ProTable row numbers and reload behavior after deletions.

## Import

```tsx | pure
import { PaginationUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| calculateRowSerial | `calculateRowSerial(actionRef?: React.RefObject<ActionType \| null \| undefined>, currentIndex?: number): number` | Calculates the row number from page info; returns `-1` when unavailable. |
| reloadAfterDelete | `reloadAfterDelete(actionRef?: React.RefObject<ActionType \| null \| undefined>, deletedCount: number = 1): void` | Reloads the table and steps back one page when the current page becomes empty. |

## Behavior

- `pageSize` defaults to `20` and `current` to `1`.
- `reloadAfterDelete` is fire-and-forget and does not return a promise.

## Example

```tsx | pure
render: (_dom, _row, index) => PaginationUtils.calculateRowSerial(actionRef, index)

PaginationUtils.reloadAfterDelete(actionRef, selectedKeys.length);
```
