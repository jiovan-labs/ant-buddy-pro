---
title: LocaleUtils
toc: content
group: Utils
---

## 說明

將語言標識正規化為統一的底線或 BCP 47 形式。

## 匯入

```tsx | pure
import { LocaleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| toLanguageTag | `toLanguageTag(locale?: string, fallback: string = "en_US", bcp47: boolean = false): string` | 正規化 `zh`、`en` 等標識；`bcp47` 為 `true` 時將 `_` 轉為 `-`。 |

## 行為

- 包含 `hant`、`tw`、`hk`、`mo` 的中文標識正規化為 `zh_TW`，否則為 `zh_CN`。
- `fallback` 也會經過最後的分隔符轉換。

## 範例

```tsx | pure
LocaleUtils.toLanguageTag('zh-Hant'); // 'zh_TW'
LocaleUtils.toLanguageTag('zh-Hant', 'en_US', true); // 'zh-TW'
```
