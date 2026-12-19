---
title: LocaleUtils
toc: content
group: Utils
---

## 说明

把语言标识归一化为统一的下划线或 BCP 47 形式。

## 导入

```tsx | pure
import { LocaleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| toLanguageTag | `toLanguageTag(locale?: string, fallback: string = "en_US", bcp47: boolean = false): string` | 归一化 `zh`、`en` 等标识；`bcp47` 为 `true` 时把 `_` 转成 `-`。 |

## 行为

- 包含 `hant`、`tw`、`hk`、`mo` 的中文标识归一化为 `zh_TW`，否则为 `zh_CN`。
- `fallback` 也会经过最后的分隔符转换。

## 示例

```tsx | pure
LocaleUtils.toLanguageTag('zh-Hant'); // 'zh_TW'
LocaleUtils.toLanguageTag('zh-Hant', 'en_US', true); // 'zh-TW'
```
