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


import { ConfigProvider } from 'antd';
import { globalConfig } from 'antd/es/config-provider';


/**
 * Utilities for Ant Design global holders
 *
 * @author David Hsing
 */
// noinspection JSUnusedGlobalSymbols
export abstract class HolderUtils {
    /**
     * Initializes the global holder render for static methods
     */
    public static initHolderRender = (): void => {
        if (globalConfig().holderRender) {
            return;
        }
        // antd v6 静态方法仅通过 holderRender 是否存在来决定是否提示上下文警告；
        // 静态调用本身不依赖 React context，因此用透传函数保留原有静态行为并跳过警告
        ConfigProvider.config({
            holderRender: (children) => children,
        });
    }
}
