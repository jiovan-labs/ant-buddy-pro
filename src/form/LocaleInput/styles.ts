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
        [`${token.componentCls}-popup`]: {
            backgroundColor: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
            boxShadow: token.boxShadow,
            zIndex: token.zIndexPopupBase,

            [`${token.componentCls}-popup-list`]: {
                [`&${token.componentCls}-popup-list-bordered`]: {
                    border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
                    borderRadius: token.borderRadiusLG,
                },

                [`${token.componentCls}-popup-listy-item`]: {
                    borderBottom: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,

                    [`&:last-of-type`]: {
                        borderBottom: 'none',
                    },
                },

                [`${token.componentCls}-popup-list-item`]: {
                    [`> ${token.antCls}-form-item`]: {
                        width: '100%',
                    },

                    [`${token.componentCls}-locale-tag`]: {
                        color: token.colorTextSecondary,
                        fontSize: token.fontSize - 1,
                    }
                }
            },

            // ProForm.Item 自带 feedback 区域，去掉 Listy item 的下 padding 让 feedback 充当下方留白，保持上下间距对称
            [`&${token.componentCls}-popup-pro-field:not(${token.componentCls}-popup-immutable) ${token.componentCls}-popup-listy-item`]: {
                paddingBottom: 0,
            },

            // 只读态下没有 feedback 充当下方留白，上下留白改为等量的 6px
            [`&${token.componentCls}-popup-pro-field${token.componentCls}-popup-immutable ${token.componentCls}-popup-listy-item`]: {
                paddingTop: 6,
                paddingBottom: 6,
            },

            // 禁用/只读态下，弹层各语言项的操作 addon 与入口 addon 保持同一色号
            [`&${token.componentCls}-popup-immutable ${token.componentCls}-locale-action`]: {
                color: token.colorTextTertiary,
            },

            [`&${token.componentCls}-popup-immutable ${token.componentCls}-popup-list ${token.componentCls}-popup-list-item ${token.antCls}-form-item`]: {
                marginBottom: `0 !important`,

                [`${token.componentCls}-locale-tag`]: {
                    backgroundColor: token.controlItemBgHover,
                    borderColor: token.colorBorder,
                    borderRadius: token.borderRadiusSM,
                    color: token.colorTextTertiary,
                    padding: `${token.paddingXXS}px ${token.paddingXS}px`,
                },

                [`${token.componentCls}-locale-input`]: {
                    cursor: 'default !important',
                },

                [`${token.componentCls}-locale-action`]: {
                    display: 'none'
                }
            },

            [`${token.componentCls}-locale-item-readonly`]: {
                display: 'flex',
                flexFlow: 'row nowrap',
                alignItems: 'center',

                [`&-before ${token.componentCls}-locale-item-readonly-content`]: {
                    paddingLeft: token.paddingXS,
                },

                [`&-after ${token.componentCls}-locale-item-readonly-content`]: {
                    paddingRight: token.paddingXS,
                },

                [`&-content`]: {
                    flex: 1,
                },

                [`&-tag`]: {
                    flex: 'none',
                    width: 'fit-content',
                    backgroundColor: token.controlItemBgHover,
                    border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
                    borderRadius: token.borderRadiusSM,
                    color: token.colorTextSecondary,
                    padding: `2px ${token.paddingXS}px`,
                    fontSize: token.fontSizeSM,
                }
            }
        },

        // 单语言模式或禁用/只读状态下，addon 整个插槽及内容统一降低一个色号
        [`${token.componentCls}-single-language, ${token.componentCls}-entry-immutable`]: {
            [`${token.antCls}-space-addon`]: {
                color: token.colorTextTertiary,
            },
        },

        [`${token.componentCls}-entry-addon-disabled`]: {
            color: token.colorTextTertiary,
            cursor: 'not-allowed',
        },

        [`${token.componentCls}-entry-readonly`]: {
            display: 'flex',
            flexFlow: 'row nowrap',
            alignItems: 'center',

            [`&-before ${token.componentCls}-entry-readonly-content`]: {
                paddingLeft: token.paddingXS,
            },

            [`&-after ${token.componentCls}-entry-readonly-content`]: {
                paddingRight: token.paddingXS,
            },

            [`&-content`]: {
                display: 'flex',
                flexGrow: 1,
            },

            [`&-addon`]: {
                flex: 'none',
                width: 'fit-content',
                color: token.colorTextTertiary,
            }
        }
    };
}


export function useFieldStyle(prefixCls: string): UseStyleResult {
    return useStyle(`${PackageConst.PACKAGE_NAME}:LocaleInput`, (token) => {
        const mesh: ExtraProAliasToken = {
            ...token,
            prefixCls,
            componentCls: `.${prefixCls}`,
        };
        return [buildFieldStyle(mesh)];
    });
}
