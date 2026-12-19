---
title: FieldUtils
toc: content
group: Utils
---

## 說明

將 ProComponents 的 `valueEnum` 轉換為 Select 或 Segmented 選項。

## 匯入

```tsx | pure
import { FieldUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| valueEnumToSelectOptions | `valueEnumToSelectOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): DefaultOptionType[] \| undefined` | 轉換為 antd Select 選項。 |
| valueEnumToSegmentOptions | `valueEnumToSegmentOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): SegmentedLabeledOption[] \| undefined` | 轉換為 antd Segmented 選項。 |

## 行為

- 函式型別會透過 `source({})` 求值。
- 普通物件中，值為物件時取 `text` / `disabled`，否則直接作為 label。
- 假值回傳 `undefined`；空資料回傳空陣列。

## 範例

```tsx | pure
const options = FieldUtils.valueEnumToSelectOptions({
    zh: { text: '简体中文' },
    en: { text: 'English' },
});
```
