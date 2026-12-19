---
title: ParticleUtils
toc: content
group: Utils
---

## 說明

提供 `tsParticles` 全螢幕背景的預設設定。

## 匯入

```tsx | pure
import { ParticleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| randomOptions | `randomOptions(bgImage?: string): object` | 隨機選擇 chaos、fountain 或 snow 預設。 |
| chaosOptions | `chaosOptions(bgImage?: string): object` | 產生白點 chaos 預設，支援點擊 push 與懸停 repulse。 |
| fountainOptions | `fountainOptions(bgImage?: string): object` | 產生基於 emitters 與 Ant Design 主色的 fountain 預設。 |
| snowOptions | `snowOptions(bgImage?: string): object` | 產生帶 wobble 與懸停 bubble 效果的 snow 預設。 |

## 行為

- 所有預設都啟用全螢幕模式並使用負 `zIndex`。
- `bgImage` 在 chaos / snow 中包裝為 `url(...)`，在 fountain 中作為原始圖片字串。

## 範例

```tsx | pure
const options = ParticleUtils.snowOptions('/assets/snow.png') as IOptions;
<Particles id='tsparticles' options={options} />
```
