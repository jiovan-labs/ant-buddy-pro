---
title: ConsoleUtils
toc: content
group: Utils
---

## 說明

建構帶前綴的主控台訊息，並提供去重的日誌工具。

## 匯入

```tsx | pure
import { ConsoleUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| build | `build(component?: string, message?: string, product?: string): string \| undefined` | 建構帶前綴的訊息；`message` 為空時回傳 `undefined`。 |
| log | `log(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 僅在 `valid` 為 `false` 時輸出；`once` 按前綴與訊息的雜湊去重。 |
| logTimestamp | `logTimestamp(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 與 `log` 相同，但前置時間戳記。 |
| note | `note(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 透過 `rcNote` 或 `console.warn` 輸出提示；物件會先序列化。 |
| warn | `warn(valid: boolean, once: boolean, component?: string, message?: any, explain?: string, product?: string): void` | 透過 `rcWarning` 或 `console.warn` 輸出警告。 |

## 行為

- `log` / `logTimestamp` 使用自訂雜湊；`note` / `warn` 依賴 rc 的去重機制。
- 預設產品前綴為 `@jiovan-labs/ant-buddy-pro`。

## 範例

```tsx | pure
ConsoleUtils.log(false, false, 'Demo', { key: 'value' }, 'Data');
ConsoleUtils.warn(true, true, 'Demo', 'Message');
```
