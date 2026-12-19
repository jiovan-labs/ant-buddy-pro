---
title: IconUtils
toc: content
group: Utils
---

## Description

Finds and resolves icons from the bundled Ant Design icon collections.

## Import

```tsx | pure
import { IconUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| findIcon | `findIcon(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any> \| undefined` | Returns the first matching icon component. |
| findIcons | `findIcons(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any>[] \| undefined` | Finds all matching icon components. |
| getIcon | `getIcon(iconName?: string, themeType?: ThemeType, sceneType?: IconSceneType): React.ComponentType<any> \| undefined` | Looks up an icon by exact theme and scene keys. |
| getIconCollections | `getIconCollections(themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): ReadonlyMap<string, React.ComponentType<any>>[]` | Returns icon maps for the given themes and scenes. |
| resolveMenuIcons | `resolveMenuIcons(items?: MenuDataItem[] \| null): MenuDataItem[] \| undefined` | Replaces string icons in menu data with rendered elements. |

## Behavior

- `getIconCollections` only uses the first theme and first scene from the provided arrays.
- `resolveMenuIcons` mutates the passed `items` in place and returns the same objects.

## Example

```tsx | pure
const Icon = IconUtils.findIcon('SettingOutlined');
const node = Icon ? React.createElement(Icon) : null;
```
