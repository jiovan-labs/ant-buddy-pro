---
title: ColorUtils
toc: content
group: Utils
---

## Description

`ColorUtils` normalizes antd Color instances (such as `Color` / `AggregationColor`) into CSS color strings and provides `transform` helpers for ProForm color fields, so internal color objects are not serialized to the backend.

## Import

```tsx | pure
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| isColorInstance | `(value?: any) => boolean` | Checks whether the value is a non-string object with a `toHexString` method |
| toCssString | `(value?: any, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => string \| undefined` | Converts a color instance with the given method; strings and nullish values are returned as-is |
| transformColor | `(field: string, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => (value?: any) => Record<string, any>` | Creates a `transform` function producing `{ [field]: cssString }` |
| transformValue | `(value?: any, namePath?: any) => Record<string, any>` | Ready-to-use `transform` that derives the field name from ProForm's `namePath` |

## Behavior

- `formatter` defaults to `toHexString`. Supported values are `toHexString`, `toRgbString`, `toHslString`, and `toHsbString`.
- When the chosen formatter is unavailable on the color instance, `toCssString` falls back to `toHexString`.
- Plain strings are returned unchanged; `null` and `undefined` are returned unchanged.
- `transformValue` uses the first element of an array `namePath`, or the `namePath` itself when it is not an array. It returns `{}` when no field can be derived.

## Example

```tsx | pure
import { ProFormColorPicker } from '@ant-design/pro-components';
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';

ColorUtils.isColorInstance(value); // true for antd Color instances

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
