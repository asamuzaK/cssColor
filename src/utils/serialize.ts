/**
 * CSS color serialization utilities.
 */

import { ColorData, SyntaxFlag } from '@csstools/css-color-parser';
import { ComponentValue } from '@csstools/css-parser-algorithms';
import { convertHexToRgb } from '../converters/convert-hex';
import {
  ComputedColorChannels,
  Options,
  SpecifiedColorChannels
} from '../typedef';
import { isString } from './common';
import { parseColorGeneric, roundToPrecision } from './util';

/* constants */
import {
  DEG,
  DOZ,
  HEX,
  MAX_PCT,
  MAX_RGB,
  NONE,
  OCT,
  POW_SQR,
  TRIA,
  VAL_MIX,
  VAL_SPEC
} from './constant';
import { NAMED_COLORS } from './named-color';

/* Regular expressions */
const REG_CURRENT = /^currentcolor$/i;
const REG_NAMED_COLOR = /^[a-z]+$/i;

/**
 * Serializes an alpha value.
 * @param value - The alpha value to serialize.
 * @returns - The serialized alpha value.
 */
export const serializeAlpha = (value: number | ComponentValue): number => {
  if (typeof value !== 'number') {
    return Number.NaN;
  }
  if (Number.isNaN(value)) {
    return value;
  }
  const alpha = Math.min(1, Math.max(0, value));
  return roundToPrecision(alpha, HEX);
};

/**
 * Checks if a relative color has missing components without `none` keywords,
 * e.g. the powerless hue of an achromatic origin color.
 * @param value - The color data to check.
 * @returns True if the relative color has a missing component.
 */
const hasMissingRelativeComponent = (value: ColorData): boolean => {
  const { alpha, channels, syntaxFlags } = value;
  return (
    syntaxFlags.has(SyntaxFlag.RelativeColorSyntax) &&
    (Number.isNaN(alpha) || channels.some(Number.isNaN))
  );
};

/**
 * Serializes HSL color data.
 * @param value - The HSL color data to serialize.
 * @param opt - The parsing options.
 * @returns The serialized color array.
 */
export const serializeHsl = (
  value: ColorData,
  opt: Options = {}
): SpecifiedColorChannels => {
  const { colorNotation, channels, alpha, syntaxFlags } = value;
  const [c1, c2, c3] = channels;
  const { caller, format } = opt;
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(value);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
      Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  // Missing components are resolved as 0.
  const h = ((Number.isNaN(c1) ? 0 : c1) / DEG) * DOZ;
  const s = Math.min(Math.max(Number.isNaN(c2) ? 0 : c2, 0), MAX_PCT);
  const l = Math.min(Math.max(Number.isNaN(c3) ? 0 : c3, 0), MAX_PCT) / MAX_PCT;
  const sa = (s / MAX_PCT) * Math.min(l, 1 - l);
  const rk = h % DOZ;
  const gk = (8 + h) % DOZ;
  const bk = (4 + h) % DOZ;
  const r = l - sa * Math.max(Math.min(rk - TRIA, TRIA ** POW_SQR - rk, 1), -1);
  const g = l - sa * Math.max(Math.min(gk - TRIA, TRIA ** POW_SQR - gk, 1), -1);
  const b = l - sa * Math.max(Math.min(bk - TRIA, TRIA ** POW_SQR - bk, 1), -1);
  if (isColorMix || isRelativeAlpha || isRelativeColor) {
    return [
      'srgb',
      Math.min(Math.max(roundToPrecision(r, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(g, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(b, HEX), 0), 1),
      alphaValue
    ];
  }
  if (caller === 'serializeHwb') {
    return [
      'rgb',
      Math.min(Math.max(r * MAX_RGB, 0), MAX_RGB),
      Math.min(Math.max(g * MAX_RGB, 0), MAX_RGB),
      Math.min(Math.max(b * MAX_RGB, 0), MAX_RGB),
      alphaValue
    ];
  }
  return [
    'rgb',
    Math.min(Math.max(roundToPrecision(r * MAX_RGB, OCT), 0), MAX_RGB),
    Math.min(Math.max(roundToPrecision(g * MAX_RGB, OCT), 0), MAX_RGB),
    Math.min(Math.max(roundToPrecision(b * MAX_RGB, OCT), 0), MAX_RGB),
    alphaValue
  ];
};

/**
 * Serializes an HWB color data.
 * @param value - The HWB color data to serialize.
 * @param opt - The parsing options.
 * @returns The serialized color array.
 */
export const serializeHwb = (
  value: ColorData,
  opt: Options = {}
): SpecifiedColorChannels => {
  const { colorNotation, channels, alpha, syntaxFlags } = value;
  const [c1, c2, c3] = channels;
  const { format } = opt;
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(value);
  if (preserveNone) {
    return [
      colorNotation,
      Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
      Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
      Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
      alphaValueIsNaN ? NONE : alphaValue
    ];
  }
  const isColorMix =
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.ColorMix);
  const h = c1;
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  // Missing components are resolved as 0.
  const wh = (Number.isNaN(c2) ? 0 : c2) / MAX_PCT;
  const bk = (Number.isNaN(c3) ? 0 : c3) / MAX_PCT;
  if (wh + bk >= 1) {
    if (isColorMix) {
      const v = roundToPrecision(wh / (wh + bk), HEX);
      return ['srgb', v, v, v, serializeAlpha(alpha as number)];
    }
    const v = roundToPrecision((wh / (wh + bk)) * MAX_RGB, OCT);
    return ['rgb', v, v, v, serializeAlpha(alpha as number)];
  }
  const scale = 1 - wh - bk;
  const factor = scale / MAX_RGB;
  const [, r, g, b] = serializeHsl(
    {
      colorNotation: 'hsl',
      channels: [h, 100, 50],
      alpha: 1,
      syntaxFlags: new Set()
    } as ColorData,
    {
      caller: 'serializeHwb'
    }
  ) as ComputedColorChannels;
  if (isColorMix || isRelativeAlpha || isRelativeColor) {
    return [
      'srgb',
      Math.min(Math.max(roundToPrecision(r * factor + wh, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(g * factor + wh, HEX), 0), 1),
      Math.min(Math.max(roundToPrecision(b * factor + wh, HEX), 0), 1),
      alphaValue
    ];
  }
  return [
    'rgb',
    Math.min(
      Math.max(roundToPrecision((r * factor + wh) * MAX_RGB, OCT), 0),
      MAX_RGB
    ),
    Math.min(
      Math.max(roundToPrecision((g * factor + wh) * MAX_RGB, OCT), 0),
      MAX_RGB
    ),
    Math.min(
      Math.max(roundToPrecision((b * factor + wh) * MAX_RGB, OCT), 0),
      MAX_RGB
    ),
    alphaValue
  ];
};

/**
 * Serializes a CSS color value into its color channel representation.
 * @param value - The CSS color value string to parse.
 * @param opt - The resolution options.
 * @returns The serialized color channels in array, string, or null.
 */
export const serializeColorValue = (
  value: string,
  opt: Options = {}
): SpecifiedColorChannels | string | null => {
  if (!isString(value)) {
    throw new TypeError(`${value} is not a string.`);
  }
  value = value.trim();
  const { colorSpace, currentColor, format } = opt;
  if (REG_CURRENT.test(value)) {
    if (format === VAL_SPEC) {
      return value.toLowerCase();
    }
    // Missing currentcolor.
    if (!isString(currentColor) || !currentColor.trim()) {
      return ['srgb', NONE, NONE, NONE, NONE];
    }
    value = currentColor.trim();
  }
  if (REG_NAMED_COLOR.test(value)) {
    const lowerValue = value.toLowerCase();
    if (
      lowerValue === 'transparent' ||
      Object.hasOwn(NAMED_COLORS, lowerValue)
    ) {
      if (format === VAL_SPEC) {
        return lowerValue;
      }
      value = lowerValue;
    } else {
      return null;
    }
  }
  if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)) {
    const [r, g, b, a] = convertHexToRgb(value);
    if (colorSpace === 'srgb') {
      return [
        'srgb',
        roundToPrecision(r / MAX_RGB, HEX),
        roundToPrecision(g / MAX_RGB, HEX),
        roundToPrecision(b / MAX_RGB, HEX),
        serializeAlpha(a as number)
      ];
    }
    return ['rgb', r, g, b, a];
  }
  const parsedValue = parseColorGeneric(value);
  if (!parsedValue) {
    return null;
  }
  const { colorNotation, channels, alpha, syntaxFlags } = parsedValue;
  const [c1, c2, c3] = channels;
  const preserveNone =
    format === VAL_MIX ||
    syntaxFlags.has(SyntaxFlag.ColorMix) ||
    syntaxFlags.has(SyntaxFlag.ColorMixVariadic) ||
    syntaxFlags.has(SyntaxFlag.HasNoneKeywords) ||
    hasMissingRelativeComponent(parsedValue);
  const isRelativeAlpha = syntaxFlags.has(SyntaxFlag.RelativeAlphaSyntax);
  const isRelativeColor = syntaxFlags.has(SyntaxFlag.RelativeColorSyntax);
  const alphaValue = serializeAlpha(alpha);
  const alphaValueIsNaN = Number.isNaN(alphaValue);
  switch (colorNotation) {
    case 'hsl': {
      return serializeHsl(parsedValue, opt);
    }
    case 'hwb': {
      return serializeHwb(parsedValue, opt);
    }
    case 'rgb': {
      if (
        preserveNone ||
        isRelativeAlpha ||
        isRelativeColor ||
        colorSpace === 'srgb'
      ) {
        return [
          'srgb',
          Number.isNaN(c1)
            ? NONE
            : Math.min(Math.max(roundToPrecision(c1, HEX), 0), 1),
          Number.isNaN(c2)
            ? NONE
            : Math.min(Math.max(roundToPrecision(c2, HEX), 0), 1),
          Number.isNaN(c3)
            ? NONE
            : Math.min(Math.max(roundToPrecision(c3, HEX), 0), 1),
          alphaValueIsNaN ? NONE : alphaValue
        ];
      }
      return [
        colorNotation,
        Math.min(Math.max(roundToPrecision(c1 * MAX_RGB, OCT), 0), MAX_RGB),
        Math.min(Math.max(roundToPrecision(c2 * MAX_RGB, OCT), 0), MAX_RGB),
        Math.min(Math.max(roundToPrecision(c3 * MAX_RGB, OCT), 0), MAX_RGB),
        alphaValue
      ];
    }
    default: {
      if (preserveNone) {
        return [
          colorNotation,
          Number.isNaN(c1) ? NONE : roundToPrecision(c1, HEX),
          Number.isNaN(c2) ? NONE : roundToPrecision(c2, HEX),
          Number.isNaN(c3) ? NONE : roundToPrecision(c3, HEX),
          alphaValueIsNaN ? NONE : alphaValue
        ];
      }
      return [
        colorNotation,
        roundToPrecision(c1, HEX),
        roundToPrecision(c2, HEX),
        roundToPrecision(c3, HEX),
        alphaValue
      ];
    }
  }
};
