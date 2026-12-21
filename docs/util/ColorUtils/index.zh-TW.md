---
title: ColorUtils
toc: content
group: Utils
---

## 說明

`ColorUtils` 將 antd Color 實例（如 `Color` / `AggregationColor`）轉換為 CSS 顏色字串，並提供 ProForm 顏色欄位的 `transform` 工具，避免將內部顏色物件序列化到後端。

## 匯入

```tsx | pure
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| isColorInstance | `(value?: any) => boolean` | 判斷是否為帶有 `toHexString` 方法的非字串物件 |
| toCssString | `(value?: any, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => string \| undefined` | 用指定方法轉換顏色實例；字串與空值原樣回傳 |
| transformColor | `(field: string, formatter?: 'toHexString' \| 'toRgbString' \| 'toHslString' \| 'toHsbString') => (value?: any) => Record<string, any>` | 建立產生 `{ [field]: cssString }` 的 `transform` 函式 |
| transformValue | `(value?: any, namePath?: any) => Record<string, any>` | 可直接使用的 `transform`，從 ProForm 的 `namePath` 推導欄位名稱 |

## 行為

- `formatter` 預設為 `toHexString`，支援 `toHexString`、`toRgbString`、`toHslString`、`toHsbString`。
- 當顏色實例上不存在指定的轉換方法時，`toCssString` 會回退到 `toHexString`。
- 普通字串原樣回傳；`null` 與 `undefined` 原樣回傳。
- `transformValue` 取陣列 `namePath` 的第一個元素，非陣列時直接使用 `namePath`；無法取得欄位名稱時回傳 `{}`。

## 範例

```tsx | pure
import { ProFormColorPicker } from '@ant-design/pro-components';
import { ColorUtils } from '@jiovan-labs/ant-buddy-pro';

ColorUtils.isColorInstance(value); // antd Color 實例為 true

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
