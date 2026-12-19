---
title: ConsoleUtils
toc: content
group: Utils
---

## 说明

构造带前缀的控制台消息，并提供去重的日志工具。

## 导入

```tsx | pure
import { ConsoleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| build | `build(component?: string, message?: string, product?: string): string \| undefined` | 构造带前缀的消息；`message` 为空时返回 `undefined`。 |
| log | `log(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 仅在 `valid` 为 `false` 时输出；`once` 按前缀和消息的哈希去重。 |
| logTimestamp | `logTimestamp(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 与 `log` 相同，但前置时间戳。 |
| note | `note(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 通过 `rcNote` 或 `console.warn` 输出提示；对象会先序列化。 |
| warn | `warn(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 通过 `rcWarning` 或 `console.warn` 输出警告。 |

## 行为

- `log` / `logTimestamp` 使用自定义哈希；`note` / `warn` 依赖 rc 的去重机制。
- 默认产品前缀为 `@jiovan-labs/ant-buddy-pro`。

## 示例

```tsx | pure
ConsoleUtils.log(false, false, 'Demo', { key: 'value' }, 'Data');
ConsoleUtils.warn(true, true, 'Demo', 'Message');
```
