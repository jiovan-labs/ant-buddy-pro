---
title: ElementUtils
toc: content
group: Utils
---

## Description

Reads and writes native form element values through the original prototype descriptors.

## Import

```tsx | pure
import { ElementUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| getValueDescriptor | `getValueDescriptor(element?: HTMLElement \| null): PropertyDescriptor \| undefined` | Returns the native `value` descriptor for input, select, or textarea. |
| getElementValue | `getElementValue(element?: HTMLElement \| null): string \| undefined` | Reads the current value through the descriptor getter. |
| clearElementValue | `clearElementValue(element?: HTMLElement \| null, callback?: (previous?: string) => void): void` | Clears the value and invokes the callback with the previous value. |
| setElementValue | `setElementValue(element?: HTMLElement \| null, value?: string, callback?: (previous?: string) => void): void` | Writes the value and dispatches a bubbling `change` event. |

## Behavior

- Used to work around React controlled-input value write-back; the dispatched event is `change`, not `input`.
- Falsy values are written as an empty string; missing descriptors silently do nothing.

## Example

```tsx | pure
ElementUtils.setElementValue(input, 'new value', previous => {
    console.log(previous);
});
```
