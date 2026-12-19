---
title: HolderUtils
toc: content
group: Utils
---

## Description

Initializes the global antd holder used by static methods.

## Import

```tsx | pure
import { HolderUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| initHolderRender | `initHolderRender(): void` | Registers a pass-through `holderRender` through `ConfigProvider.config` when none exists. |

## Behavior

- Idempotent: an existing `holderRender` is never overwritten.
- This changes antd global configuration; it is called lazily by `ModalUtils` before static modal calls.
- Static modals still do not inherit dynamic theme or locale from the application tree.

## Example

```tsx | pure
HolderUtils.initHolderRender();
// ModalUtils also calls this automatically before Modal.confirm / info / warn / success / error
```
