---
title: PaginationUtils
toc: content
group: Utils
---

## 说明

用于 ProTable 行号计算和删除后的重载处理。

## 导入

```tsx | pure
import { PaginationUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| calculateRowSerial | `calculateRowSerial(actionRef?: React.RefObject<ActionType \| null \| undefined>, currentIndex?: number): number` | 根据分页信息计算行号；信息缺失时返回 `-1`。 |
| reloadAfterDelete | `reloadAfterDelete(actionRef?: React.RefObject<ActionType \| null \| undefined>, deletedCount: number = 1): void` | 重载表格，并在当前页清空时回退一页。 |

## 行为

- `pageSize` 默认 `20`，`current` 默认 `1`。
- `reloadAfterDelete` 不等待结果，也不返回 Promise。

## 示例

```tsx | pure
render: (_dom, _row, index) => PaginationUtils.calculateRowSerial(actionRef, index)

PaginationUtils.reloadAfterDelete(actionRef, selectedKeys.length);
```
