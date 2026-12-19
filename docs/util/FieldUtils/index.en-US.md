---
title: FieldUtils
toc: content
group: Utils
---

## Description

Converts ProComponents `valueEnum` definitions into Select or Segmented options.

## Import

```tsx | pure
import { FieldUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| valueEnumToSelectOptions | `valueEnumToSelectOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): DefaultOptionType[] \| undefined` | Converts a `valueEnum` into antd Select options. |
| valueEnumToSegmentOptions | `valueEnumToSegmentOptions(source?: ProSchemaValueEnumMap \| ProSchemaValueEnumObj \| ((params: any) => ProSchemaValueEnumMap \| ProSchemaValueEnumObj)): SegmentedLabeledOption[] \| undefined` | Converts a `valueEnum` into antd Segmented options. |

## Behavior

- For function sources the helper calls `source({})`.
- Plain objects use `text` / `disabled` when the entry is an object; otherwise the entry is used as the label.
- Falsy sources return `undefined`; empty sources return an empty array.

## Example

```tsx | pure
const options = FieldUtils.valueEnumToSelectOptions({
    zh: { text: '简体中文' },
    en: { text: 'English' },
});
```
