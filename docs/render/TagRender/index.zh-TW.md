---
title: TagRender
toc: content
group: Render
---

## 說明

`TagRender` 將單個 React 節點或一組節點渲染為包裹在 `Space` 中的 antd `Tag`。單一值與單元素陣列走同一條渲染鏈路，呼叫方無需區分數量。

## 匯入

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| renderTag | `(item: React.ReactNode, tagProps?: TagRenderTagProps, key?: React.Key) => React.ReactNode` | 將單筆資料渲染為 `Tag` |
| renderTags | `(items?: React.ReactNode, options?: TagRenderOptions) => React.ReactNode` | 將單筆或一組資料渲染為 `Space` 包裹的多個 `Tag` |

### TagRenderOptions

| 屬性 | 說明 | 預設值 |
|---|---|---|
| tagProps | 每個 Tag 的屬性，或 `(item, index) => props` 函式 | - |
| spaceProps | 包裹 Tag 的 `Space` 屬性 | `{ size: [4, 4], wrap: true }` |
| itemKey | 產生每個 Tag 的 React key 的函式 | `index` |

`TagRenderTagProps` 為 `Omit<TagProps, 'children'>`，內容一律來自資料項。

## 行為

- 會先將 `items` 正規化為陣列；單一值與單元素陣列產生完全相同的 DOM。
- `null`、`undefined` 與空字串會被跳過；沒有有效值時回傳原始 `items`。
- `tagProps` 可以是物件或函式；函式形式會收到資料項與索引。
- `spaceProps` 會覆蓋預設的 `size` 與 `wrap`。

## 範例

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';

// 用於 ProDescriptions / ProTable 的欄位設定
render: (dom) => TagRender.renderTags(dom),

// 自訂屬性
TagRender.renderTags(['A-1', 'B-2'], {
    tagProps: (item, index) => ({
        color: index === 0 ? 'red' : 'blue',
    }),
    spaceProps: { size: [8, 8] },
    itemKey: (item) => String(item),
});
```
