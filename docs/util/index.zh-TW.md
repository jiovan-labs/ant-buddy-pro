---
nav:
  title: 工具
  order: 7
title: 工具總覽
toc: false
---

## 工具總覽

`ant-buddy-pro` 的工具類是一組不依賴組件狀態的靜態方法類，用於統一處理資料、React 節點、樣式、檔案以及 Ant Design 執行階段設定，讓元件與頁面重用同一套處理邏輯。

均從套件入口匯出，按需引入即可：

```tsx | pure
import { DatasetUtils, HolderUtils, ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Ant Design 整合

| 工具 | 用途 |
|---|---|
| [ColorUtils](/util/color-utils-tw) | 將 antd Color 實例轉換為 CSS 字串，並提供 ProForm transform 工具 |
| [DatasetUtils](/util/dataset-utils-tw) | 將請求結果轉換為 `ProTable` / `ProDescriptions` 所需的資料結構 |
| [DesignUtils](/util/design-utils-tw) | 設計令牌與主題相關工具 |
| [FieldUtils](/util/field-utils-tw) | 表單欄位相關工具 |
| [HolderUtils](/util/holder-utils-tw) | 初始化靜態方法使用的全域 `holderRender` |
| [IconUtils](/util/icon-utils-tw) | 圖示相關工具 |
| [ModalUtils](/util/modal-utils-tw) | 靜態 Modal 方法的統一封裝，支援前處理並避免上下文警告 |

## React 與 DOM

| 工具 | 用途 |
|---|---|
| [ChildUtils](/util/child-utils-tw) | React children 相關工具 |
| [ElementUtils](/util/element-utils-tw) | HTML 元素相關工具 |
| [NodeUtils](/util/node-utils-tw) | React 節點轉字串及節點內容讀取 |
| [ReactUtils](/util/react-utils-tw) | React 執行階段資訊，例如主版本號 |
| [ParticleUtils](/util/particle-utils-tw) | `tsParticles` 粒子效果相關工具 |
| [TriggerUtils](/util/trigger-utils-tw) | 觸發器相關工具 |

## 資料、屬性與樣式

| 工具 | 用途 |
|---|---|
| [PropUtils](/util/prop-utils-tw) | ProComponents 屬性的省略、轉發與寬度預設解析 |
| [SizeUtils](/util/size-utils-tw) | 尺寸解析 |
| [StyleUtils](/util/style-utils-tw) | 樣式處理 |
| [LocaleUtils](/util/locale-utils-tw) | 語言標識正規化 |

## 檔案與圖片

| 工具 | 用途 |
|---|---|
| [FileUtils](/util/file-utils-tw) | 檔案讀取與處理 |
| [ImageUtils](/util/image-utils-tw) | 圖片處理 |

## 其他

| 工具 | 用途 |
|---|---|
| [ConsoleUtils](/util/console-utils-tw) | 主控台輸出輔助 |
| [PaginationUtils](/util/pagination-utils-tw) | 表格序號與重載輔助 |

## HolderUtils 與靜態方法

`ModalUtils` 會在呼叫靜態 Modal 方法前延遲執行 `HolderUtils.initHolderRender()`。該方法僅在業務方尚未設定 `holderRender` 時，透過 `ConfigProvider.config` 註冊一個透傳函式，藉此避免 antd v6 的 `Static function can not consume context like dynamic theme` 警告，同時不改變靜態呼叫方式。

需要說明的是：靜態 Modal 仍然不會繼承應用樹中的動態主題與 locale。若需要繼承，請改用 `App` 搭配 `useModal` / `useApp`。
