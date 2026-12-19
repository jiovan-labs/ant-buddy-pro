---
title: ElementUtils
toc: content
group: Utils
---

## 说明

通过原生原型描述符读写表单元素的值。

## 导入

```tsx | pure
import { ElementUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| getValueDescriptor | `getValueDescriptor(element?: HTMLElement \| null): PropertyDescriptor \| undefined` | 返回 input / select / textarea 的原生 `value` 描述符。 |
| getElementValue | `getElementValue(element?: HTMLElement \| null): string \| undefined` | 通过描述符 getter 读取当前值。 |
| clearElementValue | `clearElementValue(element?: HTMLElement \| null, callback?: (previous?: string) => void): void` | 清空值，并把旧值传给回调。 |
| setElementValue | `setElementValue(element?: HTMLElement \| null, value?: string, callback?: (previous?: string) => void): void` | 写入值并派发冒泡的 `change` 事件。 |

## 行为

- 用于绕过 React 受控输入回写；派发的是 `change`，不是 `input`。
- 假值统一写为空字符串；无描述符时静默返回。

## 示例

```tsx | pure
ElementUtils.setElementValue(input, 'new value', previous => {
    console.log(previous);
});
```
