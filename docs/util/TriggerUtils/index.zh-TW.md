---
title: TriggerUtils
toc: content
group: Utils
---

## 說明

為基於 rc-trigger 的元件產生內建位置定義。

## 匯入

```tsx | pure
import { TriggerUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| buildPlacements | `buildPlacements(adjustWidth: number = 0, adjustHeight: number = 1): Record<string, any>` | 產生帶溢位調整旗標的上下位置設定。 |

## 行為

- 結果可直接傳給 rc-trigger 的 `builtinPlacements` 屬性。

## 範例

```tsx | pure
const builtinPlacements = TriggerUtils.buildPlacements(0, 1);
```
