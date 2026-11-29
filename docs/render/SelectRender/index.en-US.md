---
title: SelectRender
toc: content
group: Render
---

## Description

`SelectRender` provides two static methods to customize the layout of the `<Select>` options: the value and the label are placed on the two ends of the option, one of them aligned to the left and the other to the right. It suits the case where a code and a name correspond one to one and need two aligned columns (for example a language code with a language name, or a dictionary value with a dictionary label).

The returned node is a `div` (`display: flex; flex-flow: row nowrap`) with two `span`s: one is `flex: none; width: fit-content`, the other is `flex: 1` to fill the remaining width and align to the opposite side; the `key` of the `div` comes from `item.value`.

## Import

```tsx | pure
import { SelectRender } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method                 | Signature                                 | Description                                    | Layout                 |
|------------------------|-------------------------------------------|------------------------------------------------|------------------------|
| renderLabelPriorAfter  | `(item: LabeledValue) => React.ReactNode` | The value first, the label after, right aligned | `value ......... label` |
| renderLabelPriorBefore | `(item: LabeledValue) => React.ReactNode` | The label first, the value after, right aligned | `label ......... value` |

### Parameters

| Property | Description                                                                                                                       |
|----------|-----------------------------------------------------------------------------------------------------------------------------------|
| item     | The `LabeledValue` option of the antd `Select` (`{ value, label }`, possibly with `key` and so on); `item.value` is also used as the `key` of the returned node |

## Example

In the callbacks of `optionRender` and `labelRender`, what you receive is not the option itself but the shape declared by antd: `option.data` in `optionRender` is the option object, and the argument of `labelRender` is a `LabeledValue` as well.

```tsx | pure
import { Select } from 'antd';
import type { LabeledValue } from 'antd/es/select';
import { SelectRender } from '@jiovan-labs/ant-buddy-pro';

const options = [
    { value: 'zh-CN', label: '简体中文' },
    { value: 'en-US', label: 'English' },
];

<Select
    options={options}
    optionRender={(option) => SelectRender.renderLabelPriorAfter(option.data as LabeledValue)}
/>;

<Select
    options={options}
    optionRender={(option) => SelectRender.renderLabelPriorBefore(option.data as LabeledValue)}
/>;
```