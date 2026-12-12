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
                name='AddonInput_demo_3.en-US.Control'
                layout='horizontal'
                autoFocusFirstInput={false}
                submitter={false}
            >
                <ProForm.Group>
                    <ProFormSwitch
                        label='Form Readonly'
                        checkedChildren='True'
                        unCheckedChildren='False'
                        fieldProps={{
                            checked: readonly,
                            onChange: setReadonly,
                        }}
                    />
                </ProForm.Group>
            </ProForm>
            <Divider />
            <ProForm
                name='AddonInput_demo_3.en-US'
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
                    label='Dial Code'
                    placeholder='Enter dial code'
                    addonBefore={<PlusOutlined />}
                    extra='Loaded value "+86" is displayed as "86"; submitted value is converted back to "+86".'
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
                <span>Submitted values (after transform):</span>
                <Tag>{submitted ? JSON.stringify(submitted) : '-'}</Tag>
            </Space>
        </>
    );
}
