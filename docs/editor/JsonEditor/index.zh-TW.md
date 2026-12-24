---
title: JsonEditor
toc: content
group: 編輯器
---

## 組件說明

JsonEditor 是基於 CodeMirror 6 的 JSON 代碼編輯器，提供語法高亮、行號、摺疊、主題自適應及本地化的語法校驗提示。

## 導入組件

```tsx | pure
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';
```

## 使用示例

### 基礎用法

<code src="./demo-1.zh-TW.tsx"></code>

### 在 ProForm 中使用

<code src="./demo-2.zh-TW.tsx"></code>

## 組件屬性

| 屬性           | 描述                              | 類型                      | 默認值               |
|----------------|-----------------------------------|---------------------------|----------------------|
| clazzPrefix    | 組件的 CSS 類名前綴               | `string`                  | `'abp-json-editor'`  |
| containerClazz | 容器 div 的 CSS 類名              | `string`                  | -                    |
| containerStyle | 容器 div 的 CSS 樣式              | `React.CSSProperties`     | -                    |
| defaultValue   | 編輯器的默認值                    | `string`                  | -                    |
| onChange       | 值更改後的回調函數                | `(value: string) => void` | -                    |
| height         | 編輯器的高度                      | `string \| number`        | `'320px'`            |
| heightBlock    | 是否匹配父節點的高度，為 `true` 時忽略 `height` | `boolean` | `false` |
| theme          | 編輯器的主題                      | `'light' \| 'dark'`       | 跟隨文件配色         |
| locale         | 組件的語言，例如 `'zh_CN'`        | `string`                  | 跟隨 ProConfigProvider |
| localeProps         | 多語言屬性                                  | `IntlLocaleProps`                                                             | -                    |

> 註：`value`、`readOnly`、`extensions` 和 `basicSetup` 直接繼承自 [ReactCodeMirrorProps](https://github.com/uiwjs/react-codemirror)，詳見 [CodeMirror 文檔](https://codemirror.net/docs/)。

## 底層編輯器

`JsonEditor` 基於 [@uiw/react-codemirror](https://github.com/uiwjs/react-codemirror) 實現，它是 [CodeMirror 6](https://codemirror.net/) 的 React 封裝，已作為 `ant-buddy-pro` 的依賴一並安裝，無需額外安裝。

- CodeMirror 6 官網：[https://codemirror.net/](https://codemirror.net/)，文檔：[https://codemirror.net/docs/](https://codemirror.net/docs/)
- @uiw/react-codemirror：[https://github.com/uiwjs/react-codemirror](https://github.com/uiwjs/react-codemirror)，NPM：[https://www.npmjs.com/package/@uiw/react-codemirror](https://www.npmjs.com/package/@uiw/react-codemirror)

如需自定義編輯器配置，可透過 `JsonEditor` 的 `extensions` 屬性傳入 CodeMirror 擴充：

```tsx | pure
import { EditorView } from '@codemirror/view';
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';

<JsonEditor extensions={[EditorView.lineWrapping]} />;
```
