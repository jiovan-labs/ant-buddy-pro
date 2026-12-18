/*
 * Copyright (c)  Jiovan Ltd. All rights reserved.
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
import { Space, Tag, type SpaceProps, type TagProps } from 'antd';


export type TagRenderTagProps = Omit<TagProps, 'children'>;

export type TagRenderOptions = {
    /**
     * @description The props for each tag, or a function to generate them by item and index
     * @description.zh-CN 每个 Tag 的属性，或根据数据项和下标生成属性的函数
     * @description.zh-TW 每個 Tag 的屬性，或根據資料項和索引產生屬性的函式
     */
    tagProps?: TagRenderTagProps | ((item: React.ReactNode, index: number) => TagRenderTagProps);

    /**
     * @description The props for the Space wrapper
     * @description.zh-CN 包裹 Tag 的 Space 属性
     * @description.zh-TW 包裹 Tag 的 Space 屬性
     * @default { size: [4, 4], wrap: true }
     */
    spaceProps?: SpaceProps;

    /**
     * @description The function to generate the key for each tag
     * @description.zh-CN 生成每个 Tag 的 key 的函数
     * @description.zh-TW 產生每個 Tag 的 key 的函式
     * @default index
     */
    itemKey?: (item: React.ReactNode, index: number) => React.Key;
};


/**
 * Renders for rendering tags
 *
 * @author David Hsing
 */
// noinspection JSUnusedGlobalSymbols
export abstract class TagRender {
    /**
     * Returns the rendered Tag DOM for the given item
     *
     * @param item the item to render
     * @param tagProps the props for the tag
     * @param key the key for the tag
     *
     * @returns the rendered Tag DOM for the given item
     */
    public static renderTag = (item: React.ReactNode, tagProps?: TagRenderTagProps, key?: React.Key): React.ReactNode => {
        return (
            <Tag key={key} {...tagProps}>
                {item}
            </Tag>
        );
    }

    /**
     * Returns the rendered Tag DOM for the given item or items
     *
     * @param items the item or items to render
     * @param options the options for rendering tags
     *
     * @returns the rendered Tag DOM for the given item or items
     */
    public static renderTags = (items?: React.ReactNode, options?: TagRenderOptions): React.ReactNode => {
        const values: React.ReactNode[] = (Array.isArray(items) ? items : [items]).filter((item) => item !== undefined && item !== null && item !== '');
        if (!values.length) {
            return items;
        }
        const { tagProps, spaceProps, itemKey } = options ?? {};
        return (
            <Space size={[4, 4]} wrap={true} {...spaceProps}>
                {values.map((item, index) => {
                    const extTagProps = typeof tagProps === 'function' ? tagProps(item, index) : tagProps;
                    return TagRender.renderTag(item, extTagProps, itemKey?.(item, index) ?? index);
                })}
            </Space>
        );
    };
}
