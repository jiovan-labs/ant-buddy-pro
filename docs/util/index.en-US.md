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

| Utility        | Purpose                                                                                    |
|----------------|--------------------------------------------------------------------------------------------|
| DatasetUtils   | Converts request results into the data shapes required by `ProTable` / `ProDescriptions`    |
| DesignUtils    | Design token and theme helpers                                                             |
| FieldUtils     | Form field helpers                                                                         |
| HolderUtils    | Initializes the global `holderRender` used by static methods                               |
| IconUtils      | Icon helpers                                                                               |
| ModalUtils     | Wrappers for static Modal methods, with preprocessing and no context warning               |

## React and DOM

| Utility       | Purpose                                                            |
|---------------|--------------------------------------------------------------------|
| ChildUtils    | React children helpers                                             |
| ElementUtils  | HTML element helpers                                               |
| NodeUtils     | Converts React nodes to strings and inspects node content          |
| ReactUtils    | React runtime information, such as the major version               |
| ParticleUtils | Helpers for `tsParticles` effects                                  |
| TriggerUtils  | Trigger helpers                                                    |

## Data, props, and styles

| Utility      | Purpose                                                                |
|--------------|------------------------------------------------------------------------|
| PropUtils    | Omits / forwards ProComponents props and resolves width presets        |
| SizeUtils    | Size resolution                                                        |
| StyleUtils   | Style helpers                                                          |
| LocaleUtils  | Locale code normalization                                              |

## Files and images

| Utility     | Purpose                                  |
|-------------|------------------------------------------|
| FileUtils   | File reading and processing              |
| ImageUtils  | Image processing                         |

## Others

| Utility         | Purpose                                       |
|-----------------|-----------------------------------------------|
| ConsoleUtils    | Console output helpers                        |
| PaginationUtils | Row numbering and reload helpers for tables   |

## HolderUtils and static methods

`HolderUtils.initHolderRender()` is called lazily by `ModalUtils` before static Modal calls. It registers a pass-through `holderRender` through `ConfigProvider.config` only when no `holderRender` has been configured. This avoids the antd v6 warning `Static function can not consume context like dynamic theme` without changing the static call sites.

The trade-off is intentional: static modals still do not inherit the dynamic theme or locale of the application tree. If that is required, use `App` together with `useModal` / `useApp` instead.
