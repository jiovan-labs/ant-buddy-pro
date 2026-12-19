---
title: DatasetUtils
toc: content
group: Utils
---

## 說明

將請求結果轉換為 Ant ProComponents 所需的資料結構。

## 匯入

```tsx | pure
import { DatasetUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| echoProDescriptions | `echoProDescriptions(income?: Record<string, any>): Record<string, any>` | 回傳 `ProDescriptions` 所需的 `{ success, data }`。 |
| echoProList | `echoProList(income?: Record<string, any>): Record<string, any>` | 委派 `echoProTable`，從 `income.data.data` 取得清單資料。 |
| echoProTable | `echoProTable(income?: Record<string, any>): Record<string, any>` | 回傳 `ProTable` 所需的 `{ success, data, total }`。 |

## 行為

- `success` 依序取 `data.success`、`success`、`status === 200`。
- `echoProList` 與 `echoProTable` 一樣讀取 `data.data`，不是 `income.data`。
- 無入參時回傳 `success: false` 與空的 `data`。

## 範例

```tsx | pure
request={async () => {
    const outcome = await doFetchLicense();
    return DatasetUtils.echoProDescriptions(outcome);
}}
```
