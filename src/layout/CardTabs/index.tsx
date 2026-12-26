/*
 * Copyright (c) 2023 Jiovan Ltd. All rights reserved.
 *
 * Licensed under the MIT License.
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
import { Tabs, theme, type TabsProps } from 'antd';
import { type SizeType } from 'antd/es/config-provider/SizeContext';
import { type TabPlacement as RcTabPlacement } from 'antd/es/tabs';
import { omit } from '@rc-component/util';
import classnames from 'classnames';
import { type PaddingSpaceType } from '@/type/declaration';
import { useFieldStyle } from './styles';


export type TabPlacement = RcTabPlacement | 'top-end' | 'bottom-end';
export type TabsSizeType = SizeType | 'extra-small';
export type PanePresetStyle = PaddingSpaceType | 'padding-x-xxs' | 'padding-x-xs' | 'padding-x-sm' | 'padding-x-md' | 'padding-x-lg' | 'padding-y-xxs' | 'padding-y-xs' | 'padding-y-sm' | 'padding-y-md' | 'padding-y-lg';


export type CardTabsProps = Omit<TabsProps, 'size' | 'tabPlacement'> & {
    /**
     * @description The CSS class prefix of the component
     * @description.zh-CN 组件的 CSS 类名前缀
     * @description.zh-TW 組件的 CSS 類名前綴
     * @default 'abp-card-tabs'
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
     * @description Whether to display the tab border
     * @description.zh-CN 是否显示标签的边框
     * @description.zh-TW 是否顯示標簽的邊框
     * @default true
     */
    tabBorder?: boolean;

    /**
     * @description The placement of the tabs
     * @description.zh-CN 标签的位置
     * @description.zh-TW 標簽的位置
     * @default 'top'
     */
    tabPlacement?: TabPlacement;

    /**
     * @description Whether to display the content border
     * @description.zh-CN 是否显示内容区的边框
     * @description.zh-TW 是否顯示内容區的邊框
     * @default true
     */
    contentBorder?: boolean;

    /**
     * @description Whether to display the ink bar
     * @description.zh-CN 是否显示活跃指示条
     * @description.zh-TW 是否顯示活躍指示條
     * @default true
     */
    inkBar?: boolean;

    /**
     * @description The inset(px) of both ends of the ink bar, capped at 20% of the tab length; one extra `lineWidth` is reserved for the tab border when `tabBorder` is enabled
     * @description.zh-CN 活跃指示条两端的内缩量（px），上限为标签长度的 20%；`tabBorder` 开启时还会额外为标签边框让出 `lineWidth`
     * @description.zh-TW 活躍指示條兩端的內縮量（px），上限為標籤長度的 20%；`tabBorder` 開啟時還會額外為標籤邊框讓出 `lineWidth`
     * @default `0` when `tabBorder` or `contentBorder` is `true` (fused state), otherwise `12`
     */
    inkInset?: number;

    /**
     * @description The size of the tabs
     * @description.zh-CN 标签的大小
     * @description.zh-TW 標簽的大小
     * @default 'middle'
     */
    size?: TabsSizeType;

    /**
     * @description The preset style of the component
     * @description.zh-CN 预设样式
     * @description.zh-TW 預設樣式
     * @default false
     */
    presetStyle?: PanePresetStyle;
};


/**
 * Component for displaying a tabs with card styles
 *
 * @author David Hsing
 */
export const CardTabs: React.FC<CardTabsProps> = (props?: CardTabsProps) => {
    const clazzPrefix = props?.clazzPrefix ?? 'abp-card-tabs';

    // Initialize the default props
    const {
        tabBorder = true,
        tabPlacement = 'top',
        contentBorder = true,
        inkBar = true,
        // 有边框时面板与标签共享边框，指示条要充当接缝，内缩后反而会露出断口；
        // 边框全关时面板是独立圆角框，指示条内缩成标签下划线才不会压住圆角。
        inkInset = (tabBorder || contentBorder) ? 0 : 12,
        size = 'middle',
        presetStyle = false,
    } = props ?? {};

    const { token } = theme.useToken();
    const fieldStyle = useFieldStyle(clazzPrefix);

    // 面板内边距通过 Tabs 的 classNames.content 语义插槽挂载，不再依赖 antd 内部 DOM 层级
    //（v6 起 -tabpane 层被移除，面板元素本身就是 -content）。
    const paneClassName = (presetStyle === false) ? `${clazzPrefix}-pane-preset-false` : (presetStyle ? `${clazzPrefix}-pane-${presetStyle}` : undefined);

    // 用户传入的 classNames 可能是函数形态 ({ props }) => 对象，需先解析再合并 content，
    // 避免函数分支被丢弃；hashId 一并挂到面板上，确保 cssinjs 生成的选择器能匹配。
    const userClassNames = props?.classNames;
    const tabsClassNames: TabsProps['classNames'] = (info) => {
        const resolved = (typeof userClassNames === 'function') ? userClassNames(info) : userClassNames;
        return {
            ...resolved,
            content: classnames(resolved?.content, paneClassName, paneClassName && fieldStyle.hashId),
        };
    };

    const detectTabSize = () => {
        return (size === 'extra-small') ? 'small' : size;
    };

    const detectTabPlacement = () => {
        switch (tabPlacement) {
            case 'top-end':
                return 'top';
            case 'bottom-end':
                return 'bottom';
            default:
                return tabPlacement as TabPlacement;
        }
    };

    // tabBorder 开启时活跃标签自带 lineWidth 边框，指示条满宽时端头会压住这条边框的端部，
    // 因此固定为边框让出 lineWidth，属于布局修正、不暴露为配置项。
    const borderInset = tabBorder ? token.lineWidth : 0;

    // 竖向布局的 tab 只有 30px 左右高，按 12px 内缩会太短，所以内缩量最多取标签长度的 20%：
    // 无边框的水平布局（70px 左右的宽标签）仍按 12px 内缩，竖向布局（30px 高）则上下各缩 6px、保留 18px 的短线。
    const inkBarSize = React.useCallback((origin: number) => {
        const inset = Math.min(inkInset + borderInset, origin * 0.2);
        return Math.max(0, origin - inset * 2);
    }, [inkInset, borderInset]);

    // antd 6 起 indicator.size 支持基于原始宽度回调，据此实现两端等距内缩；
    // 调用方显式指定 size（或使用已废弃的 indicatorSize）时不做干预。
    const customIndicator = props?.indicator;
    const overrideInkBarSize = (inkInset > 0 || borderInset > 0)
        && !(props && 'indicatorSize' in props)
        && customIndicator?.size === undefined;
    const mergedIndicator: TabsProps['indicator'] = overrideInkBarSize ? { ...customIndicator, size: inkBarSize } : customIndicator;

    const restTabsProps = !props ? {} : omit(props, ['className', 'classNames', 'clazzPrefix', 'containerClazz', 'containerStyle', 'tabBorder', 'tabPlacement', 'contentBorder', 'inkBar', 'inkInset', 'presetStyle', 'type', 'size']);

    return (
        <div className={classnames(clazzPrefix, fieldStyle.hashId, `${clazzPrefix}-${size}`, `${clazzPrefix}-${tabPlacement}`, (presetStyle === false ? `${clazzPrefix}-preset-false` : (presetStyle ? `${clazzPrefix}-${presetStyle}` : undefined)), props?.containerClazz)} style={props?.containerStyle}>
            <Tabs
                className={classnames(props?.className, `${clazzPrefix}-tab-border${tabBorder ? '' : '-off'}`, (!contentBorder ? undefined : `${clazzPrefix}-content-border`), (!inkBar ? undefined : `${clazzPrefix}-ink-bar`))}
                classNames={tabsClassNames}
                indicator={mergedIndicator}
                type={props?.type ?? 'card'}
                size={detectTabSize()}
                // @ts-ignore
                tabPlacement={detectTabPlacement()}
                {...restTabsProps}
            />
        </div>
    );
};
