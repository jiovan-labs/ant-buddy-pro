---
title: FieldUtils
toc: content
group: Utils
---

## 说明

把 ProComponents 的 `valueEnum` 转换为 Select 或 Segmented 选项。

## 导入

```tsx | pure
import { FieldUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| valueEnumToSelectOptions | `valueEnumToSelectOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): DefaultOptionType[] \| undefined` | 转换为 antd Select 选项。 |
| valueEnumToSegmentOptions | `valueEnumToSegmentOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): SegmentedLabeledOption[] \| undefined` | 转换为 antd Segmented 选项。 |

## 行为

- 函数类型会通过 `source({})` 求值。
- 普通对象中，值为对象时取 `text` / `disabled`，否则直接作为 label。
- 假值返回 `undefined`；空数据返回空数组。

## 示例

```tsx | pure
const options = FieldUtils.valueEnumToSelectOptions({
    zh: { text: '简体中文' },
    en: { text: 'English' },
});
```
