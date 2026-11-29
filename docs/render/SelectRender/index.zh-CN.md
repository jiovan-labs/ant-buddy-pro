---
title: SelectRender
toc: content
group: 渲染
---

## 类说明

`SelectRender` 提供两个静态方法，用于自定义 `<Select>` 选项的排布：把「值」和「标签」分列在选项的两端，其中一个贴左、另一个贴右，适合编码与名称一一对应、需要两列对齐的场景（例如语言代码与语言名称、字典值与字典标签）。

返回的是一个 `div`（`display: flex; flex-flow: row nowrap`），内部两个 `span`：一个 `flex: none; width: fit-content`，另一个 `flex: 1` 占满剩余宽度并朝相反方向对齐；`div` 的 `key` 取自 `item.value`。

## 导入类

```tsx | pure
import { SelectRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法说明

| 方法                    | 签名                                  | 描述                                     | 排布                   |
|-------------------------|---------------------------------------|------------------------------------------|------------------------|
| renderLabelPriorAfter   | `(item: LabeledValue) => React.ReactNode` | 值在前、标签在后，标签右对齐             | `value ......... label` |
| renderLabelPriorBefore  | `(item: LabeledValue) => React.ReactNode` | 标签在前、值在后，值右对齐               | `label ......... value` |

### 参数

| 参数 | 描述                                                                                                                       |
|------|----------------------------------------------------------------------------------------------------------------------------|
| item | antd `Select` 的选项对象 `LabeledValue`（`{ value, label }`，还可有 `key` 等字段），`item.value` 同时作为返回节点的 `key` |

## 使用示例

`optionRender`、`labelRender` 的回调里拿到的不是选项本身，取值方式见 antd 的类型：`optionRender` 的 `option.data` 就是选项对象，`labelRender` 的入参也是 `LabeledValue`。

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