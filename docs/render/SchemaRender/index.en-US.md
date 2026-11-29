---
title: SchemaRender
toc: content
group: Render
---

## Description

`SchemaRender` provides a set of static methods which render the schema columns (`ProSchema`) of `ProTable` / `ProForm` into the corresponding form controls. It is mainly used in `ProColumns.renderFormItem`, so that there is no need to declare `valueType` for every column, nor to write the boilerplate of a control by hand.

These methods are pure functions: they only read the given `schema` and `props`, do not depend on the React context or the component state, and their return value can be used as the render result directly.

## Common behavior

- Guard clauses: returns `undefined` when `schema` is empty, `schema.ignoreFormItem` is `true`, or `schema.dataIndex` is missing, so nothing is rendered (`renderServerTuple` only checks the first two, hence a column without `dataIndex` is allowed);
- Field name: an array `schema.dataIndex` is joined with `.`, e.g. `['user', 'name']` becomes `user.name`;
- Default value: the `defaultValue` of the control comes from `schema.initialValue`, falling back to `schema.fieldProps.defaultValue`;
- The rest of `schema.fieldProps` is spread into the control, but `defaultValue` is omitted (`renderTreeSelect` also omits `treeData`), so that the value computed above is not overwritten;
- `schema.proFieldProps` and `schema.dependencies` are passed through, as well as the `valueEnum` / `request` / `params` / `debounceTime` listed for each method;
- `props.proField` decides whether to render the ProForm style control, `false` by default.

## Import

```tsx | pure
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method             | Signature                                           | Description                                                                                                                       | Rendered control                  |
|--------------------|-----------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|-----------------------------------|
| renderExactInput   | `(schema, props?: OmitExactInputProps)`             | Renders an exact input, `props.checkProps` is passed through without `name` and `value`                                            | `ExactInput`                      |
| renderMaskInput    | `(schema, props?: OmitMaskInputProps)`              | Renders a mask input                                                                                                              | `MaskInput`                       |
| renderDivideSelect | `(schema, props?: OmitDivideSelectProps)`           | Renders a divide select, additionally passing `valueEnum`, `request`, `params`, `debounceTime` through                            | `DivideSelect`                    |
| renderIconSelect   | `(schema, props?: OmitIconSelectProps)`             | Renders an icon select                                                                                                            | `IconSelect`                      |
| renderServerTuple  | `(schema, props?: ServerTupleProps, defaultNames?)` | Renders a host and port combined input                                                                                            | `ServerTuple`                     |
| renderTreeSelect   | `(schema, props?: OmitTreeSelectProps)`             | Renders a tree select, `schema.request` / `params` / `debounceTime` are handled by `RemoteField`; uses `ProFormTreeSelect` when `props.proField` is `true`, otherwise `TreeSelect` | `ProFormTreeSelect` / `TreeSelect` |

### renderServerTuple parameters

| Property     | Description                                                                                                                                  | Default |
|--------------|----------------------------------------------------------------------------------------------------------------------------------------------|---------|
| schema       | The column definition (`ProSchema`), only needs to be non-empty while `ignoreFormItem` is falsy; without `dataIndex` the control gets `name` of `undefined` | -       |
| props        | `ServerTupleProps`, spread into the control without `proField`                                                                                | -       |
| defaultNames | When `true`, `hostProps.name` and `portProps.name` default to `'serverHost'` and `'serverPort'`; otherwise `hostProps` / `portProps` are passed through as is | `false` |

## Schema field mapping

| Schema field                                   | Usage                                                                 | Methods                                        |
|------------------------------------------------|-----------------------------------------------------------------------|------------------------------------------------|
| `dataIndex`                                    | The form field name, arrays are joined with `.`                        | All but `renderServerTuple`                    |
| `ignoreFormItem`                               | Returns `undefined` when `true`                                        | All                                            |
| `initialValue`                                 | The primary source of the control `defaultValue`                       | All but `renderServerTuple`                    |
| `fieldProps`                                   | Spread into the control (without `defaultValue`, tree select also without `treeData`) | All but `renderServerTuple`                    |
| `proFieldProps`, `dependencies`                | Passed through to the control                                          | All but `renderServerTuple`                    |
| `valueEnum`, `request`, `params`, `debounceTime` | Passed through to the control                                         | `renderDivideSelect`, `renderTreeSelect`       |

## Types

`OmitExactInputProps`, `OmitMaskInputProps`, `OmitDivideSelectProps`, `OmitIconSelectProps` are the props of each control without `name`, `label`, `placeholder`, `initialValue`, `fieldProps`, `proFieldProps`, `tooltip` and `dependencies`, since those come from the schema; `OmitDivideSelectProps` and `OmitTreeSelectProps` additionally omit `debounceTime`, `params`, `request` and `valueEnum`. `OmitTreeSelectProps` also adds the `proField` switch.

## Example

```tsx | pure
import type { ProColumns } from '@ant-design/pro-components';
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';

const columns: ProColumns<API.Item>[] = [
    {
        title: 'Port range',
        dataIndex: 'portRange',
        renderFormItem: (schema) => SchemaRender.renderExactInput(schema),
    },
    {
        title: 'Phone',
        dataIndex: 'phone',
        renderFormItem: (schema) => SchemaRender.renderMaskInput(schema),
    },
    {
        title: 'Group',
        dataIndex: 'group',
        renderFormItem: (schema) => SchemaRender.renderDivideSelect(schema, { proField: true }),
    },
    {
        title: 'Server',
        renderFormItem: (schema) => SchemaRender.renderServerTuple(schema, { proField: true }, true),
    },
];
```