/*
 * Copyright (c) 2023 Jiovan Ltd. All rights reserved.
 *
 * Licensed under the MIT License (the 'License')
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the 'Software'), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 */


import React from 'react';
import { Divider, Space, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { ProForm, ProFormSwitch } from '@ant-design/pro-components';
import { AddonInput } from '@jiovan-labs/ant-buddy-pro';


export default () => {
    const [readonly, setReadonly] = React.useState<boolean>(false);
    const [submitted, setSubmitted] = React.useState<Record<string, any>>();

    return (
        <>
            <ProForm
                name='AddonInput_demo_3.zh-CN.Control'
                layout='horizontal'
                autoFocusFirstInput={false}
                submitter={false}
            >
                <ProForm.Group>
                    <ProFormSwitch
                        label='表单只读'
                        checkedChildren='是'
                        unCheckedChildren='否'
                        fieldProps={{
                            checked: readonly,
                            onChange: setReadonly,
                        }}
                    />
                </ProForm.Group>
            </ProForm>
            <Divider />
            <ProForm
                name='AddonInput_demo_3.zh-CN'
                layout='vertical'
                autoFocusFirstInput={false}
                readonly={readonly}
                request={async () => ({
                    dial: '+86',
                })}
                submitter={readonly ? false : undefined}
                onFinish={async (values) => {
                    setSubmitted(values);
                    return true;
                }}
            >
                <AddonInput
                    name='dial'
                    label='区号'
                    placeholder='请输入区号'
                    addonBefore={<PlusOutlined />}
                    extra='加载值 "+86" 显示为 "86"；提交时再转换回 "+86"。'
                    convertValue={(value: any) => {
                        return (typeof value !== 'string') ? value : value.replace(/^\+/, '');
                    }}
                    transform={(value?: string) => {
                        return !value ? {} : { dial: `+${value.replace(/^\+/, '')}` };
                    }}
                />
            </ProForm>
            <Divider />
            <Space orientation='vertical' size='small' style={{ width: '100%' }}>
                <span>提交数据（transform 后）：</span>
                <Tag>{submitted ? JSON.stringify(submitted) : '-'}</Tag>
            </Space>
        </>
    );
}
