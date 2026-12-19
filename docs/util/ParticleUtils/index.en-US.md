---
title: ParticleUtils
toc: content
group: Utils
---

## Description

Provides presets for `tsParticles` full-screen backgrounds.

## Import

```tsx | pure
import { ParticleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| randomOptions | `randomOptions(bgImage?: string): object` | Randomly picks one of the chaos, fountain, or snow presets. |
| chaosOptions | `chaosOptions(bgImage?: string): object` | Builds a white-dot chaos preset with click push and hover repulse. |
| fountainOptions | `fountainOptions(bgImage?: string): object` | Builds a fountain preset using emitters and the Ant Design primary palette. |
| snowOptions | `snowOptions(bgImage?: string): object` | Builds a snow preset with wobble and hover bubble effects. |

## Behavior

- All presets enable full-screen mode and use a negative `zIndex`.
- `bgImage` is wrapped as `url(...)` for chaos and snow, but passed as a raw image string for fountain.

## Example

```tsx | pure
const options = ParticleUtils.snowOptions('/assets/snow.png') as IOptions;
<Particles id='tsparticles' options={options} />
```
