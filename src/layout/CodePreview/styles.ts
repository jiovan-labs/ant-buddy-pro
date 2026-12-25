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


import { unit } from '@ant-design/cssinjs';
import { useStyle, type UseStyleResult, type GenerateStyle } from '@ant-design/pro-components';
import { type ExtraProAliasToken } from '@/type/design-token';
import { PackageConst } from '@/constant/PackageConst';


const buildFieldStyle: GenerateStyle<ExtraProAliasToken> = (token) => {
    return {
        [`${token.componentCls}`]: {
            borderRadius: token.borderRadius,

            [`&&-bound-border`]: {
                border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
            },

            [`&&-bound-shadow`]: {
                boxShadow: token.boxShadow,
            },

            [`pre code`]: {
                border: 'none',
                backgroundColor: token.colorBgContainer,
                color: token.colorText,
            },

            [`&${token.componentCls}-preset-false pre code`]: {
                padding: 0,
            },

            [`&${token.componentCls}-padding-xxs pre code`]: {
                padding: `${token.paddingXXS}px ${token.paddingXXS}px`,
            },

            [`&${token.componentCls}-padding-xs pre code`]: {
                padding: `${token.paddingXS}px ${token.paddingXS}px`,
            },

            [`&${token.componentCls}-padding-sm pre code`]: {
                padding: `${token.paddingSM}px ${token.paddingSM}px`,
            },

            [`&${token.componentCls}-padding-md pre code`]: {
                padding: `${token.paddingMD}px ${token.paddingMD}px`,
            },

            [`&${token.componentCls}-padding-lg pre code`]: {
                padding: `${token.paddingLG}px ${token.paddingLG}px`,
            },
        }
    };
}


export function useFieldStyle(prefixCls: string): UseStyleResult {
    return useStyle(`${PackageConst.PACKAGE_NAME}:CodePreview`, (token) => {
        const mesh: ExtraProAliasToken = {
            ...token,
            prefixCls,
            componentCls: `.${prefixCls}`,
        };
        return [buildFieldStyle(mesh)];
    });
}
