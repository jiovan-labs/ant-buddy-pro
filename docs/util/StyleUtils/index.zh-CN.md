---
title: StyleUtils
toc: content
group: Utils
---

## 说明

用于操作类名、内联样式以及探测暗色模式。

## 导入

```tsx | pure
import { StyleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| addClazz | `addClazz(element?: HTMLElement \| null, className?: string \| string[] \| null): void` | 添加一个或多个类名。 |
| removeClazz | `removeClazz(element?: HTMLElement \| null, className?: string \| null): void` | 移除一个或多个类名；运行时支持数组。 |
| addStyle | `addStyle(element?: HTMLElement \| null, key?: string \| null, value?: string \| null): void` | 设置单个 CSS 属性。 |
| addStyles | `addStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | 从样式对象设置多个 CSS 属性。 |
| removeStyle | `removeStyle(element?: HTMLElement \| null, key?: string \| null): void` | 清除单个 CSS 属性。 |
| removeStyles | `removeStyles(element?: HTMLElement \| null, style?: React.CSSProperties \| null): void` | 清除多个 CSS 属性。 |
| isDarkness | `isDarkness(doc: Document = document): boolean` | 通过 `data-prefers-color` 或 `color-scheme` 探测暗色模式。 |
| stringToStyles | `stringToStyles(styles?: string \| null): Record<string, any> \| undefined` | 把内联样式字符串解析为对象。 |
| stylesToString | `stylesToString(styles?: Record<string, any>): string \| undefined` | 把真值键拼接为紧凑字符串。 |

## 行为

- `isDarkness` 默认引用全局 `document`；SSR 场景请显式传入 `Document`。
- `stylesToString` 返回的是键名字符串，不是标准 CSS 文本。

## 示例

```tsx | pure
StyleUtils.addClazz(element, 'active');
StyleUtils.addStyle(element, 'display', 'none');
StyleUtils.isDarkness();
```
