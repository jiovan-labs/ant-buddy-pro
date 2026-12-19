---
title: TriggerUtils
toc: content
group: Utils
---

## 说明

为基于 rc-trigger 的组件生成内置位置定义。

## 导入

```tsx | pure
import { TriggerUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| buildPlacements | `buildPlacements(adjustWidth: number = 0, adjustHeight: number = 1): Record<string, any>` | 生成带溢出调整标志的上下位置配置。 |

## 行为

- 结果可直接传给 rc-trigger 的 `builtinPlacements` 属性。

## 示例

```tsx | pure
const builtinPlacements = TriggerUtils.buildPlacements(0, 1);
```
