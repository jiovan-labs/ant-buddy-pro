---
title: SchemaRender
toc: content
group: 渲染
---

## 类说明

`SchemaRender` 提供一组静态方法，把 `ProTable` / `ProForm` 的 schema 列（`ProSchema`）直接渲染成对应的表单控件，主要用在 `ProColumns.renderFormItem` 里，省去为每一列重复声明 `valueType`，也省去手写控件的样板代码。

这些方法都是纯函数：只读取传入的 `schema` 与 `props`，不依赖 React 上下文和组件状态，返回值可直接作为渲染结果。

## 公共行为

- 保护性判断：`schema` 为空、`schema.ignoreFormItem` 为 `true` 或缺少 `schema.dataIndex` 时返回 `undefined`，不渲染任何内容（`renderServerTuple` 只判断前两者，因此允许没有 `dataIndex` 的列）；
- 字段名：`schema.dataIndex` 为数组时用 `.` 连接，例如 `['user', 'name']` 得到 `user.name`；
- 默认值：控件的 `defaultValue` 取 `schema.initialValue`，为空时回落到 `schema.fieldProps.defaultValue`；
- 其余 `schema.fieldProps` 会展开合并，但会剔除 `defaultValue`（`renderTreeSelect` 额外剔除 `treeData`），避免覆盖上一条算出的默认值；
- 透传 `schema.proFieldProps`、`schema.dependencies`，以及各方法列出的 `valueEnum` / `request` / `params` / `debounceTime`；
- `props.proField` 控制是否使用 ProForm 控件形态，默认 `false`。

## 导入类

```tsx | pure
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法说明

| 方法                  | 签名                                                  | 描述                                                                                                                     | 渲染控件                            |
|-----------------------|-------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| renderExactInput      | `(schema, props?: OmitExactInputProps)`               | 渲染精确输入框，`props.checkProps` 剔除 `name`、`value` 后透传                                                            | `ExactInput`                        |
| renderMaskInput       | `(schema, props?: OmitMaskInputProps)`                | 渲染掩码输入框                                                                                                           | `MaskInput`                         |
| renderDivideSelect    | `(schema, props?: OmitDivideSelectProps)`             | 渲染分组选择器，额外透传 `valueEnum`、`request`、`params`、`debounceTime`                                                 | `DivideSelect`                      |
| renderIconSelect      | `(schema, props?: OmitIconSelectProps)`               | 渲染图标选择器                                                                                                           | `IconSelect`                        |
| renderServerTuple     | `(schema, props?: ServerTupleProps, defaultNames?)`   | 渲染「服务器地址 + 端口」组合输入                                                                                         | `ServerTuple`                       |
| renderTreeSelect      | `(schema, props?: OmitTreeSelectProps)`               | 渲染树选择器，`schema.request` / `params` / `debounceTime` 由 `RemoteField` 承载，`props.proField` 为 `true` 时用 `ProFormTreeSelect`，否则用 `TreeSelect` | `ProFormTreeSelect` / `TreeSelect`  |

### renderServerTuple 参数

| 参数         | 描述                                                                                                              | 默认值  |
|--------------|-------------------------------------------------------------------------------------------------------------------|---------|
| schema       | 列定义（`ProSchema`），只需要 `schema` 非空且 `ignoreFormItem` 不为真，没有 `dataIndex` 时会得到 `name` 为 `undefined` 的控件 | -       |
| props        | `ServerTupleProps`，剔除 `proField` 后展开到控件                                                                    | -       |
| defaultNames | 为 `true` 时把 `hostProps.name`、`portProps.name` 补成 `'serverHost'`、`'serverPort'`；否则原样透传 `hostProps` / `portProps` | `false` |

## schema 字段映射

| schema 字段                                   | 用途                                                     | 适用方法                                        |
|-----------------------------------------------|----------------------------------------------------------|-------------------------------------------------|
| `dataIndex`                                   | 表单字段名，数组以 `.` 连接                              | 除 `renderServerTuple` 外的全部                 |
| `ignoreFormItem`                              | 为 `true` 时返回 `undefined`                             | 全部                                            |
| `initialValue`                                | 控件 `defaultValue` 的优先来源                           | 除 `renderServerTuple` 外的全部                 |
| `fieldProps`                                  | 展开合并到控件（剔除 `defaultValue`，树选择另剔除 `treeData`） | 除 `renderServerTuple` 外的全部                 |
| `proFieldProps`、`dependencies`               | 透传给控件                                               | 除 `renderServerTuple` 外的全部                 |
| `valueEnum`、`request`、`params`、`debounceTime` | 透传给控件                                               | `renderDivideSelect`、`renderTreeSelect`        |

## 类型说明

`OmitExactInputProps`、`OmitMaskInputProps`、`OmitDivideSelectProps`、`OmitIconSelectProps` 是各自控件 Props 剔除 `name`、`label`、`placeholder`、`initialValue`、`fieldProps`、`proFieldProps`、`tooltip`、`dependencies` 后的结果，因为这些属性由 schema 提供；`OmitDivideSelectProps` 与 `OmitTreeSelectProps` 另外剔除 `debounceTime`、`params`、`request`、`valueEnum`。`OmitTreeSelectProps` 还额外提供 `proField` 开关。

## 使用示例

```tsx | pure
import type { ProColumns } from '@ant-design/pro-components';
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';

const columns: ProColumns<API.Item>[] = [
    {
        title: '端口范围',
        dataIndex: 'portRange',
        renderFormItem: (schema) => SchemaRender.renderExactInput(schema),
    },
    {
        title: '手机号',
        dataIndex: 'phone',
        renderFormItem: (schema) => SchemaRender.renderMaskInput(schema),
    },
    {
        title: '分组',
        dataIndex: 'group',
        renderFormItem: (schema) => SchemaRender.renderDivideSelect(schema, { proField: true }),
    },
    {
        title: '服务器',
        renderFormItem: (schema) => SchemaRender.renderServerTuple(schema, { proField: true }, true),
    },
];
```