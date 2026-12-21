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


/**
 * Utilities for colors
 *
 * @author David Hsing
 */
// noinspection JSUnusedGlobalSymbols
export abstract class ColorUtils {
    /**
     * Checks whether the given value is a color instance (e.g. antd Color / AggregationColor)
     * which provides conversion methods like `toHexString`.
     *
     * @param value the value to inspect
     *
     * @returns true if the value is a color instance, false otherwise
     */
    public static isColorInstance = (value?: any): boolean => {
        return !!value && typeof value !== 'string' && typeof value?.toHexString === 'function';
    }

    /**
     * Converts the given color value into a CSS color string.
     * Supports antd Color instance (converted via its conversion method), plain string and nullish value.
     *
     * @param value the color value to inspect
     * @param formatter optional conversion method name of the color instance (default: 'toHexString')
     *
     * @returns the CSS color string, or the original value if it cannot be converted
     */
    public static toCssString = (value?: any, formatter: 'toHexString' | 'toRgbString' | 'toHslString' | 'toHsbString' = 'toHexString'): string | undefined => {
        if (value === undefined || value === null) {
            return value;
        }
        if (typeof value === 'string') {
            return value;
        }
        if (ColorUtils.isColorInstance(value)) {
            const convert = value?.[formatter];
            if (typeof convert === 'function') {
                return convert.call(value);
            }
            return value?.toHexString?.();
        }
        return value;
    }

    /**
     * Creates a `transform` function for ProFormColorPicker (or any color field) which converts
     * the color instance into a CSS color string on submit, avoiding serializing the internal
     * color object to the backend.
     *
     * @param field the form field name to transform
     * @param formatter optional conversion method name of the color instance (default: 'toHexString')
     *
     * @returns a transform function producing `{ [field]: cssString }`
     *
     * @example
     * ```tsx
     * <ProFormColorPicker name='textColor' transform={ColorUtils.transformColor('textColor')} />
     * ```
     */
    public static transformColor = (field: string, formatter: 'toHexString' | 'toRgbString' | 'toHslString' | 'toHsbString' = 'toHexString') => (value?: any): Record<string, any> => {
        return { [field]: ColorUtils.toCssString(value, formatter) };
    }

    /**
     * A ready-to-use `transform` for ProForm color fields which derives the field name from the
     * `namePath` argument passed by ProForm, so no explicit field name is needed.
     *
     * @param value the color value
     * @param namePath the field name path provided by ProForm (an array like `['textColor']`)
     *
     * @returns an object producing `{ [field]: cssString }`
     *
     * @example
     * ```tsx
     * <ProFormColorPicker name='textColor' transform={ColorUtils.transformValue} />
     * <ProFormColorPicker name='backdropColor' transform={ColorUtils.transformValue} />
     * ```
     */
    public static transformValue = (value?: any, namePath?: any): Record<string, any> => {
        const field = Array.isArray(namePath) ? namePath?.[0] : namePath;
        if (!field) {
            return {};
        }
        return { [field]: ColorUtils.toCssString(value) };
    }
}
