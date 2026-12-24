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


import { linter, type Diagnostic } from '@codemirror/lint';
import { EditorState, type Extension, type Text } from '@codemirror/state';
import type { EditorView } from '@codemirror/view';
import { LocaleUtils } from '@/util/LocaleUtils';
import { type JsonErrorCategory, type IntlLocaleProps } from './index';
import { EDITOR_PHRASES, intlLocales } from './locales';


const ERROR_PATTERNS: Array<[RegExp, JsonErrorCategory]> = [
    [/unexpected end|end of json input|end of data/i, 'unexpectedEnd'],
    [/expected ':'|expected :/i, 'missingColon'],
    [/expected ','|expected ,/i, 'missingComma'],
    [/property name|doublequoted|double-quoted/i, 'propertyName'],
    [/bad escaped|bad control|unterminated string|escape/i, 'stringError'],
    [/unexpected token|unexpected character|unexpected non-whitespace/i, 'unexpectedToken'],
];


const classifyJsonError = (rawMessage: string): JsonErrorCategory => {
    for (const [pattern, category] of ERROR_PATTERNS) {
        if (pattern.test(rawMessage)) {
            return category;
        }
    }
    return 'generic';
};


const locateError = (rawMessage: string, doc: Text): { line: number; column: number; offset: number } => {
    const positionMatch = /position\s+(\d+)/i.exec(rawMessage);
    const lineColumnMatch = /line\s+(\d+)\s+column\s+(\d+)/i.exec(rawMessage);
    let offset = doc.length;
    if (positionMatch) {
        offset = Math.min(Math.max(Number(positionMatch[1]), 0), doc.length);
    } else if (lineColumnMatch) {
        const lineNo = Math.min(Math.max(Number(lineColumnMatch[1]), 1), doc.lines);
        const line = doc.line(lineNo);
        offset = Math.min(line.from + Math.max(Number(lineColumnMatch[2]) - 1, 0), line.to);
    }
    const line = doc.lineAt(Math.min(offset, doc.length));
    return { line: line.number, column: offset - line.from + 1, offset };
};


export const createJsonLinter = (locale?: string, localeProps?: IntlLocaleProps): Extension => {
    const languageTag = LocaleUtils.toLanguageTag(locale);
    const getMessage = (key: 'prefix' | JsonErrorCategory): string => (
        localeProps?.[key] ?? intlLocales.get([languageTag, `jsonError.${key}`]) ?? intlLocales.get(['en_US', `jsonError.${key}`]) ?? ''
    );
    return linter((view: EditorView): Diagnostic[] => {
        const text = view.state.doc.toString();
        if (!text.trim()) {
            return [];
        }
        try {
            JSON.parse(text);
            return [];
        } catch (error) {
            const rawMessage = error instanceof Error ? error.message : String(error);
            const { line, column, offset } = locateError(rawMessage, view.state.doc);
            const category = classifyJsonError(rawMessage);
            const reason = getMessage(category);
            const message = getMessage('prefix')
                .replace(/\{line}/g, String(line))
                .replace(/\{column}/g, String(column))
                .replace(/\{reason}/g, reason);
            const from = Math.min(offset, text.length);
            const to = from < text.length ? Math.min(from + 1, text.length) : from;
            return [{ from, to, severity: 'error', message }];
        }
    }, { delay: 300 });
};


export const editorPhrases = (locale?: string): Extension => (
    EditorState.phrases.of(EDITOR_PHRASES[LocaleUtils.toLanguageTag(locale)] ?? {})
);
