---
title: DatasetUtils
toc: content
group: Utils
---

## Description

Adapts request results to the data shapes expected by Ant ProComponents.

## Import

```tsx | pure
import { DatasetUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| echoProDescriptions | `echoProDescriptions(income?: Record<string, any>): Record<string, any>` | Returns `{ success, data }` for `ProDescriptions`. |
| echoProList | `echoProList(income?: Record<string, any>): Record<string, any>` | Delegates to `echoProTable`; reads data from `income.data.data`. |
| echoProTable | `echoProTable(income?: Record<string, any>): Record<string, any>` | Returns `{ success, data, total }` for `ProTable`. |

## Behavior

- `success` is resolved in the order `data.success`, `success`, `status === 200`.
- `echoProList` uses the same `data.data` path as `echoProTable`, not `income.data`.
- Missing input yields `success: false` with an empty `data` container.

## Example

```tsx | pure
request={async () => {
    const outcome = await doFetchLicense();
    return DatasetUtils.echoProDescriptions(outcome);
}}
```
