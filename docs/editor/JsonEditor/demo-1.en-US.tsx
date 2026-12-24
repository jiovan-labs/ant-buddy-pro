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


import React from 'react';
import { Space, Switch, Typography } from 'antd';
import { JsonEditor } from '@jiovan-labs/ant-buddy-pro';


export default () => {
    const [value, setValue] = React.useState<string>('{\n  "name": "Ant Buddy Pro",\n  "enabled": true\n}');
    const [readOnly, setReadOnly] = React.useState<boolean>(false);

    return (
        <>
            <Space style={{ marginBottom: 12 }}>
                <Typography.Text>Read only</Typography.Text>
                <Switch checked={readOnly} onChange={setReadOnly} />
            </Space>
            <JsonEditor
                value={value}
                onChange={setValue}
                readOnly={readOnly}
                locale='en_US'
            />
        </>
    );
}
