---
title: IconUtils
toc: content
group: Utils
---

## 說明

從內建 Ant Design 圖示集合中尋找與解析圖示。

## 匯入

```tsx | pure
import { IconUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| findIcon | `findIcon(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any> \| undefined` | 回傳第一個符合的圖示元件。 |
| findIcons | `findIcons(iconName?: string, themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): React.ComponentType<any>[] \| undefined` | 回傳所有符合的圖示元件。 |
| getIcon | `getIcon(iconName?: string, themeType?: ThemeType, sceneType?: IconSceneType): React.ComponentType<any> \| undefined` | 按精確主題與場景鍵尋找圖示。 |
| getIconCollections | `getIconCollections(themeTypes?: ThemeType[], sceneTypes?: IconSceneType[]): ReadonlyMap<string, React.ComponentType<any>>[]` | 回傳指定主題與場景的圖示 Map。 |
| resolveMenuIcons | `resolveMenuIcons(items?: MenuDataItem[] \| null): MenuDataItem[] \| undefined` | 將選單資料中的字串圖示替換為渲染後的元素。 |

## 行為

- `getIconCollections` 只使用陣列中的第一個主題與第一個場景。
- `resolveMenuIcons` 會原地修改傳入的 `items`，並回傳同一批物件。

## 範例

```tsx | pure
const Icon = IconUtils.findIcon('SettingOutlined');
const node = Icon ? React.createElement(Icon) : null;
```
