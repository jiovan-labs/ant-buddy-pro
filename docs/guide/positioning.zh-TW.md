---
title: 產品定位
toc: content
group: 指南
order: 2
---

## 定位

Ant Buddy Pro **不是**要替代 Ant Design 或 Pro-Components，而是在它們之上填補企業級開發中那些"不得不寫一遍重複輪子"的細分場景。

| 層次 | 職責 | 代表組件 |
|------|-----|---------|
| 通用層 | 佈局、表格、表單骨架 | [Ant Design](https://ant.design) |
| 頁面層 | ProLayout / ProTable / ProForm | [Pro-Components](https://procomponents.ant.design) |
| **場景層** | **細交互 + 開箱即用** | **Ant Buddy Pro** |

## 核心場景組件

| 組件 | 解決的問題 |
|------|-----------|
| [CronInput](/form/cron-input-tw) | 定時任務表達式可視化編輯（圖形選擇 + 自然語言提示） |
| [MathInput](/form/math-input-tw) | 數學公式錄入框（基於 MathLive，中文菜單、LaTeX 導入） |
| [JsonEditor](/editor-tw/json-editor-tw) | JSON 代碼編輯器（基於 CodeMirror 6，語法高亮、摺疊及本地化的語法校驗提示） |
| [IconSelect](/form/icon-select-tw) | 圖標庫搜索 + 預覽 + 選擇（支援 Ant Design Icon） |
| [TagInput](/form/tag-input-tw) | 標籤式批量輸入（去重、長度限制、關鍵詞警告） |
| [LocaleInput](/form/locale-input-tw) | 含多語言下拉彈層的文本輸入字段 |
| [LocaleTextarea](/form/locale-textarea-tw) | 可切換多種語言輸人的多行文本框 |
| [CollapseForm](/form/collapse-form-tw) | 可折疊展開的表單（適合評論回復場景） |
| [AvatarUpload](/form/avatar-upload-tw) | 顯示頭像並支持上傳和裁切 |
| [MenuTabs](/layout/menu-tabs-tw) | 集成 Menu 選單的 Tab 組件（類似 Pro 設定頁） |
| [NotifyBadge](/field/notify-badge-tw) | 帶下拉彈層的徽標（適合通知和任務列表場景） |
| [RemoteField](/field/remote-field-tw) | 使用遠端數據渲染字段的控件 |
| [DivideSelect](/form/divide-select-tw) | 選項的標籤和值分開顯示的選擇框 |
| [AddonInput](/form/addon-input-tw) | 支持 addonBefore/addonAfter 的文本輸入框，還原早期 Ant Design Input 的 addon 效果 |
| [CaptchaInput](/form/captcha-input-tw) | 提供獲取驗證碼按鈕和輸入驗證碼文本框（支持更豐富的回調和依賴校驗） |
| [ChronoSelect](/form/chrono-select-tw) | 時間單位下拉選擇框（選項來源於 Java ChronoUnit） |
| [CipherStrength](/form/cipher-strength-tw) | 密碼強弱程度顯示條 |
| [StretchInput](/form/stretch-input-tw) | 可動態拉伸的文本框（點擊時展開） |
| [ExactInput](/form/exact-input-tw) | 帶復選框的文本輸入字段，支持精確查詢特性 |
| [MaskInput](/form/mask-input-tw) | 通過正則表達式限制輸入的文本框 |
| [SortableList](/form/sortable-list-tw) | 為 ProFormList 增加拖拽排序能力 |
| [ServerTuple](/form/server-tuple-tw) | 輸入服務器主機和端口的組合框 |
| [ChronoTuple](/form/chrono-tuple-tw) | 定時時長輸入器（數值 + 時間單位選擇，如"3 週"） |

> **設計原則**：每個組件只解決一個具體場景，API 盡量簡單，開箱即用。
> 它們與 Pro-Components 互不衝突 —— ProForm 負責錶單骨架，AntBuddyPro 負責填充骨架中「標準組件不夠用」的那些格子。
