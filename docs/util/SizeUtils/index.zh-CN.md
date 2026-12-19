---
title: SizeUtils
toc: content
group: Utils
---

## 说明

把响应式尺寸定义解析为单一数值。

## 导入

```tsx | pure
import { SizeUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| resolveResponsiveSize | `resolveResponsiveSize(size?: number \| string \| Record<string, number \| undefined>, screens?: Record<string, boolean \| undefined>, options?: { breakpoints?: string[]; semantic?: Record<string, number \| undefined>; fallback?: number; }): number` | 解析数字、语义字符串或断点 Map；无法解析时返回 `fallback`。 |

## 行为

- 断点从大到小检查；无屏幕信息时使用最小断点值。
- `screens` 通常来自 antd 的 `Grid.useBreakpoint()`。

## 示例

```tsx | pure
const size = SizeUtils.resolveResponsiveSize(
    { xs: 8, lg: 24 },
    screens,
    { fallback: 16 }
);
```
