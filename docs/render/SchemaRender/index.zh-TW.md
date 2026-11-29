---
title: SchemaRender
toc: content
group: 渲染
---

## 類說明

`SchemaRender` 提供一組靜態方法，把 `ProTable` / `ProForm` 的 schema 列（`ProSchema`）直接渲染成對應的表單控件，主要用在 `ProColumns.renderFormItem` 裡，省去為每一列重複聲明 `valueType`，也省去手寫控件的樣板代碼。

這些方法都是純函數：只讀取傳入的 `schema` 與 `props`，不依賴 React 上下文和組件狀態，返回值可直接作為渲染結果。

## 公共行為

- 保護性判斷：`schema` 為空、`schema.ignoreFormItem` 為 `true` 或缺少 `schema.dataIndex` 時返回 `undefined`，不渲染任何內容（`renderServerTuple` 只判斷前兩者，因此允許沒有 `dataIndex` 的列）；
- 字段名：`schema.dataIndex` 為數組時用 `.` 連接，例如 `['user', 'name']` 得到 `user.name`；
- 默認值：控件的 `defaultValue` 取 `schema.initialValue`，為空時回落到 `schema.fieldProps.defaultValue`；
- 其餘 `schema.fieldProps` 會展開合併，但會剔除 `defaultValue`（`renderTreeSelect` 額外剔除 `treeData`），避免覆蓋上一條算出的默認值；
- 透傳 `schema.proFieldProps`、`schema.dependencies`，以及各方法列出的 `valueEnum` / `request` / `params` / `debounceTime`；
- `props.proField` 控制是否使用 ProForm 控件形態，默認 `false`。

## 導入類

```tsx | pure
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法說明

| 方法                  | 簽名                                                  | 描述                                                                                                                     | 渲染控件                            |
|-----------------------|-------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| renderExactInput      | `(schema, props?: OmitExactInputProps)`               | 渲染精確輸入框，`props.checkProps` 剔除 `name`、`value` 後透傳                                                            | `ExactInput`                        |
| renderMaskInput       | `(schema, props?: OmitMaskInputProps)`                | 渲染掩碼輸入框                                                                                                           | `MaskInput`                         |
| renderDivideSelect    | `(schema, props?: OmitDivideSelectProps)`             | 渲染分組選擇器，額外透傳 `valueEnum`、`request`、`params`、`debounceTime`                                                | `DivideSelect`                      |
| renderIconSelect      | `(schema, props?: OmitIconSelectProps)`               | 渲染圖標選擇器                                                                                                           | `IconSelect`                        |
| renderServerTuple     | `(schema, props?: ServerTupleProps, defaultNames?)`   | 渲染「伺服器地址 + 端口」組合輸入                                                                                        | `ServerTuple`                       |
| renderTreeSelect      | `(schema, props?: OmitTreeSelectProps)`               | 渲染樹選擇器，`schema.request` / `params` / `debounceTime` 由 `RemoteField` 承載，`props.proField` 為 `true` 時用 `ProFormTreeSelect`，否則用 `TreeSelect` | `ProFormTreeSelect` / `TreeSelect`  |

### renderServerTuple 參數

| 參數         | 描述                                                                                                              | 默認值  |
|--------------|-------------------------------------------------------------------------------------------------------------------|---------|
| schema       | 列定義（`ProSchema`），只需要 `schema` 非空且 `ignoreFormItem` 不為真，沒有 `dataIndex` 時會得到 `name` 為 `undefined` 的控件 | -       |
| props        | `ServerTupleProps`，剔除 `proField` 後展開到控件                                                                    | -       |
| defaultNames | 為 `true` 時把 `hostProps.name`、`portProps.name` 補成 `'serverHost'`、`'serverPort'`；否則原樣透傳 `hostProps` / `portProps` | `false` |

## schema 字段映射

| schema 字段                                   | 用途                                                     | 適用方法                                        |
|-----------------------------------------------|----------------------------------------------------------|-------------------------------------------------|
| `dataIndex`                                   | 表單字段名，數組以 `.` 連接                              | 除 `renderServerTuple` 外的全部                 |
| `ignoreFormItem`                              | 為 `true` 時返回 `undefined`                             | 全部                                            |
| `initialValue`                                | 控件 `defaultValue` 的優先來源                           | 除 `renderServerTuple` 外的全部                 |
| `fieldProps`                                  | 展開合併到控件（剔除 `defaultValue`，樹選擇另剔除 `treeData`） | 除 `renderServerTuple` 外的全部                 |
| `proFieldProps`、`dependencies`               | 透傳給控件                                               | 除 `renderServerTuple` 外的全部                 |
| `valueEnum`、`request`、`params`、`debounceTime` | 透傳給控件                                               | `renderDivideSelect`、`renderTreeSelect`        |

## 類型說明

`OmitExactInputProps`、`OmitMaskInputProps`、`OmitDivideSelectProps`、`OmitIconSelectProps` 是各自控件 Props 剔除 `name`、`label`、`placeholder`、`initialValue`、`fieldProps`、`proFieldProps`、`tooltip`、`dependencies` 後的結果，因為這些屬性由 schema 提供；`OmitDivideSelectProps` 與 `OmitTreeSelectProps` 另外剔除 `debounceTime`、`params`、`request`、`valueEnum`。`OmitTreeSelectProps` 還額外提供 `proField` 開關。

## 使用示例

```tsx | pure
import type { ProColumns } from '@ant-design/pro-components';
import { SchemaRender } from '@jiovan-labs/ant-buddy-pro';

const columns: ProColumns<API.Item>[] = [
    {
        title: '端口範圍',
        dataIndex: 'portRange',
        renderFormItem: (schema) => SchemaRender.renderExactInput(schema),
    },
    {
        title: '手機號',
        dataIndex: 'phone',
        renderFormItem: (schema) => SchemaRender.renderMaskInput(schema),
    },
    {
        title: '分組',
        dataIndex: 'group',
        renderFormItem: (schema) => SchemaRender.renderDivideSelect(schema, { proField: true }),
    },
    {
        title: '伺服器',
        renderFormItem: (schema) => SchemaRender.renderServerTuple(schema, { proField: true }, true),
    },
];
```