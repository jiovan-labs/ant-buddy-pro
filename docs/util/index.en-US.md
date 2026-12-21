---
nav:
  title: Utils
  order: 6
title: Utils Overview
toc: false
---

## Utils Overview

Utils of `ant-buddy-pro` is a set of static-method classes without component state. They normalize data, React nodes, styles, files, and Ant Design runtime configuration, so components and pages can share the same handling logic.

All of them are exported from the package entry; import only what you need:

```tsx | pure
import { DatasetUtils, HolderUtils, ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Ant Design integration

| Utility | Purpose |
|---|---|
| [ColorUtils](/util/color-utils) | Converts antd Color instances to CSS strings and provides ProForm transform helpers |
| [DatasetUtils](/util/dataset-utils) | Converts request results into the data shapes required by `ProTable` / `ProDescriptions` |
| [DesignUtils](/util/design-utils) | Design token and theme helpers |
| [FieldUtils](/util/field-utils) | Form field helpers |
| [HolderUtils](/util/holder-utils) | Initializes the global `holderRender` used by static methods |
| [IconUtils](/util/icon-utils) | Icon helpers |
| [ModalUtils](/util/modal-utils) | Wrappers for static Modal methods, with preprocessing and no context warning |

## React and DOM

| Utility | Purpose |
|---|---|
| [ChildUtils](/util/child-utils) | React children helpers |
| [ElementUtils](/util/element-utils) | HTML element helpers |
| [NodeUtils](/util/node-utils) | Converts React nodes to strings and inspects node content |
| [ReactUtils](/util/react-utils) | React runtime information, such as the major version |
| [ParticleUtils](/util/particle-utils) | Helpers for `tsParticles` effects |
| [TriggerUtils](/util/trigger-utils) | Trigger helpers |

## Data, props, and styles

| Utility | Purpose |
|---|---|
| [PropUtils](/util/prop-utils) | Omits / forwards ProComponents props and resolves width presets |
| [SizeUtils](/util/size-utils) | Size resolution |
| [StyleUtils](/util/style-utils) | Style helpers |
| [LocaleUtils](/util/locale-utils) | Locale code normalization |

## Files and images

| Utility | Purpose |
|---|---|
| [FileUtils](/util/file-utils) | File reading and processing |
| [ImageUtils](/util/image-utils) | Image processing |

## Others

| Utility | Purpose |
|---|---|
| [ConsoleUtils](/util/console-utils) | Console output helpers |
| [PaginationUtils](/util/pagination-utils) | Row numbering and reload helpers for tables |

## HolderUtils and static methods

`HolderUtils.initHolderRender()` is called lazily by `ModalUtils` before static Modal calls. It registers a pass-through `holderRender` through `ConfigProvider.config` only when no `holderRender` has been configured. This avoids the antd v6 warning `Static function can not consume context like dynamic theme` without changing the static call sites.

The trade-off is intentional: static modals still do not inherit the dynamic theme or locale of the application tree. If that is required, use `App` together with `useModal` / `useApp` instead.
