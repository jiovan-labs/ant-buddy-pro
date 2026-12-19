---
title: HolderUtils
toc: content
group: Utils
---

## 說明

初始化靜態方法使用的 antd 全域 holder。

## 匯入

```tsx | pure
import { HolderUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 簽名 | 說明 |
|---|---|---|
| initHolderRender | `initHolderRender(): void` | 在尚無 `holderRender` 時，透過 `ConfigProvider.config` 註冊透傳函式。 |

## 行為

- 冪等：不會覆蓋已有的 `holderRender`。
- 會修改 antd 全域設定；`ModalUtils` 會在靜態 Modal 呼叫前延遲執行。
- 靜態 Modal 仍然不會繼承應用樹中的動態主題與 locale。

## 範例

```tsx | pure
HolderUtils.initHolderRender();
// ModalUtils 也會在 Modal.confirm / info / warn / success / error 前自動呼叫
```
