---
title: DatasetUtils
toc: content
group: Utils
---

## 说明

把请求结果转换为 Ant ProComponents 所需的数据结构。

## 导入

```tsx | pure
import { DatasetUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| echoProDescriptions | `echoProDescriptions(income?: Record<string, any>): Record<string, any>` | 返回 `ProDescriptions` 所需的 `{ success, data }`。 |
| echoProList | `echoProList(income?: Record<string, any>): Record<string, any>` | 委托 `echoProTable`，从 `income.data.data` 取列表数据。 |
| echoProTable | `echoProTable(income?: Record<string, any>): Record<string, any>` | 返回 `ProTable` 所需的 `{ success, data, total }`。 |

## 行为

- `success` 依次取 `data.success`、`success`、`status === 200`。
- `echoProList` 与 `echoProTable` 一样读取 `data.data`，不是 `income.data`。
- 无入参时返回 `success: false` 和空的 `data`。

## 示例

```tsx | pure
request={async () => {
    const outcome = await doFetchLicense();
    return DatasetUtils.echoProDescriptions(outcome);
}}
```
