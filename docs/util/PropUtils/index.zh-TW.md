---
title: PropUtils
toc: content
group: Utils
---

## 說明

過濾 ProComponents 專有屬性，並解析欄位寬度預設。

## 匯入

```tsx | pure
import { PropUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| omitProProps | `omitProProps(props?: Record<string, any>): Record<string, any>` | 在展開到原生元素前省略 ProForm / ProField 屬性。 |
| pickForwardProps | `pickForwardProps(props?: Record<string, any>): Record<string, any>` | 只保留 `name`、`id`、`placeholder`。 |
| calculateWidth | `calculateWidth(width?: number \| string): string \| undefined` | 數字轉像素，並對應 `xs`–`xl` 預設。 |

## 行為

- 預設為 `xs=104px`、`sm=216px`、`md=328px`、`lg=440px`、`xl=552px`。
- `width=0` 與未知字串回傳 `undefined`。

## 範例

```tsx | pure
PropUtils.calculateWidth('md'); // '328px'
const nativeProps = PropUtils.omitProProps(props);
```
