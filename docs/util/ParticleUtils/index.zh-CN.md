---
title: ParticleUtils
toc: content
group: Utils
---

## 说明

提供 `tsParticles` 全屏背景的预设配置。

## 导入

```tsx | pure
import { ParticleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| randomOptions | `randomOptions(bgImage?: string): object` | 随机选择 chaos、fountain 或 snow 预设。 |
| chaosOptions | `chaosOptions(bgImage?: string): object` | 生成白点 chaos 预设，支持点击 push 和悬停 repulse。 |
| fountainOptions | `fountainOptions(bgImage?: string): object` | 生成基于 emitters 和 Ant Design 主色的 fountain 预设。 |
| snowOptions | `snowOptions(bgImage?: string): object` | 生成带 wobble 和悬停 bubble 效果的 snow 预设。 |

## 行为

- 所有预设都启用全屏模式并使用负 `zIndex`。
- `bgImage` 在 chaos / snow 中包装为 `url(...)`，在 fountain 中作为原始图片字符串。

## 示例

```tsx | pure
const options = ParticleUtils.snowOptions('/assets/snow.png') as IOptions;
<Particles id='tsparticles' options={options} />
```
