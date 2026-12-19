---
title: ModalUtils
toc: content
group: Utils
---

## 說明

對 antd 靜態 Modal 方法的封裝，支援前處理並避免上下文警告。

## 匯入

```tsx | pure
import { ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| confirm | `confirm(props?: ModalFuncProps, preprocess?: boolean): void` | 呼叫 `Modal.confirm`，可選套用 `withConfirm`。 |
| info | `info(props?: ModalFuncProps, preprocess?: boolean): void` | 呼叫 `Modal.info`，可選套用 `withInfo`。 |
| warn | `warn(props?: ModalFuncProps, preprocess?: boolean): void` | 呼叫 `Modal.warning`，可選套用 `withWarn`。 |
| success | `success(props?: ModalFuncProps, preprocess?: boolean): void` | 呼叫 `Modal.success`，可選套用 `withSuccess`。 |
| error | `error(props?: ModalFuncProps, preprocess?: boolean): void` | 呼叫 `Modal.error`，可選套用 `withError`。 |

## 行為

- 每個方法在開啟彈窗前都會延遲執行 `HolderUtils.initHolderRender()`。
- 與 antd 原生方法不同，這裡回傳 `void`，沒有 `destroy` / `update` 控制代碼。
- `preprocess` 會補上標準圖示與類型；省略時原樣透傳。

## 範例

```tsx | pure
ModalUtils.confirm({
    title: '確認刪除？',
    okType: 'danger',
    onOk: async () => doDelete(),
}, true);
```
