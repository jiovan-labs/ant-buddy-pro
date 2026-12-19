---
title: ReactUtils
toc: content
group: Utils
---

## 说明

提供 React 自身的运行时信息。

## 导入

```tsx | pure
import { ReactUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| getMajorVersion | `getMajorVersion(): number` | 返回 React 主版本号，例如 `18` 或 `19`。 |

## 行为

- 适合用于依赖 React 19 特性的分支逻辑。

## 示例

```tsx | pure
if (ReactUtils.getMajorVersion() >= 19) {
    // React 19 branch
}
```
