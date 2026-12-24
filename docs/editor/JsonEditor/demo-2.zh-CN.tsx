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
                name='JsonEditor_demo2.zh-CN'
                layout='vertical'
                autoFocusFirstInput={false}
                submitter={{
                    searchConfig: {
                        submitText: '提交',
                        resetText: '重置',
                    }
                }}
                onFinish={async (values) => {
                    ConsoleUtils.logTimestamp(false, false, 'JsonEditor', values, '提交的数据');
                    messageInvoker.success('您点击了提交按钮').then(() => {});
                }}
            >
                <ProForm.Item
                    name='executeParam'
                    label='执行参数'
                    tooltip='任务执行时传入的 JSON 内容'
                    rules={[
                        {
                            required: true,
                            message: '请输入执行参数',
                        },
                        {
                            type: 'string',
                            max: 65535,
                            message: '内容长度不能超过 65535',
                        },
                        {
                            validator: async (_rule: any, value: string) => {
                                if (!value) {
                                    return undefined;
                                }
                                if (JsonUtils.isJsonString(value)) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('内容必须是合法的 JSON'));
                            }
                        }
                    ]}
                >
                    <JsonEditor locale='zh_CN' />
                </ProForm.Item>
            </ProForm>
        </>
    );
}
