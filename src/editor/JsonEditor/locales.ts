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


import { ReadonlyMultiKeyMap } from '@jiovan-labs/ts-multi-map';


export const intlLocales = ReadonlyMultiKeyMap.of([
    [['en_US', 'jsonError.prefix'], 'Line {line}, column {column}: {reason}'],
    [['en_US', 'jsonError.unexpectedEnd'], 'Unexpected end of input; a closing quote, bracket, or brace may be missing'],
    [['en_US', 'jsonError.propertyName'], 'Object keys must be enclosed in double quotes'],
    [['en_US', 'jsonError.missingColon'], 'A colon (:) is missing after the object key'],
    [['en_US', 'jsonError.missingComma'], 'A comma (,) is missing or there is an extra comma'],
    [['en_US', 'jsonError.unexpectedToken'], 'An invalid character or symbol was found; check matching quotes, commas, and brackets'],
    [['en_US', 'jsonError.stringError'], 'A string quote is not closed or an escape sequence is invalid'],
    [['en_US', 'jsonError.generic'], 'Invalid JSON format; check matching quotes, commas, and brackets, and wrap keys and string values in double quotes'],

    [['zh_CN', 'jsonError.prefix'], '第 {line} 行第 {column} 列：{reason}'],
    [['zh_CN', 'jsonError.unexpectedEnd'], '内容不完整，可能缺少结束引号、方括号或花括号'],
    [['zh_CN', 'jsonError.propertyName'], '对象的键名必须用双引号括起来'],
    [['zh_CN', 'jsonError.missingColon'], '键名后缺少冒号「:」'],
    [['zh_CN', 'jsonError.missingComma'], '缺少逗号「,」或存在多余的逗号'],
    [['zh_CN', 'jsonError.unexpectedToken'], '出现了不合法的字符或符号，请检查引号、逗号与括号是否成对'],
    [['zh_CN', 'jsonError.stringError'], '字符串引号未闭合或转义字符有误'],
    [['zh_CN', 'jsonError.generic'], 'JSON 格式有误，请检查引号、逗号与括号是否成对；键和字符串值都要用双引号包裹'],

    [['zh_TW', 'jsonError.prefix'], '第 {line} 行第 {column} 列：{reason}'],
    [['zh_TW', 'jsonError.unexpectedEnd'], '內容不完整，可能缺少結束引號、方括號或花括號'],
    [['zh_TW', 'jsonError.propertyName'], '對象的鍵名必須用雙引號括起來'],
    [['zh_TW', 'jsonError.missingColon'], '鍵名後缺少冒號「:」'],
    [['zh_TW', 'jsonError.missingComma'], '缺少逗號「,」或存在多餘的逗號'],
    [['zh_TW', 'jsonError.unexpectedToken'], '出現了不合法的字符或符號，請檢查引號、逗號與括號是否成對'],
    [['zh_TW', 'jsonError.stringError'], '字符串引號未閉合或轉義字符有誤'],
    [['zh_TW', 'jsonError.generic'], 'JSON 格式有誤，請檢查引號、逗號與括號是否成對；鍵和字符串值都要用雙引號包裹'],
]);


export const EDITOR_PHRASES: Record<string, Record<string, string>> = {
    en_US: {},
    zh_CN: {
        'Select all': '全选',
        'Undo': '撤销',
        'Redo': '重做',
        'Find': '查找',
        'Find Next': '查找下一个',
        'Find Previous': '查找上一个',
        'Replace': '替换',
        'Replace all': '全部替换',
        'Close': '关闭',
        'Fold': '折叠',
        'Unfold': '展开',
        'Fold All': '全部折叠',
        'Unfold All': '全部展开',
        'Match Case': '区分大小写',
        'Match Whole Word': '全词匹配',
        'Use Regular Expression': '使用正则表达式',
        'Delete Line': '删除行',
        'Move Line Up': '上移行',
        'Move Line Down': '下移行',
        'Copy Line Up': '向上复制行',
        'Copy Line Down': '向下复制行',
        'Indent More': '增加缩进',
        'Indent Less': '减少缩进',
        'Syntax error': '语法错误',
    },
    zh_TW: {
        'Select all': '全選',
        'Undo': '撤銷',
        'Redo': '重做',
        'Find': '尋找',
        'Find Next': '尋找下一個',
        'Find Previous': '尋找上一個',
        'Replace': '取代',
        'Replace all': '全部取代',
        'Close': '關閉',
        'Fold': '摺疊',
        'Unfold': '展開',
        'Fold All': '全部摺疊',
        'Unfold All': '全部展開',
        'Match Case': '區分大小寫',
        'Match Whole Word': '全字相符',
        'Use Regular Expression': '使用規則運算式',
        'Delete Line': '刪除行',
        'Move Line Up': '上移行',
        'Move Line Down': '下移行',
        'Copy Line Up': '向上複製行',
        'Copy Line Down': '向下複製行',
        'Indent More': '增加縮排',
        'Indent Less': '減少縮排',
        'Syntax error': '語法錯誤',
    },
};
