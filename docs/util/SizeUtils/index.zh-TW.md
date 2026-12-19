---
title: SizeUtils
toc: content
group: Utils
---

## 說明

將響應式尺寸定義解析為單一數值。

## 匯入

```tsx | pure
import { SizeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| resolveResponsiveSize | `resolveResponsiveSize(size?: number \| string \| Record<string, number \| undefined>, screens?: Record<string, boolean \| undefined>, options?: { breakpoints?: string[]; semantic?: Record<string, number \| undefined>; fallback?: number; }): number` | 解析數字、語意字串或斷點 Map；無法解析時回傳 `fallback`。 |

## 行為

- 斷點從大到小檢查；無螢幕資訊時使用最小斷點值。
- `screens` 通常來自 antd 的 `Grid.useBreakpoint()`。

## 範例

```tsx | pure
const size = SizeUtils.resolveResponsiveSize(
    { xs: 8, lg: 24 },
    screens,
    { fallback: 16 }
);
```
