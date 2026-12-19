---
title: PropUtils
toc: content
group: Utils
---

## 说明

过滤 ProComponents 专有属性，并解析字段宽度预设。

## 导入

```tsx | pure
import { PropUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| omitProProps | `omitProProps(props?: Record<string, any>): Record<string, any>` | 在展开到原生元素前省略 ProForm / ProField 属性。 |
| pickForwardProps | `pickForwardProps(props?: Record<string, any>): Record<string, any>` | 只保留 `name`、`id`、`placeholder`。 |
| calculateWidth | `calculateWidth(width?: number \| string): string \| undefined` | 数字转像素，并映射 `xs`–`xl` 预设。 |

## 行为

- 预设为 `xs=104px`、`sm=216px`、`md=328px`、`lg=440px`、`xl=552px`。
- `width=0` 和未知字符串返回 `undefined`。

## 示例

```tsx | pure
PropUtils.calculateWidth('md'); // '328px'
const nativeProps = PropUtils.omitProProps(props);
```
