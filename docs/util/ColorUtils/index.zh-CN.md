---
title: ColorUtils
toc: content
group: Utils
---

## 说明

`ColorUtils` 把 antd Color 实例（如 `Color` / `AggregationColor`）转换成 CSS 颜色字符串，并提供 ProForm 颜色字段的 `transform` 工具，避免把内部颜色对象序列化到后端。

## 导入

```tsx | pure
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| isColorInstance | `(value?: any) => boolean` | 判断是否为带 `toHexString` 方法的非字符串对象 |
| toCssString | `(value?: any, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => string \| undefined` | 用指定方法转换颜色实例；字符串和空值原样返回 |
| transformColor | `(field: string, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => (value?: any) => Record<string, any>` | 创建生成 `{ [field]: cssString }` 的 `transform` 函数 |
| transformValue | `(value?: any, namePath?: any) => Record<string, any>` | 可直接使用的 `transform`，从 ProForm 的 `namePath` 推导字段名 |

## 行为

- `formatter` 默认为 `toHexString`，支持 `toHexString`、`toRgbString`、`toHslString`、`toHsbString`。
- 当颜色实例上不存在指定的转换方法时，`toCssString` 会回退到 `toHexString`。
- 普通字符串原样返回；`null` 和 `undefined` 原样返回。
- `transformValue` 取数组 `namePath` 的第一个元素，非数组时直接使用 `namePath`；无法得到字段名时返回 `{}`。

## 示例

```tsx | pure
import { ProFormColorPicker } from '@ant-design/pro-components';
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';

ColorUtils.isColorInstance(value); // antd Color 实例为 true

ColorUtils.toCssString(color); // '#1677ff'
ColorUtils.toCssString(color, 'toRgbString'); // 'rgb(22, 119, 255)'

<ProFormColorPicker
    name='textColor'
    transform={ColorUtils.transformColor('textColor')}
/>;

<ProFormColorPicker
    name='backdropColor'
    transform={ColorUtils.transformValue}
/>;
```
