/*
 * Copyright (c) 2023 Jiovan Ltd. All rights reserved.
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
import { Form, Input, Space, theme, type InputProps, type InputRef } from 'antd';
import { ProForm, FormListContext, type ProFormFieldItemProps } from '@ant-design/pro-components';
import { EditOrReadOnlyContext } from '@ant-design/pro-components/es/form/BaseForm/EditOrReadOnlyContext.js';
import { ObjectUtils, StringUtils } from '@jiovan-labs/ts-lang-utils';
import { omit } from '@rc-component/util';
import classnames from 'classnames';
import { PropUtils } from '@/util/PropUtils';
import { useFieldStyle } from './styles';


export type AddonInputProps = Omit<ProFormFieldItemProps<InputProps, InputRef>, 'children' | 'addonBefore' | 'addonAfter'> & {
    /**
     * @description The CSS class prefix of the component
     * @description.zh-CN 组件的 CSS 类名前缀
     * @description.zh-TW 組件的 CSS 類名前綴
     * @default 'abp-addon-input'
     */
    clazzPrefix?: string;

    /**
     * @description The content before the input field
     * @description.zh-CN 输入框前的内容
     * @description.zh-TW 輸入框前的內容
     */
    addonBefore?: React.ReactNode | (() => React.ReactNode | undefined);

    /**
     * @description The content after the input field
     * @description.zh-CN 输入框后的内容
     * @description.zh-TW 輸入框後的內容
     */
    addonAfter?: React.ReactNode | (() => React.ReactNode | undefined);

    /**
     * @description The cursor before the input field
     * @description.zh-CN 输入框前的内容的鼠标指针
     * @description.zh-TW 輸入框前的內容的鼠標指針
     * @default 'default'
     */
    cursorBefore?: string;

    /**
     * @description The cursor after the input field
     * @description.zh-CN 输入框后的内容的鼠标指针
     * @description.zh-TW 輸入框後的內容的鼠標指針
     * @default 'default'
     */
    cursorAfter?: string;

    /**
     * @description The padding of the addon before
     * @description.zh-CN 输入框前的内容间距
     * @description.zh-TW 輸入框前的內容間距
     * @default 11
     */
    paddingBefore?: number;

    /**
     * @description The padding of the addon after
     * @description.zh-CN 输入框后的内容间距
     * @description.zh-TW 輸入框後的內容間距
     * @default 11
     */
    paddingAfter?: number;

    /**
     * @description Whether to match the width of parent element or not
     * @description.zh-CN 是否匹配父节点的宽度
     * @description.zh-TW 是否匹配父節點的寬度
     */
    widthBlock?: boolean;

    /**
     * @description Whether to use ProFormField instead of Antd
     * @description.zh-CN 是否使用 ProFormField 控件
     * @description.zh-TW 是否使用 ProFormField 控件
     * @default true
     */
    proField?: boolean;
};


/**
 * antd 的 InputProps 把 addonBefore/addonAfter 标记为废弃（deprecated），直接读写会报 TS6385 提示。
 * 本组件仍需兼容写在 fieldProps 里的旧写法，故用这个本地类型读取，避开废弃符号。
 */
export type FieldAddonNodes = {
    addonBefore?: React.ReactNode | (() => React.ReactNode | undefined);
    addonAfter?: React.ReactNode | (() => React.ReactNode | undefined);
};


/**
 * Component for displaying a text input box with addon before/after which aiming to action like the early version of Input
 *
 * @author David Hsing
 */
export const AddonInput: React.FC<AddonInputProps> = (props?: AddonInputProps) => {
    const form = Form.useFormInstance();
    const formListContext = React.useContext(FormListContext);
    const editContext = React.useContext(EditOrReadOnlyContext);
    const clazzPrefix = props?.clazzPrefix ?? 'abp-addon-input';

    // 与 Ant Design 自身的 addon 对齐：Input 的 paddingInline 组件 token 取自 paddingSM - lineWidth（默认 12 - 1 = 11），
    // 而 Space.Addon 用的是 paddingSM（默认 12），这里按同一公式推算，主题或 antd 升级后仍能保持一致。
    const { token } = theme.useToken();
    const addonPadding = token.paddingSM - token.lineWidth;

    // Initialize the default props
    const {
        cursorBefore = 'default',
        cursorAfter = 'default',
        paddingBefore = addonPadding,
        paddingAfter = addonPadding,
        widthBlock = true,
        proField = true,
    } = props ?? {};

    const fieldStyle = useFieldStyle(clazzPrefix);
    const compositionRef = React.useRef<boolean>(false);
    // convertValue 防重复转换的类型缓存，策略与 ProComponents FormItem 保持一致
    const convertValueTypeRef = React.useRef<{ source: string; target: string } | undefined>(undefined);
    // 本地输入值：变更时先同步写入，避免表单订阅晚一拍时用旧值回写受控 input，导致光标跳到末尾
    const [inputValue, setInputValue] = React.useState<string | undefined>(undefined);
    const webkitBrowser = navigator.userAgent.indexOf('WebKit') !== -1;

    // Antd 6 仍支持 Input 的 addonBefore/addonAfter，只是标记为废弃。若这两个键留在 fieldProps 里，
    // 会同时被本组件的 Space.Addon 和 Input 内置的 addon 各渲染一次（ProTable 场景下表现为两个 +）；
    // 因此统一由 Space.Compact 接管：顶层 props 优先，其次回落到 fieldProps，并解析函数形态。
    const resolveAddon = (node?: FieldAddonNodes['addonBefore']) => (typeof node === 'function') ? node() : node;
    const fieldAddonNodes: FieldAddonNodes | undefined = props?.fieldProps;
    const addonBeforeDom = resolveAddon(props?.addonBefore ?? fieldAddonNodes?.addonBefore);
    const addonAfterDom = resolveAddon(props?.addonAfter ?? fieldAddonNodes?.addonAfter);
    const addonBeforeStyle = {
        cursor: cursorBefore,
        paddingInline: paddingBefore,
    };
    const addonAfterStyle = {
        cursor: cursorAfter,
        paddingInline: paddingAfter,
    };

    const simpleName = props?.name ?? props?.fieldProps?.name;
    const fieldName = !simpleName ? undefined : (formListContext?.listName ? [...formListContext.listName, simpleName] : simpleName);
    // 注意：useWatch 必须无条件调用（hooks 数量恒定），未绑定表单时使用内部实例与占位字段名，其返回值被忽略
    const [fallbackForm] = Form.useForm();
    const formStore = form ?? fallbackForm;
    const watchedValue = Form.useWatch(fieldName ?? '__abp_watch_placeholder__', formStore);
    // useWatch 只负责触发重渲染；值直接读 store，避免订阅值晚一拍时先用旧值回写受控 input，导致光标跳到末尾
    const rawFieldValue = !simpleName ? props?.fieldProps?.value : (fieldName ? formStore.getFieldValue(fieldName) : watchedValue);
    // AddonInput 直接读取 store 渲染 Input，绕过了 ProForm.Item 的 getValueProps，
    // 因此这里手动执行 convertValue（存储值 -> 显示值），并复用 ProComponents 的类型防重复策略，
    // 避免用户输入回写显示域的值后被二次转换。
    const convertValue = props?.convertValue;
    let fieldValue = rawFieldValue;
    if (convertValue) {
        const valueType = ObjectUtils.getTypeof(rawFieldValue);
        const cachedTypes = convertValueTypeRef.current;
        const shouldReuseComponentValue = !!cachedTypes && cachedTypes.source !== cachedTypes.target && valueType === cachedTypes.target;
        if (!shouldReuseComponentValue) {
            fieldValue = convertValue(rawFieldValue, fieldName ?? simpleName ?? '', formStore.getFieldsValue(true)) ?? rawFieldValue;
            convertValueTypeRef.current = { source: valueType, target: ObjectUtils.getTypeof(fieldValue) };
        }
    }
    React.useEffect(() => {
        if (!simpleName || inputValue === undefined || compositionRef.current) {
            return;
        }
        // 表单值已追上本次输入（或已被外部改写）后释放本地覆盖，恢复以表单为唯一数据源
        if (watchedValue !== undefined || formStore.getFieldValue(fieldName) === inputValue) {
            setInputValue(undefined);
        }
    }, [inputValue, watchedValue, simpleName, fieldName, formStore]);
    const inputWidth = !widthBlock ? undefined : (PropUtils.calculateWidth(props?.width ?? (typeof props?.fieldProps?.style?.width === 'string' ? props.fieldProps.style.width : undefined)));

    const entryReadMode = editContext.mode === 'read' || props?.proFieldProps?.mode === 'read';
    const entryReadonly = props?.fieldProps?.readOnly || props?.proFieldProps?.readonly;
    const entryDisabled = props?.disabled || props?.fieldProps?.disabled;
    const entryImmutable = entryReadMode || entryReadonly || entryDisabled;
    const proFieldClazz = !proField ? undefined : `${clazzPrefix}-pro-field`;
    const widthBlockClazz = !widthBlock ? undefined : `${clazzPrefix}-width-block`;
    const entryReadModeClazz = !entryReadMode ? undefined : `${clazzPrefix}-read-mode`;
    const entryImmutableClazz = !entryImmutable ? undefined : `${clazzPrefix}-immutable`;
    const omitFieldProps = !props?.fieldProps ? {} : omit(props?.fieldProps, ['className', 'name', 'id', 'placeholder', 'allowClear', 'readOnly', 'disabled', 'value', 'onChange', 'onCompositionStart', 'onCompositionEnd', 'addonBefore', 'addonAfter']);

    // IME 组合输入期间不写回表单，避免中文拼音的中间态覆盖输入框导致无法正常上屏
    const setFieldValue = (value: string) => {
        if (simpleName) {
            form?.setFieldValue(simpleName, value);
        }
    };

    const handleChange = (event: any) => {
        if (compositionRef.current) {
            // IME 组合期间用本地 state 承接输入，避免受控 value 回灌覆盖拼音
            setInputValue(event.target.value);
            return;
        }
        // 先用本地 state 承接本次输入，保证同一次事件提交时 value 已是新值；
        // 否则表单订阅晚一拍，React 会先按旧 value 回写受控 input，光标被挤到末尾
        setInputValue(event.target.value);
        setFieldValue(event.target.value);
        props?.fieldProps?.onChange?.(event);
    };

    const handleCompositionStart = (event: React.CompositionEvent<HTMLInputElement>) => {
        compositionRef.current = true;
        props?.fieldProps?.onCompositionStart?.(event);
    };

    const handleCompositionEnd = (event: React.CompositionEvent<HTMLInputElement>) => {
        compositionRef.current = false;
        props?.fieldProps?.onCompositionEnd?.(event);
        const finalValue = event.currentTarget.value;
        // 保留最终值，待表单追上后再释放；直接清空会让受控 input 先回写旧值，光标跳到末尾
        setInputValue(finalValue);
        // WebKit（Chrome）的 compositionEnd 晚于最后一次 onChange，需补写最终值
        if (webkitBrowser) {
            setFieldValue(finalValue);
        }
    };

    if (proField) {
        const restProps = !props ? {} : omit(props, ['className', 'name', 'allowClear', 'fieldProps', 'proFieldProps', 'clazzPrefix', 'addonBefore', 'addonAfter', 'cursorBefore', 'cursorAfter', 'paddingBefore', 'paddingAfter', 'widthBlock', 'proField']);
        return (
            <div className={classnames(clazzPrefix, fieldStyle.hashId, proFieldClazz, widthBlockClazz, entryReadModeClazz, entryImmutableClazz)}>
                <ProForm.Item name={simpleName} {...restProps}>
                    <Space.Compact className={`${clazzPrefix}-space`} style={{ width: '100%' }}>
                        {!!addonBeforeDom && (
                            <Space.Addon className={`${clazzPrefix}-compact-before`} style={addonBeforeStyle}>
                                {addonBeforeDom}
                            </Space.Addon>
                        )}
                        <Input
                            className={classnames (`${clazzPrefix}-input`, props?.fieldProps?.className)}
                            placeholder={StringUtils.join(props?.placeholder) ?? props?.fieldProps?.placeholder}
                            name={simpleName}
                            value={inputValue ?? (entryReadMode ? (fieldValue || props?.proFieldProps?.emptyText || '-') :fieldValue)}
                            allowClear={!entryImmutable && props?.allowClear !== false && props?.fieldProps?.allowClear !== false}
                            readOnly={entryReadMode || entryReadonly}
                            disabled={entryDisabled}
                            style={!inputWidth ? undefined : { width: inputWidth }}
                            onChange={handleChange}
                            onCompositionStart={handleCompositionStart}
                            onCompositionEnd={handleCompositionEnd}
                            {...omitFieldProps}
                        />
                        {!!addonAfterDom && (
                            <Space.Addon className={`${clazzPrefix}-compact-after`} style={addonAfterStyle}>
                                {addonAfterDom}
                            </Space.Addon>
                        )}
                    </Space.Compact>
                </ProForm.Item>
            </div>
        );
    } else {
        return (
            <div className={classnames(clazzPrefix, fieldStyle.hashId, proFieldClazz, widthBlockClazz, entryReadModeClazz, entryImmutableClazz, props?.className ?? props?.fieldProps?.className)}>
                <Space.Compact className={`${clazzPrefix}-space`} style={{ width: '100%' }}>
                    {!!addonBeforeDom && (
                        <Space.Addon className={`${clazzPrefix}-compact-before`} style={addonBeforeStyle}>
                            {addonBeforeDom}
                        </Space.Addon>
                    )}
                    <Input
                        className={classnames (`${clazzPrefix}-input`, props?.fieldProps?.className)}
                        name={simpleName}
                        placeholder={StringUtils.join(props?.placeholder) ?? props?.fieldProps?.placeholder}
                        value={inputValue ?? (entryReadMode ? (fieldValue || props?.proFieldProps?.emptyText || '-') :fieldValue)}
                        readOnly={entryReadMode || entryReadonly}
                        disabled={entryDisabled}
                        style={!inputWidth ? undefined : { width: inputWidth }}
                        onChange={handleChange}
                        onCompositionStart={handleCompositionStart}
                        onCompositionEnd={handleCompositionEnd}
                        {...omitFieldProps}
                    />
                    {!!addonAfterDom && (
                        <Space.Addon className={`${clazzPrefix}-compact-after`} style={addonAfterStyle}>
                            {addonAfterDom}
                        </Space.Addon>
                    )}
                </Space.Compact>
            </div>
        );
    }
};
