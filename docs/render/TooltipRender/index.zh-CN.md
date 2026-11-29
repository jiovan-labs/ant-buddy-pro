---
title: TooltipRender
toc: content
group: 渲染
---

## 类说明

`TooltipRender` 提供统一处理「用 antd `Tooltip` 还是用原生 `title` 提示」的渲染方法。组件里常见的诉求是：同一处提示既希望默认轻量（不额外挂载浮层组件），又希望调用方可以切换成完整的气泡提示，`renderTooltip` 就是把这个分支收敛到一个方法里。

无论哪种形式，`children` 都会被包进一层 `span`，`wrapperClazz` / `wrapperStyle` 作用在这层 `span` 上；区别只在于提示的承载方式。

## 导入类

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法说明

| 方法           | 签名                                                                                                                                                                          | 描述                                     |
|----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|
| renderTooltip  | `(tooltipCtrl?: boolean, tooltipProps?: TooltipProps, children?: React.ReactNode, wrapperClazz?: string, wrapperStyle?: React.CSSProperties) => React.ReactNode`                | 渲染带提示的节点                         |

### 参数

| 参数         | 描述                                                                                                                                  | 默认值 |
|--------------|---------------------------------------------------------------------------------------------------------------------------------------|--------|
| tooltipCtrl  | 是否使用 antd `Tooltip`。为 `true` 时包一层 `Tooltip`；否则（包括不传）走原生 `title` 属性                                                    | -      |
| tooltipProps | antd `TooltipProps`。`tooltipCtrl` 为 `true` 时整个透传给 `Tooltip`；为假时仅取其中的 `title`，经 `NodeUtils.toString` 转成字符串后放在 `span` 的 `title` 上 | -      |
| children     | 被提示的内容                                                                                                                          | -      |
| wrapperClazz | 包裹 `span` 的 CSS 类名                                                                                                               | -      |
| wrapperStyle | 包裹 `span` 的 CSS 样式                                                                                                               | -      |

## 行为说明

- `tooltipCtrl` 为假：返回 `<span title={...}>{children}</span>`，`title` 由 `tooltipProps.title` 转成字符串得到；`title` 为空时就不显示提示，不产生额外的浮层组件；
- `tooltipCtrl` 为真：返回 `<Tooltip {...tooltipProps}><span ...>{children}</span></Tooltip>`，`tooltipProps` 里的 `title`、`placement`、`color` 等原样生效；
- 两种情况下 `children` 都被包在同一层 `span` 中，所以 `wrapperClazz` / `wrapperStyle` 的表现一致，切换 `tooltipCtrl` 不会引起布局变化。

## 使用示例

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';

// 原生 title 提示（默认）
TooltipRender.renderTooltip(false, { title: '字段说明' }, content);

// antd Tooltip 提示，并给包裹层加类名
TooltipRender.renderTooltip(true, { title: '字段说明', placement: 'top' }, content, 'abp-count-field');
```