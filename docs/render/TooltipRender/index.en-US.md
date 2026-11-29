---
title: TooltipRender
toc: content
group: Render
---

## Description

`TooltipRender` provides a unified way to render either with the antd `Tooltip` or with the native `title` tip. A common requirement of a component is that the same tip should be lightweight by default (no extra floating component mounted) while the caller can switch it to a full bubble tip; `renderTooltip` folds that branch into a single method.

In both forms `children` is wrapped in a `span`, and `wrapperClazz` / `wrapperStyle` are applied to that `span`; the only difference is how the tip is carried.

## Import

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method        | Signature                                                                                                                                                                      | Description                       |
|---------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------|
| renderTooltip | `(tooltipCtrl?: boolean, tooltipProps?: TooltipProps, children?: React.ReactNode, wrapperClazz?: string, wrapperStyle?: React.CSSProperties) => React.ReactNode`                  | Renders a node with a tip         |

### Parameters

| Property     | Description                                                                                                                                                | Default |
|--------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| tooltipCtrl  | Whether to use the antd `Tooltip`. When `true` a `Tooltip` is wrapped around; otherwise (including omitted) the native `title` attribute is used                 | -       |
| tooltipProps | antd `TooltipProps`. When `tooltipCtrl` is `true` it is passed to the `Tooltip` as a whole; otherwise only its `title` is taken, converted to a string by `NodeUtils.toString` and put on the `title` of the `span` | -       |
| children     | The content to be tipped                                                                                                                                    | -       |
| wrapperClazz | The CSS class name of the wrapper `span`                                                                                                                    | -       |
| wrapperStyle | The CSS style of the wrapper `span`                                                                                                                         | -       |

## Behavior

- `tooltipCtrl` falsy: returns `<span title={...}>{children}</span>`, where `title` is `tooltipProps.title` converted to a string; when `title` is empty no tip is shown at all and no floating component is mounted;
- `tooltipCtrl` truthy: returns `<Tooltip {...tooltipProps}><span ...>{children}</span></Tooltip>`, so `title`, `placement`, `color`, etc. of `tooltipProps` work as usual;
- In both cases `children` is wrapped in the same `span`, so `wrapperClazz` / `wrapperStyle` behave identically and toggling `tooltipCtrl` does not change the layout.

## Example

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';

// Native title tip (default)
TooltipRender.renderTooltip(false, { title: 'Field description' }, content);

// antd Tooltip tip, with a class name on the wrapper
TooltipRender.renderTooltip(true, { title: 'Field description', placement: 'top' }, content, 'abp-count-field');
```