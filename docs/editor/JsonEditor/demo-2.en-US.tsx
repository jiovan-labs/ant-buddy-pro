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
                name='JsonEditor_demo2.en-US'
                layout='vertical'
                autoFocusFirstInput={false}
                submitter={{
                    searchConfig: {
                        submitText: 'Submit',
                        resetText: 'Reset',
                    }
                }}
                onFinish={async (values) => {
                    ConsoleUtils.logTimestamp(false, false, 'JsonEditor', values, 'Submitted data');
                    messageInvoker.success(`Yep, you've clicked the submit button`).then(() => {});
                }}
            >
                <ProForm.Item
                    name='executeParam'
                    label='Execute Parameter'
                    tooltip='JSON content passed to the job on execution'
                    rules={[
                        {
                            required: true,
                            message: 'Please enter execute parameter',
                        },
                        {
                            type: 'string',
                            max: 65535,
                            message: 'The value length must not exceed 65535',
                        },
                        {
                            validator: async (_rule: any, value: string) => {
                                if (!value) {
                                    return undefined;
                                }
                                if (JsonUtils.isJsonString(value)) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('The value must be valid JSON'));
                            }
                        }
                    ]}
                >
                    <JsonEditor locale='en_US' />
                </ProForm.Item>
            </ProForm>
        </>
    );
}
