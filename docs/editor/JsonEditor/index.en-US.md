---
title: JsonEditor
toc: content
group: Editor
---

## Description

JsonEditor is a JSON code editor based on CodeMirror 6, providing syntax highlighting, line numbers, folding, theme adaptation and localized lint diagnostics.

## Import

```tsx | pure
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';
```

## Example

### Basic usage

<code src="./demo-1.en-US.tsx"></code>

### Usage in ProForm

<code src="./demo-2.en-US.tsx"></code>

## Properties

| Property       | Description                                     | Type                         | Default              |
|----------------|-------------------------------------------------|------------------------------|----------------------|
| clazzPrefix    | The CSS class prefix of the component           | `string`                     | `'abp-json-editor'`  |
| containerClazz | The CSS class name of the container div         | `string`                     | -                    |
| containerStyle | The CSS style of the container div              | `React.CSSProperties`        | -                    |
| defaultValue   | The default value of the editor                 | `string`                     | -                    |
| onChange       | Callback invoked when the value changes         | `(value: string) => void`    | -                    |
| height         | The height of the editor                        | `string \| number`           | `'320px'`            |
| heightBlock    | Whether to match the height of the parent element, overriding `height` | `boolean` | `false` |
| theme          | The theme of the editor                         | `'light' \| 'dark'`          | follows document     |
| locale         | The locale of the component, e.g. `'zh_CN'`     | `string`                     | follows ProConfigProvider |
| localeProps         | The props of locale                                                      | `IntlLocaleProps`                                                             | -                    |

> Note: `value`, `readOnly`, `extensions` and `basicSetup` are inherited directly from [ReactCodeMirrorProps](https://github.com/uiwjs/react-codemirror); see the [CodeMirror documentation](https://codemirror.net/docs/) for details.

## Underlying Editor

`JsonEditor` is built on [@uiw/react-codemirror](https://github.com/uiwjs/react-codemirror), the React wrapper for [CodeMirror 6](https://codemirror.net/), which is already bundled as a dependency of `ant-buddy-pro` — no extra installation is required.

- CodeMirror 6: [https://codemirror.net/](https://codemirror.net/) · Documentation: [https://codemirror.net/docs/](https://codemirror.net/docs/)
- @uiw/react-codemirror: [https://github.com/uiwjs/react-codemirror](https://github.com/uiwjs/react-codemirror) · NPM: [https://www.npmjs.com/package/@uiw/react-codemirror](https://www.npmjs.com/package/@uiw/react-codemirror)

To configure the underlying editor, pass CodeMirror extensions via the `extensions` prop of `JsonEditor`:

```tsx | pure
import { EditorView } from '@codemirror/view';
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';

<JsonEditor extensions={[EditorView.lineWrapping]} />;
```
