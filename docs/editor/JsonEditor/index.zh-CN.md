---
title: JsonEditor
toc: content
group: 编辑器
---

## 组件说明

JsonEditor 是基于 CodeMirror 6 的 JSON 代码编辑器，提供语法高亮、行号、折叠、主题自适应及本地化的语法校验提示。

## 导入组件

```tsx | pure
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';
```

## 使用示例

### 基础用法

<code src="./demo-1.zh-CN.tsx"></code>

### 在 ProForm 中使用

<code src="./demo-2.zh-CN.tsx"></code>

## 组件属性

| 属性           | 描述                              | 类型                      | 默认值               |
|----------------|-----------------------------------|---------------------------|----------------------|
| clazzPrefix    | 组件的 CSS 类名前缀               | `string`                  | `'abp-json-editor'`  |
| containerClazz | 容器 div 的 CSS 类名              | `string`                  | -                    |
| containerStyle | 容器 div 的 CSS 样式              | `React.CSSProperties`     | -                    |
| defaultValue   | 编辑器的默认值                    | `string`                  | -                    |
| onChange       | 值更改后的回调函数                | `(value: string) => void` | -                    |
| height         | 编辑器的高度                      | `string \| number`        | `'320px'`            |
| heightBlock    | 是否匹配父节点的高度，为 `true` 时忽略 `height` | `boolean` | `false` |
| theme          | 编辑器的主题                      | `'light' \| 'dark'`       | 跟随文档配色         |
| locale         | 组件的语言，例如 `'zh_CN'`        | `string`                  | 跟随 ProConfigProvider |
| localeProps         | 多语言属性                                  | `IntlLocaleProps`                                                             | -                    |

> 注：`value`、`readOnly`、`extensions` 和 `basicSetup` 直接继承自 [ReactCodeMirrorProps](https://github.com/uiwjs/react-codemirror)，详见 [CodeMirror 文档](https://codemirror.net/docs/)。

## 底层编辑器

`JsonEditor` 基于 [@uiw/react-codemirror](https://github.com/uiwjs/react-codemirror) 实现，它是 [CodeMirror 6](https://codemirror.net/) 的 React 封装，已作为 `ant-buddy-pro` 的依赖一并安装，无需额外安装。

- CodeMirror 6 官网：[https://codemirror.net/](https://codemirror.net/)，文档：[https://codemirror.net/docs/](https://codemirror.net/docs/)
- @uiw/react-codemirror：[https://github.com/uiwjs/react-codemirror](https://github.com/uiwjs/react-codemirror)，NPM：[https://www.npmjs.com/package/@uiw/react-codemirror](https://www.npmjs.com/package/@uiw/react-codemirror)

如需自定义编辑器配置，可通过 `JsonEditor` 的 `extensions` 属性传入 CodeMirror 扩展：

```tsx | pure
import { EditorView } from '@codemirror/view';
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';

<JsonEditor extensions={[EditorView.lineWrapping]} />;
```
