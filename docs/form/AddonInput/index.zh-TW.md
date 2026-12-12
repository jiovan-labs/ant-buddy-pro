---
title: AddonInput
toc: content
group: 表单
---

## 組件說明

AddonInput，提供了一個支持 addonBefore 和 addonAfter 屬性的文本輸入框組件，還原了早期版本 Ant Design Input 組件的 addon 功能。

在新版 Ant Design 中，Input 的 `addonBefore`、`addonAfter` 已被標記為廢棄（推薦改用 `Space.Compact`），但 antd 6 仍會渲染它們，這也是把 `addonBefore` 留在 `fieldProps` 裡會被渲染兩遍的原因（`Space.Addon` 一次、`Input` 內建 addon 一次）。`AddonInput` 統一接管這兩個屬性：優先取頂層 `addonBefore`/`addonAfter`，其次回落到 `fieldProps`，並從傳給 `Input` 的 props 中剔除，保證只渲染一次，因此可以直接在 ProTable/ProForm 的 `fieldProps` 中書寫。組件使用 `Space.Compact` 實現，同時保留了舊版的視覺效果和使用方式。

典型的應用場景是，在輸入框前後添加固定的前綴、後綴、按鈕或其他內容，例如 URL 輸入框添加協議前綴和域名後綴。

## 導入組件

```tsx | pure
import { AddonInput } from '@jiovan-labs/ant-buddy-pro';
```

## 使用示例

### 基本使用

<code src="./demo-1.zh-TW.tsx"></code>

### 高級使用

<code src="./demo-2.zh-TW.tsx"></code>

### 值轉換

`convertValue` 負責把後端資料轉換為組件顯示值（儲存值 → 顯示值），`transform` 負責在提交時把表單值轉換回去（儲存值 → 提交資料）。下面範例載入 `+86`，顯示為 `86`，提交時再轉換回 `+86`。

<code src="./demo-3.zh-TW.tsx"></code>

## 組件屬性

| 屬性          | 描述                                       | 類型                                                      | 預設值              |
|---------------|--------------------------------------------|-----------------------------------------------------------|---------------------|
| clazzPrefix   | 組件的 CSS 類名前綴                        | `string`                                                  | `'abp-addon-input'` |
| addonBefore   | 輸入框前的內容（也可寫在 `fieldProps` 裡） | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| addonAfter    | 輸入框後的內容                             | `React.ReactNode \| (() => React.ReactNode \| undefined)` | -                   |
| cursorBefore  | 輸入框前的內容的鼠標指針                   | `string`                                                  | `'default'`         |
| cursorAfter   | 輸入框後的內容的鼠標指針                   | `string`                                                  | `'default'`         |
| paddingBefore | 輸入框前的內容間距                         | `number`                                                  | `11`                |
| paddingAfter  | 輸入框後的內容間距                         | `number`                                                  | `11`                |
| widthBlock    | 是否匹配父節點的寬度                       | `boolean`                                                 | `true`              |
| proField      | 是否使用 ProFormField 控件                 | `boolean`                                                 | `true`              |

> 注意: 其他屬性繼承自 Ant Design Pro 的 ProForm.Item 組件。
