---
title: FileUtils
toc: content
group: Utils
---

## Description

Helpers for antd `RcFile` type checks and reading file contents.

## Import

```tsx | pure
import { FileUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Methods

| Method | Signature | Description |
|---|---|---|
| isJpgImage | `isJpgImage(file?: RcFile): boolean` | Returns `true` when the file type is `image/jpeg`. |
| isPngImage | `isPngImage(file?: RcFile): boolean` | Returns `true` when the file type is `image/png`. |
| readAsDataUrl | `readAsDataUrl(file?: RcFile, callback?: (url: string) => void): void` | Reads the file as a data URL and passes it to the callback. |

## Behavior

- `readAsDataUrl` is asynchronous; the callback runs on the `load` event.
- Missing file or callback is a no-op; read errors are not reported.

## Example

```tsx | pure
FileUtils.readAsDataUrl(file, url => {
    console.log(url);
});
```
