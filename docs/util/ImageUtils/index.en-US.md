---
title: ImageUtils
toc: content
group: Utils
---

## Description

Resolves image sources from strings, functions, or promises.

## Import

```tsx | pure
import { ImageUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| detectSource | `detectSource(param?: string \| null \| Promise<string \| null \| undefined> \| (() => string \| null \| undefined \| Promise<string \| null \| undefined>)), callback?: (value?: string) => void): string \| undefined` | Resolves and returns a string source, or notifies the callback for promises. |

## Behavior

- A promise result is delivered only through `callback`; without a callback it is discarded.
- Functions are evaluated recursively.

## Example

```tsx | pure
const src = ImageUtils.detectSource('/assets/logo.png');
ImageUtils.detectSource(fetchLogoUrl(), url => setLogo(url));
```
