---
title: IconUtils
toc: content
group: Utils
---

## 说明

从内置 Ant Design 图标集合中查找和解析图标。

## 导入

```tsx | pure
import { IconUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| findIcon | `findIcon(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any> \| undefined` | 返回第一个匹配的图标组件。 |
| findIcons | `findIcons(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any>[] \| undefined` | 返回所有匹配的图标组件。 |
| getIcon | `getIcon(iconName?: string, themeType?: ThemeType, sceneType?: IconSceneType): React.ComponentType<any> \| undefined` | 按精确主题和场景键查找图标。 |
| getIconCollections | `getIconCollections(themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): ReadonlyMap<string, React.ComponentType<any>>[]` | 返回指定主题和场景的图标 Map。 |
| resolveMenuIcons | `resolveMenuIcons(items?: MenuDataItem[] \| null): MenuDataItem[] \| undefined` | 把菜单数据中的字符串图标替换为渲染后的元素。 |

## 行为

- `getIconCollections` 只使用数组中的第一个主题和第一个场景。
- `resolveMenuIcons` 会原地修改传入的 `items`，并返回同一批对象。

## 示例

```tsx | pure
const Icon = IconUtils.findIcon('SettingOutlined');
const node = Icon ? React.createElement(Icon) : null;
```
