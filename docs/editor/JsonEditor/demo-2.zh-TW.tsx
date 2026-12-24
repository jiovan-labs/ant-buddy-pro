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


import { message as messageApi } from 'antd';
import { ProForm } from '@ant-design/pro-components';
import { JsonUtils } from '@jiovan-labs/ts-lang-utils';
import { JsonEditor, ConsoleUtils } from '@jiovan-labs/ant-buddy-pro';


export default () => {
    const [messageInvoker, messageContext] = messageApi.useMessage();

    return (
        <>
            {messageContext}
            <ProForm
                name='JsonEditor_demo2.zh-TW'
                layout='vertical'
                autoFocusFirstInput={false}
                submitter={{
                    searchConfig: {
                        submitText: '提交',
                        resetText: '重置',
                    }
                }}
                onFinish={async (values) => {
                    ConsoleUtils.logTimestamp(false, false, 'JsonEditor', values, '提交的數據');
                    messageInvoker.success('您點擊了提交按鈕').then(() => {});
                }}
            >
                <ProForm.Item
                    name='executeParam'
                    label='執行參數'
                    tooltip='任務執行時傳入的 JSON 內容'
                    rules={[
                        {
                            required: true,
                            message: '請輸入執行參數',
                        },
                        {
                            type: 'string',
                            max: 65535,
                            message: '內容長度不能超過 65535',
                        },
                        {
                            validator: async (_rule: any, value: string) => {
                                if (!value) {
                                    return undefined;
                                }
                                if (JsonUtils.isJsonString(value)) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('內容必須是合法的 JSON'));
                            }
                        }
                    ]}
                >
                    <JsonEditor locale='zh_TW' />
                </ProForm.Item>
            </ProForm>
        </>
    );
}
