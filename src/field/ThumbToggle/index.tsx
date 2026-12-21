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
import { type BadgeProps, type CheckboxProps, type TooltipProps } from 'antd';
import { LikeOutlined, LikeFilled, DislikeOutlined, DislikeFilled, StarOutlined, StarFilled } from '@ant-design/icons';
import { useIntl } from '@ant-design/pro-components';
import classnames from 'classnames';
import { type AxisOrientationType } from '@/type/declaration';
import { CountField, type CountFieldRef } from '@/field/CountField';
import { ConsoleUtils } from '@/util/ConsoleUtils';
import { intlLocales } from './locales';
import { useFieldStyle } from './styles';


export type ThumbActionType = 'like' | 'dislike' | 'favorite';


export type ThumbToggleRef = CountFieldRef & {
    isCheckable: () => boolean,
    isChecked: () => boolean;
    getCount: () => number;
    setCheckable: (checkable: boolean) => void;
    setChecked: (checked: boolean) => void;
    setCount: (count: number) => void;
    increaseCount: ()=> void;
    decreaseCount: ()=> void;
    toggleChecked: () => Promise<void>;
};


export type IntlLocaleProps = {
    /**
     * @description Like
     * @description.zh-CN 喜欢
     * @description.zh-TW 喜歡
     */
    like?: React.ReactNode;

    /**
     * @description Dislike
     * @description.zh-CN 不喜欢
     * @description.zh-TW 不喜歡
     */
    dislike?: React.ReactNode;

    /**
     * @description Favorite
     * @description.zh-CN 收藏
     * @description.zh-TW 收藏
     */
    favorite?: React.ReactNode;
};


export type ThumbToggleProps = Pick<CheckboxProps, 'checked' | 'defaultChecked'> & {
    /**
     * @description The CSS class prefix of the component
     * @description.zh-CN 组件的 CSS 类名前缀
     * @description.zh-TW 組件的 CSS 類名前綴
     * @default 'abp-thumb-toggle'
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
     * @description The action type
     * @description.zh-CN 动作类型
     * @description.zh-TW 動作類型
     */
    actionType?: ThumbActionType;

    /**
     * @description Whether can checked the icon or not
     * @description.zh-CN 是否可选中图标
     * @description.zh-TW 是否可選中圖標
     * @default false
     */
    checkable?: boolean;

    /**
     * @description The CSS class name of the icon when checked
     * @description.zh-CN 图标选中时的 CSS 类名
     * @description.zh-TW 圖標選中時的 CSS 類名
     */
    checkedClazz?: string;

    /**
     * @description The CSS style of the icon when checked
     * @description.zh-CN 图标选中时的 CSS 样式
     * @description.zh-TW 圖標選中時的 CSS 樣式
     */
    checkedStyle?: React.CSSProperties;

    /**
     * @description The CSS class name of the icon when unchecked
     * @description.zh-CN 图标未选中时的 CSS 类名
     * @description.zh-TW 圖標未選中時的 CSS 類名
     */
    uncheckedClazz?: string;

    /**
     * @description The CSS style of the icon when unchecked
     * @description.zh-CN 图标未选中时的 CSS 样式
     * @description.zh-TW 圖標未選中時的 CSS 樣式
     */
    uncheckedStyle?: React.CSSProperties;

    /**
     * @description The thumbs count
     * @description.zh-CN 计数
     * @description.zh-TW 計數
     * @default 0
     */
    count?: number;

    /**
     * @description The props of count
     * @description.zh-CN 计数的属性
     * @description.zh-TW 計數的屬性
     */
    countProps?: Omit<BadgeProps, 'color' | 'count' | 'dot' | 'showZero' | 'size' | 'status' | 'text'>;

    /**
     * @description The layout of the icon and the field
     * @description.zh-CN 图标和内容的布局样式
     * @description.zh-TW 圖標和內容的布局樣式
     * @default 'horizontal'
     */
    layout?: AxisOrientationType;

    /**
     * @description Whether to show the count or not
     * @description.zh-CN 是否显示计数
     * @description.zh-TW 是否顯示計數
     * @default true
     */
    showCount?: boolean;

    /**
     * @description Whether to use Tooltip
     * @description.zh-CN 是否使用 Tooltip
     * @description.zh-TW 是否使用 Tooltip
     */
    tooltipCtrl?: boolean;

    /**
     * @description The props of Antd Tooltip
     * @description.zh-CN Tooltip 属性
     * @description.zh-TW Tooltip 屬性
     */
    tooltipProps?: Omit<TooltipProps, 'title'>;

    /**
     * @description The callback function when the checked state or count changed
     * @description.zh-CN 选中状态或计数更改后的回调函数
     * @description.zh-TW 選中狀態或計數更改後的回調函數
     */
    onChange?: (checked?: boolean, count?: number) => void;

    /**
     * @description The trigger function for updating the count
     * @description.zh-CN 计数的触发更新函数
     * @description.zh-TW 計數的觸發更新函數
     */
    onToggle?: (checked?: boolean, count?: number) => boolean | number | void | Promise<boolean | number | void>;

    /**
     * @description The locale of the component, e.g. 'en_US'
     * @description.zh-CN 组件的语言, e.g. 'zh_CN'
     * @description.zh-TW 組件的語言, e.g. 'zh_TW'
     */
    locale?: string;

    /**
     * @description The props of locale
     * @description.zh-CN 多语言属性
     * @description.zh-TW 多語言屬性
     */
    localeProps?: IntlLocaleProps;
} & Pick<BadgeProps, 'showZero'>;


/**
 * Component for displaying a thumb with toggle capability
 *
 * @author David Hsing
 */
export const ThumbToggle: React.ForwardRefExoticComponent<ThumbToggleProps & React.RefAttributes<ThumbToggleRef>> = React.forwardRef((props?: ThumbToggleProps, ref?: any) => {
    ThumbToggle.displayName = 'ThumbToggle';

    const clazzPrefix = props?.clazzPrefix ?? 'abp-thumb-toggle';
    const intlType = useIntl();

    // Initialize the default props
    const {
        actionType = 'like',
        count = 0,
        layout = 'horizontal',
        showCount = true,
        showZero = true,
        locale = intlType.locale,
    } = props ?? {};

    ConsoleUtils.warn(count >= 0, true, 'ThumbToggle', `Prop 'count' must be equal or greater than 0`);

    const countFieldRef = React.useRef<CountFieldRef>(null);
    const [checkable, setCheckable] = React.useState<boolean>(Boolean(props?.checkable ?? false));
    const [checked, setChecked] = React.useState<boolean>(Boolean(props?.checked ?? props?.defaultChecked ?? false));
    const pendingRef = React.useRef<boolean>(false);
    const prevCountRef = React.useRef<number | undefined>(props?.count);
    const fieldStyle = useFieldStyle(clazzPrefix);

    // 同步受控属性：父组件异步加载数据后，内部状态需要跟随更新，否则图标状态会与数据不一致
    React.useEffect(() => {
        if (props?.checkable === undefined) {
            return;
        }
        setCheckable(Boolean(props.checkable));
    }, [props?.checkable]);

    React.useEffect(() => {
        if (props?.checked === undefined) {
            return;
        }
        setChecked(Boolean(props.checked));
    }, [props?.checked]);

    // 同步受控计数：仅在 count 属性发生真实变化时覆盖内部计数
    React.useEffect(() => {
        if (!props || props.count === undefined || prevCountRef.current === props.count) {
            prevCountRef.current = props?.count;
            return;
        }
        prevCountRef.current = props.count;
        countFieldRef.current?.setCount(props.count);
    }, [props?.count]);

    const handleToggle = async (): Promise<void> => {
        // 防止快速连点导致的并发提交与状态错乱
        if (pendingRef.current) {
            return;
        }
        pendingRef.current = true;
        try {
            const prevChecked = checked;
            const prevCount = countFieldRef.current?.getCount() ?? 0;
            let nextCount = prevCount;
            let submitted = true;
            if (props?.onToggle) {
                try {
                    const value = await props.onToggle(prevChecked, prevCount);
                    if (typeof value === 'number') {
                        nextCount = Math.max(0, value);
                        countFieldRef.current?.setCount(nextCount);
                    } else if (value === true) {
                        nextCount = Math.max(0, prevChecked ? prevCount - 1 : prevCount + 1);
                        countFieldRef.current?.setCount(nextCount);
                    } else if (value === false) {
                        // 业务侧返回 false 表示提交失败，此时不应翻转选中状态与计数
                        submitted = false;
                    }
                } catch {
                    submitted = false;
                }
            } else {
                nextCount = Math.max(0, prevChecked ? prevCount - 1 : prevCount + 1);
                countFieldRef.current?.setCount(nextCount);
            }
            if (!submitted) {
                return;
            }
            const nextChecked = !prevChecked;
            setChecked(nextChecked);
            // 显式通知，且只在用户交互成功后触发，避免挂载阶段回写业务接口
            props?.onChange?.(nextChecked, nextCount);
        } finally {
            pendingRef.current = false;
        }
    };

    // noinspection JSUnusedGlobalSymbols
    React.useImperativeHandle(ref, () => ({
        isCheckable: (): boolean => {
            return checkable;
        },
        isChecked: (): boolean => {
            return checked;
        },
        getCount: (): number => {
            return countFieldRef.current?.getCount() ?? 0;
        },
        setCheckable: (checkable: boolean): void => {
            setCheckable(checkable);
        },
        setChecked: (checked: boolean): void => {
            setChecked(checked);
        },
        setCount: (count: number): void => {
            countFieldRef.current?.setCount(count);
        },
        increaseCount: (): void => {
            countFieldRef.current?.increaseCount();
        },
        decreaseCount: (): void => {
            countFieldRef.current?.decreaseCount();
        },
        toggleChecked: async (): Promise<void> => {
            await handleToggle();
        }
    }));

    const buildIconDom = () => {
        let icon: React.ComponentType<any> | undefined = undefined;
        switch (actionType) {
            case 'like':
                icon = checked ? LikeFilled : LikeOutlined;
                break;
            case 'dislike':
                icon = checked ? DislikeFilled : DislikeOutlined;
                break;
            case 'favorite':
                icon = checked ? StarFilled : StarOutlined;
                break;
            default:
                break;
        }
        if (!icon) {
            return undefined;
        }
        return React.createElement(icon, {
            className: classnames(`${clazzPrefix}-icon`, (checked ? props?.checkedClazz : props?.uncheckedClazz)),
            style: checked ? props?.checkedStyle : props?.uncheckedStyle,
            onClick: !checkable ? undefined : async () => handleToggle(),
        });
    };

    const detectIconTooltip = () => {
        // locale 通常为 zh-CN 这类连字符格式，而词条以 zh_CN 存储，需归一化后才能命中
        const normalizedLocale = String(locale ?? '').replace(/-/g, '_');
        switch (actionType) {
            case 'like':
                return props?.localeProps?.like ?? intlLocales.get([normalizedLocale, 'like']) ?? intlLocales.get(['en_US', 'like']);
            case 'dislike':
                return props?.localeProps?.dislike ?? intlLocales.get([normalizedLocale, 'dislike']) ?? intlLocales.get(['en_US', 'dislike']);
            case 'favorite':
                return props?.localeProps?.favorite ?? intlLocales.get([normalizedLocale, 'favorite']) ?? intlLocales.get(['en_US', 'favorite']);
            default:
                return undefined;
        }
    };

    return (
        <div
            className={classnames(clazzPrefix, fieldStyle.hashId, (!checkable ? undefined : `${clazzPrefix}-checkable`), `${clazzPrefix}-${checked ? 'checked' : 'unchecked'}`, props?.containerClazz)}
            style={props?.containerStyle}
        >
            <CountField
                ref={countFieldRef}
                field={buildIconDom()}
                count={props?.count}
                countProps={props?.countProps}
                layout={layout}
                showCount={showCount}
                showZero={showZero}
                tooltipCtrl={props?.tooltipCtrl}
                tooltipProps={{
                    title: detectIconTooltip(),
                    ...props?.tooltipProps,
                }}
            />
        </div>
    );
});
