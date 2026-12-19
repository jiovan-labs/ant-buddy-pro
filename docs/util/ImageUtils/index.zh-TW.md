---
title: ImageUtils
toc: content
group: Utils
---

## 說明

從字串、函式或 Promise 中解析圖片網址。

## 匯入

```tsx | pure
import { ImageUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| detectSource | `detectSource(param?: string \| null \| Promise<string \| null \| undefined> \| (() => string \| null \| undefined \| Promise<string \| null \| undefined>)), callback?: (value?: string) => void): string \| undefined` | 解析並回傳字串網址；Promise 結果透過回呼通知。 |

## 行為

- Promise 結果只會透過 `callback` 回傳；沒有回呼時結果會被丟棄。
- 函式類型會遞迴求值。

## 範例

```tsx | pure
const src = ImageUtils.detectSource('/assets/logo.png');
ImageUtils.detectSource(fetchLogoUrl(), url => setLogo(url));
```
