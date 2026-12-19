---
title: FileUtils
toc: content
group: Utils
---

## 說明

用於判斷 antd `RcFile` 類型並讀取檔案內容。

## 匯入

```tsx | pure
import { FileUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| isJpgImage | `isJpgImage(file?: RcFile): boolean` | 檔案類型為 `image/jpeg` 時回傳 `true`。 |
| isPngImage | `isPngImage(file?: RcFile): boolean` | 檔案類型為 `image/png` 時回傳 `true`。 |
| readAsDataUrl | `readAsDataUrl(file?: RcFile, callback?: (url: string) => void): void` | 以 Data URL 讀取檔案並傳給回呼。 |

## 行為

- `readAsDataUrl` 為非同步，回呼在 `load` 時觸發。
- 缺少 file 或 callback 時靜默回傳；讀取失敗不會通知。

## 範例

```tsx | pure
FileUtils.readAsDataUrl(file, url => {
    console.log(url);
});
```
