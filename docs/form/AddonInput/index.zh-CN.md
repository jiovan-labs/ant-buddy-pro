---
title: AddonInput
toc: content
group: 表单
---

## 组件说明

AddonInput，提供了一个支持 addonBefore 和 addonAfter 属性的文本输入框组件，还原了早期版本 Ant Design Input 组件的 addon 功能。

在新版 Ant Design 中，Input 的 `addonBefore`、`addonAfter` 已被标记为废弃（推荐改用 `Space.Compact`），但 antd 6 仍会渲染它们，这也是把 `addonBefore` 留在 `fieldProps` 里会被渲染两遍的原因（`Space.Addon` 一次、`Input` 内置 addon 一次）。`AddonInput` 统一接管这两个属性：优先取顶层 `addonBefore`/`addonAfter`，其次回落到 `fieldProps`，并从传给 `Input` 的 props 中剔除，保证只渲染一次，因此可以直接在 ProTable/ProForm 的 `fieldProps` 中书写。组件使用 `Space.Compact` 实现，同时保留了旧版的视觉效果和使用方式。

典型的应用场景是，在输入框前后添加固定的前缀、后缀、按钮或其他内容，例如 URL 输入框添加协议前缀和域名后缀。

## 导入组件

```tsx | pure
import { AddonInput } from '@jiovan-labs/ant-buddy-pro';
```

## 使用示例

### 基本使用

<code src="./demo-1.zh-CN.tsx"></code>

### 高级使用

<code src="./demo-2.zh-CN.tsx"></code>

### 值转换

`convertValue` 负责把后端数据转换为组件显示值（存储值 → 显示值），`transform` 负责在提交时把表单值转换回去（存储值 → 提交数据）。下面示例加载 `+86`，显示为 `86`，提交时再转换回 `+86`。

<code src="./demo-3.zh-CN.tsx"></code>

## 组件属性

| 属性          | 描述                                       | 类型                                                      | 默认值              |
|---------------|--------------------------------------------|-----------------------------------------------------------|---------------------|
| clazzPrefix   | 组件的 CSS 类名前缀                        | `string`                                                  | `'abp-addon-input'` |
| addonBefore   | 输入框前的内容（也可写在 `fieldProps` 里） | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| addonAfter    | 输入框后的内容                             | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| cursorBefore  | 输入框前的内容的鼠标指针                   | `string`                                                  | `'default'`         |
| cursorAfter   | 输入框后的内容的鼠标指针                   | `string`                                                  | `'default'`         |
| paddingBefore | 输入框前的内容间距                         | `number`                                                  | `11`                |
| paddingAfter  | 输入框后的内容间距                         | `number`                                                  | `11`                |
| widthBlock    | 是否匹配父节点的宽度                       | `boolean`                                                 | `true`              |
| proField      | 是否使用 ProFormField 控件                 | `boolean`                                                 | `true`              |

> 注意: 其他属性继承自 Ant Design Pro 的 ProForm.Item 组件。
