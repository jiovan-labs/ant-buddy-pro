---
title: AddonInput
toc: content
group: Form
---

## Description

AddonInput, provides a text input box with addonBefore and addonAfter properties, restoring the addon functionality from earlier versions of Ant Design Input component.

In the new version of Ant Design, `addonBefore` and `addonAfter` on Input are marked as deprecated (Space.Compact is recommended), but antd 6 still renders them, which is why an `addonBefore` left in `fieldProps` is rendered twice (once by `Space.Addon` and once by the Input's built-in addon). `AddonInput` takes over both properties consistently: it reads the top-level `addonBefore`/`addonAfter` first, falls back to `fieldProps`, and strips them from the props passed to `Input`, so they render exactly once and can be written directly inside `fieldProps` of ProTable/ProForm. The component is built on `Space.Compact` while preserving the visual effects and usage pattern of the old version.

The typical scenario is adding fixed prefixes, suffixes, buttons or other content before and after the input box, such as adding protocol prefix and domain suffix for URL input.

## Import

```tsx | pure
import { AddonInput } from '@jiovan-labs/ant-buddy-pro';
```

## Example

### Simple Usage

<code src="./demo-1.en-US.tsx"></code>

### Advanced Usage

<code src="./demo-2.en-US.tsx"></code>

### Convert Value

`convertValue` converts the backend value into the value displayed by the component (store → display), while `transform` converts the form value back on submit (store → payload). The example below loads `+86`, displays it as `86`, and submits it back as `+86`.

<code src="./demo-3.en-US.tsx"></code>

## Properties

| Property      | Description                                                        | Type                                                      | Default             |
|---------------|--------------------------------------------------------------------|-----------------------------------------------------------|---------------------|
| clazzPrefix   | The CSS class prefix of the component                              | `string`                                                  | `'abp-addon-input'` |
| addonBefore   | The content before the input field (also accepted in `fieldProps`) | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| addonAfter    | The content after the input field                                  | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| cursorBefore  | The cursor before the input field                                  | `string`                                                  | `'default'`         |
| cursorAfter   | The cursor after the input field                                   | `string`                                                  | `'default'`         |
| paddingBefore | The padding of the addon before                                    | `number`                                                  | `11`                |
| paddingAfter  | The padding of the addon after                                     | `number`                                                  | `11`                |
| widthBlock    | Whether to match the width of parent element                       | `boolean`                                                 | `true`              |
| proField      | Whether to use ProFormField instead of Antd                        | `boolean`                                                 | `true`              |

> Note: Other properties are inherited from Ant Design Pro's ProForm.Item component.
