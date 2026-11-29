---
title: TooltipRender
toc: content
group: 渲染
---

## 類說明

`TooltipRender` 提供統一處理「用 antd `Tooltip` 還是用原生 `title` 提示」的渲染方法。組件裡常見的訴求是：同一處提示既希望默認輕量（不額外掛載浮層組件），又希望調用方可以切換成完整的氣泡提示，`renderTooltip` 就是把這個分支收斂到一個方法裡。

無論哪種形式，`children` 都會被包進一層 `span`，`wrapperClazz` / `wrapperStyle` 作用在這層 `span` 上；區別只在於提示的承載方式。

## 導入類

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';
```

## 方法說明

| 方法           | 簽名                                                                                                                                                                          | 描述                                     |
|----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------|
| renderTooltip  | `(tooltipCtrl?: boolean, tooltipProps?: TooltipProps, children?: React.ReactNode, wrapperClazz?: string, wrapperStyle?: React.CSSProperties) => React.ReactNode`                | 渲染帶提示的節點                         |

### 參數

| 參數         | 描述                                                                                                                                  | 默認值 |
|--------------|---------------------------------------------------------------------------------------------------------------------------------------|--------|
| tooltipCtrl  | 是否使用 antd `Tooltip`。為 `true` 時包一層 `Tooltip`；否則（包括不傳）走原生 `title` 屬性                                                    | -      |
| tooltipProps | antd `TooltipProps`。`tooltipCtrl` 為 `true` 時整個透傳給 `Tooltip`；為假時僅取其中的 `title`，經 `NodeUtils.toString` 轉成字符串後放在 `span` 的 `title` 上 | -      |
| children     | 被提示的內容                                                                                                                          | -      |
| wrapperClazz | 包裹 `span` 的 CSS 類名                                                                                                               | -      |
| wrapperStyle | 包裹 `span` 的 CSS 樣式                                                                                                               | -      |

## 行為說明

- `tooltipCtrl` 為假：返回 `<span title={...}>{children}</span>`，`title` 由 `tooltipProps.title` 轉成字符串得到；`title` 為空時就不顯示提示，不產生額外的浮層組件；
- `tooltipCtrl` 為真：返回 `<Tooltip {...tooltipProps}><span ...>{children}</span></Tooltip>`，`tooltipProps` 裡的 `title`、`placement`、`color` 等原樣生效；
- 兩種情況下 `children` 都被包在同一層 `span` 中，所以 `wrapperClazz` / `wrapperStyle` 的表現一致，切換 `tooltipCtrl` 不會引起佈局變化。

## 使用示例

```tsx | pure
import { TooltipRender } from '@jiovan-labs/ant-buddy-pro';

// 原生 title 提示（默認）
TooltipRender.renderTooltip(false, { title: '字段說明' }, content);

// antd Tooltip 提示，並給包裹層加類名
TooltipRender.renderTooltip(true, { title: '字段說明', placement: 'top' }, content, 'abp-count-field');
```