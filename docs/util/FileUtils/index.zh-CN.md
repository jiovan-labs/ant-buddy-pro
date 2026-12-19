---
title: FileUtils
toc: content
group: Utils
---

## 说明

用于判断 antd `RcFile` 类型并读取文件内容。

## 导入

```tsx | pure
import { FileUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| isJpgImage | `isJpgImage(file?: RcFile): boolean` | 文件类型为 `image/jpeg` 时返回 `true`。 |
| isPngImage | `isPngImage(file?: RcFile): boolean` | 文件类型为 `image/png` 时返回 `true`。 |
| readAsDataUrl | `readAsDataUrl(file?: RcFile, callback?: (url: string) => void): void` | 以 Data URL 读取文件并传给回调。 |

## 行为

- `readAsDataUrl` 是异步的，回调在 `load` 时触发。
- 缺少 file 或 callback 时静默返回；读取失败不会通知。

## 示例

```tsx | pure
FileUtils.readAsDataUrl(file, url => {
    console.log(url);
});
```
