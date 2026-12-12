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
                name='AddonInput_demo_3.zh-TW.Control'
                layout='horizontal'
                autoFocusFirstInput={false}
                submitter={false}
            >
                <ProForm.Group>
                    <ProFormSwitch
                        label='表單只讀'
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
                name='AddonInput_demo_3.zh-TW'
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
                    label='區號'
                    placeholder='請輸入區號'
                    addonBefore={<PlusOutlined />}
                    extra='載入值 "+86" 顯示為 "86"；提交時再轉換回 "+86"。'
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
                <span>提交資料（transform 後）：</span>
                <Tag>{submitted ? JSON.stringify(submitted) : '-'}</Tag>
            </Space>
        </>
    );
}
