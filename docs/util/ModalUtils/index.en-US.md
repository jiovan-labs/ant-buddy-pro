---
title: ModalUtils
toc: content
group: Utils
---

## Description

Wrappers for antd static Modal methods with optional preprocessing and no context warning.

## Import

```tsx | pure
import { ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| confirm | `confirm(props?: ModalFuncProps, preprocess?: boolean): void` | Calls `Modal.confirm`, optionally applying `withConfirm`. |
| info | `info(props?: ModalFuncProps, preprocess?: boolean): void` | Calls `Modal.info`, optionally applying `withInfo`. |
| warn | `warn(props?: ModalFuncProps, preprocess?: boolean): void` | Calls `Modal.warning`, optionally applying `withWarn`. |
| success | `success(props?: ModalFuncProps, preprocess?: boolean): void` | Calls `Modal.success`, optionally applying `withSuccess`. |
| error | `error(props?: ModalFuncProps, preprocess?: boolean): void` | Calls `Modal.error`, optionally applying `withError`. |

## Behavior

- Each method lazily calls `HolderUtils.initHolderRender()` before opening the modal.
- Unlike native antd methods, these return `void`; no `destroy` / `update` handle is available.
- `preprocess` adds the standard icon and type; when omitted, props are passed through unchanged.

## Example

```tsx | pure
ModalUtils.confirm({
    title: 'Delete this item?',
    okType: 'danger',
    onOk: async () => doDelete(),
}, true);
```
