---
title: LocaleUtils
toc: content
group: Utils
---

## Description

Normalizes locale codes to a consistent underscore or BCP 47 form.

## Import

```tsx | pure
import { LocaleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| toLanguageTag | `toLanguageTag(locale?: string, fallback: string = "en_US", bcp47: boolean = false): string` | Normalizes `zh`, `en`, and other locale codes; `bcp47` switches `_` to `-`. |

## Behavior

- Chinese variants containing `hant`, `tw`, `hk`, or `mo` resolve to `zh_TW`; others to `zh_CN`.
- The `fallback` value also goes through the final separator normalization.

## Example

```tsx | pure
LocaleUtils.toLanguageTag('zh-Hant'); // 'zh_TW'
LocaleUtils.toLanguageTag('zh-Hant', 'en_US', true); // 'zh-TW'
```
