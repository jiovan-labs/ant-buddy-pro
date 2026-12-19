---
title: DesignUtils
toc: content
group: Utils
---

## Description

Detects form state and layout from the DOM as a fallback when React context is unreliable.

## Import

```tsx | pure
import { DesignUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| hasFormFeedback | `hasFormFeedback(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | Checks ancestors for error / success / warning / feedback form-item classes. |
| hasFormAdditional | `hasFormAdditional(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | Checks the element or its descendants for an additional form-item node. |
| getFormAdditionalHeight | `getFormAdditionalHeight(element?: HTMLElement \| null, prefix: string = "ant"): number` | Returns the `offsetHeight` of the additional node, or `0`. |
| detectFormLayout | `detectFormLayout(element?: HTMLElement \| null, prefix: string = "ant"): "horizontal" \| "vertical" \| "inline" \| null` | Detects the form layout from DOM classes. |

## Behavior

- All methods are DOM-dependent and safe with a `null` element.
- `hasFormFeedback` and `detectFormLayout` walk up the tree; `hasFormAdditional` searches descendants.

## Example

```tsx | pure
const element = document.activeElement as HTMLElement;
if (DesignUtils.hasFormFeedback(element)) {
    // feedback is visible
}
DesignUtils.detectFormLayout(element); // 'vertical'
```
