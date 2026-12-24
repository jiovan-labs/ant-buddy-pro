/*
 * Copyright (c) 2025 Jiovan Ltd. All rights reserved.
 *
 * Licensed under the MIT License (the "License")
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 */


import React from 'react';
import { useIntl } from '@ant-design/pro-components';
import { json } from '@codemirror/lang-json';
import { lintGutter } from '@codemirror/lint';
import { EditorView } from '@codemirror/view';
import CodeMirror, { type ReactCodeMirrorProps } from '@uiw/react-codemirror';
import classnames from 'classnames';
import { LocaleUtils } from '@/util/LocaleUtils';
import { StyleUtils } from '@/util/StyleUtils';
import { createJsonLinter, editorPhrases } from './lint';
import { useFieldStyle } from './styles';


export type JsonErrorCategory = 'unexpectedEnd' | 'missingColon' | 'missingComma' | 'propertyName' | 'stringError' | 'unexpectedToken' | 'generic';


export type IntlLocaleProps = Partial<Record<'prefix' | JsonErrorCategory, string>>;


export type JsonEditorProps = {
    /**
     * @description The CSS class name prefix of the component
     * @description.zh-CN 组件的 CSS 类名前缀
     * @description.zh-TW 組件的 CSS 類名前綴
     * @default 'abp-json-editor'
     */
    clazzPrefix?: string;

    /**
     * @description The CSS class name of the container div
     * @description.zh-CN 容器 div 的 CSS 类名
     * @description.zh-TW 容器 div 的 CSS 類名
     */
    containerClazz?: string;

    /**
     * @description The CSS style of the container div
     * @description.zh-CN 容器 div 的 CSS 样式
     * @description.zh-TW 容器 div 的 CSS 樣式
     */
    containerStyle?: React.CSSProperties;

    /**
     * @description The default value of the editor
     * @description.zh-CN 编辑器的默认值
     * @description.zh-TW 編輯器的默認值
     */
    defaultValue?: string;

    /**
     * @description Callback invoked when the editor value changes
     * @description.zh-CN 值更改后的回调函数
     * @description.zh-TW 值更改後的回調函數
     */
    onChange?: (value: string) => void;

    /**
     * @description The height of the editor
     * @description.zh-CN 编辑器的高度
     * @description.zh-TW 編輯器的高度
     * @default '320px'
     */
    height?: string | number;

    /**
     * @description Whether to match the height of parent element or not
     * @description.zh-CN 是否匹配父节点的高度
     * @description.zh-TW 是否匹配父節點的高度
     * @default false
     */
    heightBlock?: boolean;

    /**
     * @description The theme of the editor, follows the document color scheme by default
     * @description.zh-CN 编辑器的主题，默认跟随文档配色
     * @description.zh-TW 編輯器的主題，默認跟隨文件配色
     */
    theme?: 'light' | 'dark';

    /**
     * @description The locale of the component, e.g. 'zh_CN'
     * @description.zh-CN 组件的语言，默认跟随 ProConfigProvider，例如 'zh_CN'
     * @description.zh-TW 組件的語言，默認跟隨 ProConfigProvider，例如 'zh_CN'
     */
    locale?: string;

    /**
     * @description The props of locale
     * @description.zh-CN 多语言属性
     * @description.zh-TW 多語言屬性
     */
    localeProps?: IntlLocaleProps;
} & Pick<ReactCodeMirrorProps, 'value' | 'readOnly' | 'extensions' | 'basicSetup'>;


/**
 * JSON code editor with syntax highlighting, folding and localized lint diagnostics
 *
 * @author David Hsing
 */
export const JsonEditor: React.FC<JsonEditorProps> = (props?: JsonEditorProps) => {
    const clazzPrefix = props?.clazzPrefix ?? 'abp-json-editor';
    const intlType = useIntl();

    // Initialize the default props
    const {
        value,
        defaultValue,
        onChange,
        readOnly = false,
        height = '320px',
        heightBlock = false,
        locale = intlType.locale,
        localeProps,
        extensions: extraExtensions,
        basicSetup: customBasicSetup,
    } = props ?? {};

    const basicSetup = (typeof customBasicSetup === 'boolean') ? customBasicSetup : {
        lineNumbers: true,
        foldGutter: true,
        highlightActiveLine: !readOnly,
        highlightActiveLineGutter: !readOnly,
        autocompletion: !readOnly,
        ...customBasicSetup,
    };

    const languageTag = LocaleUtils.toLanguageTag(locale);
    const fieldStyle = useFieldStyle(clazzPrefix);

    const extensions = React.useMemo(() => [
        json(),
        lintGutter(),
        createJsonLinter(languageTag, localeProps),
        editorPhrases(languageTag),
        EditorView.theme({
            '&': { fontSize: 13 },
            '.cm-scroller': { lineHeight: 1.6 },
            '.cm-gutters': { borderInlineEnd: 'none' },
        }),
        ...(extraExtensions ?? []),
    ], [languageTag, localeProps, extraExtensions]);

    const theme = props?.theme ?? ((typeof document !== 'undefined') && StyleUtils.isDarkness() ? 'dark' : 'light');

    return (
        <div
            className={classnames(clazzPrefix, fieldStyle.hashId, (!heightBlock ? undefined : `${clazzPrefix}-height-block`), props?.containerClazz)}
            style={props?.containerStyle}
        >
            <CodeMirror
                value={value ?? defaultValue ?? ''}
                height={heightBlock ? undefined : (typeof height === 'number' ? `${height}px` : height)}
                basicSetup={basicSetup}
                readOnly={readOnly}
                editable={!readOnly}
                extensions={extensions}
                theme={theme}
                onChange={(nextValue) => onChange?.(nextValue)}
            />
        </div>
    );
};
