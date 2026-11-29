---
title: SelectRender
toc: content
group: 渲染
---

## 類說明

`SelectRender` 提供兩個靜態方法，用於自定義 `<Select>` 選項的排布：把「值」和「標籤」分列在選項的兩端，其中一個貼左、另一個貼右，適合編碼與名稱一一對應、需要兩列對齊的場景（例如語言代碼與語言名稱、字典值與字典標籤）。

返回的是一個 `div`（`display: flex; flex-flow: row nowrap`），內部兩個 `span`：一個 `flex: none; width: fit-content`，另一個 `flex: 1` 佔滿剩餘寬度並朝相反方向對齊；`div` 的 `key` 取自 `item.value`。

## 導入類

```tsx | pure
import { SelectRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法說明

| 方法                    | 簽名                                      | 描述                                     | 排布                    |
|-------------------------|-------------------------------------------|------------------------------------------|-------------------------|
| renderLabelPriorAfter   | `(item: LabeledValue) => React.ReactNode` | 值在前、標籤在後，標籤右對齊             | `value ......... label` |
| renderLabelPriorBefore  | `(item: LabeledValue) => React.ReactNode` | 標籤在前、值在後，值右對齊               | `label ......... value` |

### 參數

| 參數 | 描述                                                                                                                       |
|------|----------------------------------------------------------------------------------------------------------------------------|
| item | antd `Select` 的選項對象 `LabeledValue`（`{ value, label }`，還可有 `key` 等字段），`item.value` 同時作為返回節點的 `key` |

## 使用示例

`optionRender`、`labelRender` 的回調裡拿到的不是選項本身，取值方式見 antd 的類型：`optionRender` 的 `option.data` 就是選項對象，`labelRender` 的入參也是 `LabeledValue`。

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