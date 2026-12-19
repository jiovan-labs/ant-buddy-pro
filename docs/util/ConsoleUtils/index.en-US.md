---
title: ConsoleUtils
toc: content
group: Utils
---

## Description

Builds prefixed console messages and provides de-duplicated logging helpers.

## Import

```tsx | pure
import { ConsoleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| build | `build(component?: string, message?: string, product?: string): string \| undefined` | Builds a prefixed message; returns `undefined` when `message` is empty. |
| log | `log(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | Logs only when `valid` is `false`; `once` de-duplicates by a hash of prefix and message. |
| logTimestamp | `logTimestamp(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | Same as `log` but prepends a timestamp. |
| note | `note(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | Writes a note via `rcNote` or `console.warn`. Objects are stringified. |
| warn | `warn(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | Writes a warning via `rcWarning` or `console.warn`. |

## Behavior

- `log` / `logTimestamp` use a custom hash; `note` / `warn` rely on the rc de-duplication mechanism.
- The default product prefix is `@jiovan-labs/ant-buddy-pro`.

## Example

```tsx | pure
ConsoleUtils.log(false, false, 'Demo', { key: 'value' }, 'Data');
ConsoleUtils.warn(true, true, 'Demo', 'Message');
```
