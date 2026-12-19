---
title: PaginationUtils
toc: content
group: Utils
---

## 說明

用於 ProTable 行號計算與刪除後的重載處理。

## 匯入

```tsx | pure
import { PaginationUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| calculateRowSerial | `calculateRowSerial(actionRef?: React.RefObject<ActionType \| null \| undefined>, currentIndex?: number): number` | 根據分頁資訊計算行號；資訊缺失時回傳 `-1`。 |
| reloadAfterDelete | `reloadAfterDelete(actionRef?: React.RefObject<ActionType \| null \| undefined>, deletedCount: number = 1): void` | 重新載入表格，並在目前頁清空時回退一頁。 |

## 行為

- `pageSize` 預設 `20`，`current` 預設 `1`。
- `reloadAfterDelete` 不等待結果，也不回傳 Promise。

## 範例

```tsx | pure
render: (_dom, _row, index) => PaginationUtils.calculateRowSerial(actionRef, index)

PaginationUtils.reloadAfterDelete(actionRef, selectedKeys.length);
```
