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
import { PackageConst } from '@/constant/PackageConst';
import { type ExtraProAliasToken } from '@/type/design-token';


const buildFieldStyle: GenerateStyle<ExtraProAliasToken> = (token) => {
    return {
        [`${token.componentCls}`]: {
            [`&&-height-block`]: {
                height: '100%',
                [`.cm-editor`]: {
                    height: '100%',
                },
            },
            border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorBorder}`,
            borderRadius: token.borderRadius,
            overflow: 'hidden',
            backgroundColor: token.colorBgContainer,
            lineHeight: 0,
            [`&:focus-within`]: {
                borderColor: token.colorPrimaryHover,
                boxShadow: `0 0 0 ${token.controlOutlineWidth}px ${token.controlOutline}`,
            },
            [`.cm-editor`]: {
                lineHeight: 'normal',
            },
            [`.cm-scroller`]: {
                scrollbarWidth: 'thin',
                scrollbarColor: `${token.colorFillSecondary} transparent`,
                [`&::-webkit-scrollbar`]: {
                    width: 6,
                    height: 6,
                },
                [`&::-webkit-scrollbar-thumb`]: {
                    backgroundColor: token.colorFillSecondary,
                    borderRadius: 3,
                },
                [`&::-webkit-scrollbar-track`]: {
                    backgroundColor: 'transparent',
                },
            },
        }
    };
}


export function useFieldStyle(prefixCls: string): UseStyleResult {
    return useStyle(`${PackageConst.PACKAGE_NAME}:JsonEditor`, (token) => {
        const mesh: ExtraProAliasToken = {
            ...token,
            prefixCls,
            componentCls: `.${prefixCls}`,
        };
        return [buildFieldStyle(mesh)];
    });
}
