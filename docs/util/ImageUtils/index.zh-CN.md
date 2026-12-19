---
title: ImageUtils
toc: content
group: Utils
---

## 说明

从字符串、函数或 Promise 中解析图片地址。

## 导入

```tsx | pure
import { ImageUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| detectSource | `detectSource(param?: string \| null \| Promise<string \| null \| undefined> \| (() => string \| null \| undefined \| Promise<string \| null \| undefined>)), callback?: (value?: string) => void): string \| undefined` | 解析并返回字符串地址；Promise 结果通过回调通知。 |

## 行为

- Promise 结果只会通过 `callback` 返回；没有回调时结果会被丢弃。
- 函数类型会递归求值。

## 示例

```tsx | pure
const src = ImageUtils.detectSource('/assets/logo.png');
ImageUtils.detectSource(fetchLogoUrl(), url => setLogo(url));
```
