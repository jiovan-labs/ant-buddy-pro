---
title: TagRender
toc: content
group: Render
---

## 说明

`TagRender` 把单个 React 节点或一组节点渲染为包裹在 `Space` 中的 antd `Tag`。单个值与单元素数组走同一条渲染链路，调用方无需区分数量。

## 导入

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| renderTag | `(item: React.ReactNode, tagProps?: TagRenderTagProps, key?: React.Key) => React.ReactNode` | 把单个数据项渲染为 `Tag` |
| renderTags | `(items?: React.ReactNode, options?: TagRenderOptions) => React.ReactNode` | 把单个或一组数据项渲染为 `Space` 包裹的多个 `Tag` |

### TagRenderOptions

| 属性 | 说明 | 默认值 |
|---|---|---|
| tagProps | 每个 Tag 的属性，或 `(item, index) => props` 函数 | - |
| spaceProps | 包裹 Tag 的 `Space` 属性 | `{ size: [4, 4], wrap: true }` |
| itemKey | 生成每个 Tag 的 React key 的函数 | `index` |

`TagRenderTagProps` 为 `Omit<TagProps, 'children'>`，内容始终来自数据项。

## 行为

- 会先把 `items` 归一化为数组；单个值与单元素数组生成完全相同的 DOM。
- `null`、`undefined` 和空字符串会被跳过；没有有效值时返回原始 `items`。
- `tagProps` 可以是对象或函数；函数形式会收到数据项和下标。
- `spaceProps` 会覆盖默认的 `size` 和 `wrap`。

## 示例

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';

// 用于 ProDescriptions / ProTable 的列配置
render: (dom) => TagRender.renderTags(dom),

// 自定义属性
TagRender.renderTags(['A-1', 'B-2'], {
    tagProps: (item, index) => ({
        color: index === 0 ? 'red' : 'blue',
    }),
    spaceProps: { size: [8, 8] },
    itemKey: (item) => String(item),
});
```
