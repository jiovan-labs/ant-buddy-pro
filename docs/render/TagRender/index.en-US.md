---
title: TagRender
toc: content
group: Render
---

## Description

`TagRender` renders a single React node or a group of nodes as antd `Tag`s inside a wrapping `Space`. A single value and a one-element array go through the same rendering pipeline, so callers do not need branch logic.

## Import

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| renderTag | `(item: React.ReactNode, tagProps?: TagRenderTagProps, key?: React.Key) => React.ReactNode` | Renders one item as a `Tag` |
| renderTags | `(items?: React.ReactNode, options?: TagRenderOptions) => React.ReactNode` | Renders one item or a group of items as tags inside a `Space` |

### TagRenderOptions

| Property | Description | Default |
|---|---|---|
| tagProps | Props for each tag, or a function `(item, index) => props` | - |
| spaceProps | Props for the wrapping `Space` | `{ size: [4, 4], wrap: true }` |
| itemKey | Function to generate the React key for each tag | `index` |

`TagRenderTagProps` is `Omit<TagProps, 'children'>`; the content always comes from the data item.

## Behavior

- `items` is normalized to an array first; a single value and a one-element array produce identical DOM.
- `null`, `undefined`, and empty strings are skipped. When no values remain, the original `items` is returned.
- `tagProps` can be an object or a function; the function form receives the item and its index.
- `spaceProps` overrides the default `size` and `wrap` values.

## Example

```tsx | pure
import { TagRender } from '@jiovan-labs/ant-buddy-pro';

// In ProDescriptions / ProTable columns
render: (dom) => TagRender.renderTags(dom),

// With custom props
TagRender.renderTags(['A-1', 'B-2'], {
    tagProps: (item, index) => ({
        color: index === 0 ? 'red' : 'blue',
    }),
    spaceProps: { size: [8, 8] },
    itemKey: (item) => String(item),
});
```
