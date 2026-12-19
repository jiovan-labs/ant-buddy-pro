---
title: ElementUtils
toc: content
group: Utils
---

## 說明

透過原生原型描述符讀寫表單元素的值。

## 匯入

```tsx | pure
import { ElementUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| getValueDescriptor | `getValueDescriptor(element?: HTMLElement \| null): PropertyDescriptor \| undefined` | 回傳 input / select / textarea 的原生 `value` 描述符。 |
| getElementValue | `getElementValue(element?: HTMLElement \| null): string \| undefined` | 透過描述符 getter 讀取目前值。 |
| clearElementValue | `clearElementValue(element?: HTMLElement \| null, callback?: (previous?: string) => void): void` | 清空值，並將舊值傳給回呼。 |
| setElementValue | `setElementValue(element?: HTMLElement \| null, value?: string, callback?: (previous?: string) => void): void` | 寫入值並派發冒泡的 `change` 事件。 |

## 行為

- 用於繞過 React 受控輸入回寫；派發的是 `change`，不是 `input`。
- 假值統一寫為空字串；無描述符時靜默回傳。

## 範例

```tsx | pure
ElementUtils.setElementValue(input, 'new value', previous => {
    console.log(previous);
});
```
